# 02 · Requirements

Priorities: **P0** = needed for v1.0 · **P1** = should have · **P2** = nice to have.
Reference requirement IDs (e.g. `FR-12`) in commits and PRs.

## Functional requirements

### Accounts and auth
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | User can register and log in with email + password | P0 |
| FR-02 | Sessions use secure httpOnly cookies (JWT access + refresh) | P0 |
| FR-03 | User can log out and change password | P0 |
| FR-04 | Seed command creates a demo account with sample documents | P1 |

### Family members
| ID | Requirement | Priority |
|---|---|---|
| FR-10 | Each user automatically gets a "Self" member | P0 |
| FR-11 | User can add, edit and delete members (e.g. "Dad", "Mom", "Car – MH12AB1234") | P0 |
| FR-12 | Every document belongs to exactly one member | P0 |

### Documents
| ID | Requirement | Priority |
|---|---|---|
| FR-20 | Upload JPG, PNG or PDF (max 10 MB) from file picker or camera | P0 |
| FR-21 | File is encrypted before it is stored (see security doc) | P0 |
| FR-22 | User can view or download the original (decrypted on the fly) | P0 |
| FR-23 | User can enter or edit fields by hand: type, title, number, issue date, expiry date, notes | P0 |
| FR-24 | User can delete a document (file + data + reminders) | P0 |
| FR-25 | Documents without an expiry date (e.g. PAN) are supported | P0 |
| FR-26 | Renewal: upload a new version and keep the history of old versions | P2 |

### Automatic extraction (AI)
| ID | Requirement | Priority |
|---|---|---|
| FR-30 | After upload, extraction runs in the background; the UI shows a "processing" status | P0 |
| FR-31 | System detects the document type out of the supported list | P0 |
| FR-32 | System extracts document number, holder name, issue date, expiry date | P0 |
| FR-33 | Each field has a confidence score; overall confidence below 0.8 sends the document to `NEEDS_REVIEW` | P0 |
| FR-34 | The user reviews pre-filled fields next to the image and confirms | P0 |
| FR-35 | AI provider can be switched: `ollama` (default, local) or `gemini` (opt-in cloud) | P1 |
| FR-36 | Lite mode: Tesseract + rule-based extraction for low-RAM machines | P2 |

### Reminders
| ID | Requirement | Priority |
|---|---|---|
| FR-40 | Default reminders at 30, 7 and 1 days before expiry, plus on the expiry day | P0 |
| FR-41 | User can customise reminder offsets per document | P1 |
| FR-42 | Channels: email (P0), Telegram bot (P0), web push (P1) | P0 |
| FR-43 | User links Telegram by sending `/start <code>` to the bot | P0 |
| FR-44 | Reminders are not sent twice and are retried on failure | P0 |
| FR-45 | Reminders are recalculated when the expiry date changes | P0 |

### Dashboard and search
| ID | Requirement | Priority |
|---|---|---|
| FR-50 | Dashboard groups documents as Expired 🔴 / Expiring ≤30 days 🟠 / Valid 🟢 / No expiry ⚪ | P0 |
| FR-51 | Filter by member, type, status; search by title and number | P0 |
| FR-52 | Timeline view of upcoming expiries | P1 |
| FR-53 | Export all expiry dates as an `.ics` calendar file | P1 |

### PWA
| ID | Requirement | Priority |
|---|---|---|
| FR-60 | Web app can be installed on phones (manifest, icons, service worker) | P1 |
| FR-61 | Camera capture on mobile for upload | P1 |

## Supported document types (v1)
`PUC` · `DRIVING_LICENCE` · `VEHICLE_RC` · `VEHICLE_INSURANCE` · `HEALTH_INSURANCE` · `PASSPORT` · `PAN` · `AADHAAR` · `RENT_AGREEMENT` · `WARRANTY` · `SUBSCRIPTION` · `OTHER`

## Non-functional requirements
| ID | Requirement |
|---|---|
| NFR-01 | **Privacy:** no external network calls by default; works offline once models are downloaded |
| NFR-02 | **Hardware:** whole stack uses ≤ 6 GB RAM on a 16 GB laptop with no dedicated GPU |
| NFR-03 | **Performance:** extraction finishes in ≤ 30 s per document on CPU; API p95 under 300 ms (not counting AI) |
| NFR-04 | **Security:** AES-256-GCM for files and sensitive fields; argon2 password hashing; OWASP Top 10 aware |
| NFR-05 | **Setup:** a new developer runs everything in < 10 min using `docs/11-local-setup.md` |
| NFR-06 | **Quality:** TypeScript strict mode, lint + tests in CI, ≥ 70% API test coverage |
| NFR-07 | **Accessibility:** keyboard navigation, labels, WCAG AA contrast |
| NFR-08 | **Portability:** works on Windows, macOS and Linux through Docker |
