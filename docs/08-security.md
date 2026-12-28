# 08 · Security and Privacy

DocVault stores the most sensitive documents people own. Security is a core feature, not something added at the end.

## Threat model (what we protect against)
| Threat | Mitigation |
|---|---|
| Someone copies the storage folder or the MinIO bucket | Files are **encrypted at rest** (AES-256-GCM); keys are not stored next to the files |
| A database dump leaks | Document numbers are encrypted; passwords hashed with argon2; Aadhaar stored as last 4 digits only |
| Stolen session / XSS | httpOnly + `SameSite=Lax` + `Secure` (in production) cookies; strict Content Security Policy; React escapes output |
| CSRF | SameSite cookies + an `Origin` header check on state-changing requests |
| Brute-force login | Rate limiting (`@nestjs/throttler`), the same error message for an unknown email or a wrong password |
| Reading another user's document (IDOR) | **Every query is filtered by `userId`**; ownership checked in a guard / service |
| Malicious upload | Allow-list of MIME types checked with magic bytes (`file-type`), 10 MB limit, never executed or served as HTML |
| Sensitive data in logs | Pino redaction; never log OCR text, file bytes, tokens or document numbers |
| Data sent to a third party | Cloud AI is opt-in only (`AI_PROVIDER=gemini`), with a warning shown in the UI |

## Envelope encryption (files and sensitive fields)
```mermaid
flowchart LR
    MK["VAULT_MASTER_KEY (32 bytes, env var)"] -->|"encrypts"| DK["Per-file Data Key (random 32 bytes)"]
    DK -->|"AES-256-GCM"| F["File bytes → ciphertext in MinIO"]
    DK -.wrapped.-> DB[("Document.wrappedKey + iv + authTag")]
```
1. Upload → generate a random 32-byte **data key** and a 12-byte IV.
2. Encrypt the file with AES-256-GCM → store the ciphertext in MinIO, plus the IV and auth tag in the database.
3. Encrypt (wrap) the data key with the **master key** → store `wrappedKey` in the database.
4. Download → unwrap the data key → decrypt the stream → send it to the user. The plaintext is never written to disk.

*Why envelope encryption?* To rotate the master key, we only re-wrap the small data keys. The large files don't need re-encrypting. AWS KMS and Google Cloud KMS work the same way.

Module: `apps/api/src/modules/crypto/crypto.service.ts`, with unit tests for round trips and tamper detection (a changed auth tag must fail).

## Keys and secrets
- `VAULT_MASTER_KEY`: generate with `openssl rand -base64 32` or `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
- **If it is lost, the documents cannot be recovered.** The setup doc tells users to back it up.
- `JWT_SECRET`, `TELEGRAM_BOT_TOKEN`, `SMTP_PASS`, `GEMINI_API_KEY` come only from `.env`, which is never committed.

## Passwords and sessions
- argon2id, minimum 8 characters
- Access JWT 15 min; refresh token 7 days, stored **hashed** in the database, **rotated** on each use, revoked on logout

## Privacy commitments
- No telemetry, analytics or third-party scripts
- OCR raw text is discarded after extraction
- A user can delete their account and all their data (cascade + object deletion)
- Test fixtures must be synthetic; **real personal documents must never be committed**
