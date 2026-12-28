# 06 · API Specification

Base URL (local): `http://localhost:4000/api/v1`
Format: JSON (except file upload / download). Auth: httpOnly cookies `access_token` (15 min) + `refresh_token` (7 days).
Validation: Zod schemas from `packages/shared`. OpenAPI docs are generated at `/api/docs` (Swagger).

## Error format
```json
{ "statusCode": 400, "error": "Bad Request", "message": "expiryDate must be after issueDate", "code": "VALIDATION_ERROR" }
```

## Health
| Method | Path | Description |
|---|---|---|
| GET | `/health` | Checks DB, Redis, MinIO, OCR and LLM reachability |

## Auth
| Method | Path | Body | Response |
|---|---|---|---|
| POST | `/auth/register` | `{ email, password, name }` | `201 { user }` + sets cookies |
| POST | `/auth/login` | `{ email, password }` | `200 { user }` + sets cookies |
| POST | `/auth/refresh` | – (cookie) | `200` new cookies (refresh token rotated) |
| POST | `/auth/logout` | – | `204`, revokes refresh token |
| GET | `/auth/me` | – | `200 { user }` |
| PATCH | `/auth/password` | `{ currentPassword, newPassword }` | `204` |

## Members
| Method | Path | Description |
|---|---|---|
| GET | `/members` | List the user's members |
| POST | `/members` | `{ name, relation? }` |
| PATCH | `/members/:id` | Update |
| DELETE | `/members/:id` | Delete (not allowed for the Self member) |

## Documents
| Method | Path | Description |
|---|---|---|
| POST | `/documents` | `multipart/form-data`: `file`, `memberId`, optional `title`, `type`. Returns `201 { id, status: "PROCESSING" }`. Use `?skipExtraction=true` to enter fields by hand. |
| GET | `/documents` | Query: `memberId`, `type`, `expiry=EXPIRED\|EXPIRING_SOON\|VALID\|NO_EXPIRY`, `q`, `page`, `limit`, `sort=expiryDate` |
| GET | `/documents/summary` | Counts by expiry status (for the dashboard) |
| GET | `/documents/:id` | Document details + `expiryStatus` + `daysLeft` + extraction suggestions |
| PATCH | `/documents/:id` | Edit fields; changing `expiryDate` / `reminderOffsets` regenerates reminders |
| POST | `/documents/:id/confirm` | Accept the reviewed fields → `ACTIVE` |
| POST | `/documents/:id/reextract` | Run extraction again |
| GET | `/documents/:id/file` | Streams the decrypted original (`Content-Disposition: inline`) |
| DELETE | `/documents/:id` | Deletes the document, its file and reminders |

### Document response shape
```json
{
  "id": "clx…",
  "memberId": "clx…",
  "memberName": "Dad",
  "type": "PUC",
  "title": "PUC – MH12AB1234",
  "status": "ACTIVE",
  "docNumberMasked": "••••1234",
  "holderName": "R. Sharma",
  "issueDate": "2026-07-10",
  "expiryDate": "2027-01-09",
  "expiryStatus": "EXPIRING_SOON",
  "daysLeft": 12,
  "confidence": 0.94,
  "reminderOffsets": [30, 7, 1, 0],
  "createdAt": "2026-12-28T10:00:00Z"
}
```

## Reminders and channels
| Method | Path | Description |
|---|---|---|
| GET | `/documents/:id/reminders` | Upcoming and sent reminders |
| GET | `/channels` | The user's notification channels |
| POST | `/channels/email` | `{ email }`: sends a verification email |
| POST | `/channels/telegram/link` | Returns `{ code, botUsername }`; the user sends `/start <code>` to the bot |
| POST | `/channels/push` | `{ subscription }` web push subscription |
| PATCH | `/channels/:id` | `{ enabled }` |
| DELETE | `/channels/:id` | Remove |
| POST | `/channels/:id/test` | Sends a test notification |

## Calendar
| Method | Path | Description |
|---|---|---|
| GET | `/calendar.ics` | `.ics` file with every expiry date as an all-day event |

## Internal service: OCR (`services/ocr`, not public)
| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/health` | – | `{ status: "ok", engine: "paddle" }` |
| POST | `/ocr` | `multipart file` (image or PDF) | `{ text, lines: [{ text, confidence, bbox }], avgConfidence, pages }` |
