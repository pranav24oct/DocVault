# 05 · Data Model

Database: PostgreSQL · ORM: Prisma · Schema file: `apps/api/prisma/schema.prisma`

## Entity relationships
```mermaid
erDiagram
    USER ||--o{ MEMBER : has
    USER ||--o{ DOCUMENT : owns
    MEMBER ||--o{ DOCUMENT : "belongs to"
    DOCUMENT ||--o{ REMINDER : schedules
    USER ||--o{ NOTIFICATION_CHANNEL : configures
    USER ||--o{ REFRESH_TOKEN : has
```

## Target Prisma schema (v1)
```prisma
enum DocType {
  PUC
  DRIVING_LICENCE
  VEHICLE_RC
  VEHICLE_INSURANCE
  HEALTH_INSURANCE
  PASSPORT
  PAN
  AADHAAR
  RENT_AGREEMENT
  WARRANTY
  SUBSCRIPTION
  OTHER
}

enum DocStatus {
  PROCESSING    // extraction job queued / running
  NEEDS_REVIEW  // extraction finished with low confidence, or failed
  ACTIVE        // confirmed by user or high confidence
}

enum ChannelType {
  EMAIL
  TELEGRAM
  WEB_PUSH
}

enum ReminderStatus {
  PENDING
  SENDING
  SENT
  FAILED
  CANCELLED
}

model User {
  id           String   @id @default(cuid())
  email        String   @unique
  passwordHash String
  name         String
  timezone     String   @default("Asia/Kolkata")
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  members       Member[]
  documents     Document[]
  channels      NotificationChannel[]
  refreshTokens RefreshToken[]
}

model Member {
  id        String   @id @default(cuid())
  userId    String
  name      String           // "Self", "Dad", "Car – MH12AB1234"
  relation  String?          // SELF, PARENT, SIBLING, VEHICLE, OTHER
  isSelf    Boolean  @default(false)
  createdAt DateTime @default(now())

  user      User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  documents Document[]

  @@index([userId])
}

model Document {
  id          String    @id @default(cuid())
  userId      String
  memberId    String
  type        DocType   @default(OTHER)
  title       String
  status      DocStatus @default(PROCESSING)

  // Sensitive fields: encrypted with the vault key (see 08-security.md)
  docNumberEnc   String?   // ciphertext (base64)
  docNumberLast4 String?   // for display/search, e.g. "…1234"
  holderName     String?

  issueDate   DateTime? @db.Date
  expiryDate  DateTime? @db.Date
  notes       String?

  // File storage (envelope encryption)
  fileKey     String    // object key in MinIO
  mimeType    String
  sizeBytes   Int
  wrappedKey  String    // per-file data key, encrypted with master key
  iv          String
  authTag     String

  // Extraction results
  extraction  Json?     // raw structured output + per-field confidence (no OCR text)
  confidence  Float?
  aiProvider  String?   // "ollama:qwen2.5:3b" | "gemini:flash" | "manual"

  reminderOffsets Int[] @default([30, 7, 1, 0]) // days before expiry

  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  user      User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  member    Member     @relation(fields: [memberId], references: [id], onDelete: Cascade)
  reminders Reminder[]

  @@index([userId, expiryDate])
  @@index([memberId])
}

model Reminder {
  id         String         @id @default(cuid())
  documentId String
  channel    ChannelType
  sendAt     DateTime
  status     ReminderStatus @default(PENDING)
  attempts   Int            @default(0)
  lastError  String?
  sentAt     DateTime?

  document Document @relation(fields: [documentId], references: [id], onDelete: Cascade)

  @@unique([documentId, channel, sendAt])   // prevents duplicate reminders
  @@index([status, sendAt])
}

model NotificationChannel {
  id        String      @id @default(cuid())
  userId    String
  type      ChannelType
  target    String      // email address | telegram chatId | push subscription JSON
  enabled   Boolean     @default(true)
  verified  Boolean     @default(false)
  createdAt DateTime    @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([userId, type, target])
}

model RefreshToken {
  id        String   @id @default(cuid())
  userId    String
  tokenHash String   @unique
  expiresAt DateTime
  revokedAt DateTime?
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

## Design notes
- **Expiry status is not stored.** It is calculated from `expiryDate` (see architecture doc).
- **OCR raw text is never saved.** Only the structured fields and confidences, which keeps sensitive data to a minimum.
- **Aadhaar:** only the last 4 digits are kept (`docNumberLast4`); the full number is never stored.
- **Reminder generation:** `sendAt = expiryDate − offset days` at **09:00 in the user's timezone**, for each enabled channel. When the expiry date changes, PENDING reminders are deleted and created again.
- **Deleting** a document cascades to its reminders, and the API also deletes the MinIO object.
