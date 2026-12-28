# 03 · Architecture

## High-level view

```mermaid
flowchart TD
    subgraph Client
        WEB["Next.js Web App / PWA :3000"]
    end
    subgraph Backend["NestJS :4000"]
        API["REST API"]
        WORKER["BullMQ Workers: extraction, reminders"]
    end
    subgraph Data
        PG[("PostgreSQL :5432")]
        REDIS[("Redis :6379")]
        MINIO[("MinIO object storage :9000")]
    end
    subgraph AI
        OCR["OCR Service: FastAPI + PaddleOCR + OpenCV :8000"]
        LLM["Ollama: qwen2.5:3b :11434"]
        GEM["Gemini API (opt-in)"]
    end
    subgraph Notify
        TG["Telegram Bot API"]
        SMTP["SMTP / Email"]
    end

    WEB -->|HTTPS + cookies| API
    API --> PG
    API -->|encrypted files| MINIO
    API -->|enqueue jobs| REDIS
    REDIS --> WORKER
    WORKER --> OCR
    WORKER --> LLM
    WORKER -.opt-in.-> GEM
    WORKER --> PG
    WORKER --> TG
    WORKER --> SMTP
```

## Components

| Component | Responsibility | Why it is separate |
|---|---|---|
| **Web (`apps/web`)** | UI, forms, dashboard, PWA. Talks only to the API. | Keeps the frontend independent of the backend |
| **API (`apps/api`)** | Auth, business rules, encryption, CRUD, job enqueueing | The single place where data rules are enforced |
| **Workers (inside `apps/api`)** | Long-running jobs: extraction, reminder dispatch | Uploads return instantly; AI work happens in the background |
| **OCR service (`services/ocr`)** | Image cleanup + text recognition | The best OCR libraries are in Python, so it is isolated behind HTTP |
| **Ollama** | Local LLM that turns raw OCR text into structured JSON | Free, offline, private |
| **PostgreSQL** | Users, members, documents, reminders | Relational data with strong consistency |
| **Redis** | BullMQ job queues | Reliable retries and scheduling |
| **MinIO** | Encrypted file blobs (S3-compatible) | Same code works with AWS S3 / Cloudflare R2 later |

## Key flows

### 1. Upload and extraction
```mermaid
sequenceDiagram
    participant U as User (Web)
    participant A as API
    participant S as MinIO
    participant Q as Redis/BullMQ
    participant W as Extraction Worker
    participant O as OCR Service
    participant L as Ollama

    U->>A: POST /documents (multipart file + memberId)
    A->>A: validate type/size, generate data key, encrypt (AES-256-GCM)
    A->>S: put encrypted blob
    A->>A: save Document(status=PROCESSING)
    A->>Q: add job "extract" {documentId}
    A-->>U: 201 {id, status: PROCESSING}
    Q->>W: job
    W->>S: get blob, decrypt in memory
    W->>O: POST /ocr (image bytes)
    O-->>W: {text, lines, avgConfidence}
    W->>L: prompt + OCR text (JSON mode)
    L-->>W: {type, number, holder, issueDate, expiryDate, confidence}
    W->>W: validate with Zod + regex rules
    W->>A: update Document (ACTIVE or NEEDS_REVIEW), create reminders
    U->>A: GET /documents/:id (polling every 2s while PROCESSING)
```

### 2. Reminder dispatch
A **repeatable BullMQ job runs every 15 minutes**:
1. Select `Reminder` rows where `sendAt <= now()` and `status = PENDING`.
2. For each one, send through its channel, then mark it `SENT` (or `FAILED` after 3 retries).
3. Each reminder is processed only once, because the update `PENDING → SENDING` is atomic.

*Why scanning instead of one delayed job per reminder?* If the expiry date changes, we only need to update database rows. No queued jobs have to be found and cancelled, and nothing is lost if Redis is wiped. See `12-decisions.md` ADR-004.

### 3. Expiry status is calculated, not stored
`VALID / EXPIRING_SOON / EXPIRED / NO_EXPIRY` is **calculated from `expiryDate` when it is read** (in the API and in SQL filters), so it can never go out of date.

## Monorepo layout (target)
```
apps/
  web/
    src/app/            (Next.js App Router routes)
    src/components/
    src/lib/api.ts      (typed API client)
  api/
    src/modules/
      auth/  users/  members/  documents/  storage/  crypto/
      extraction/  reminders/  notifications/  health/
    prisma/schema.prisma
services/
  ocr/
    app/main.py  app/preprocess.py  app/ocr.py
    Dockerfile  requirements.txt
packages/
  shared/
    src/enums.ts  src/schemas/*.ts  (Zod)
```

## Configuration
All configuration comes from environment variables (see `.env.example`). Main ones:
`DATABASE_URL`, `REDIS_URL`, `S3_*`, `VAULT_MASTER_KEY`, `JWT_SECRET`, `AI_PROVIDER` (`ollama`|`gemini`), `OLLAMA_URL`, `OLLAMA_MODEL`, `OCR_URL`, `GEMINI_API_KEY`, `TELEGRAM_BOT_TOKEN`, `SMTP_*`.
