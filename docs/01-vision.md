# 01 · Vision

## The problem
Every household has important documents that **expire**:
- 🚗 PUC certificate (every 6–12 months; fines if expired)
- 🛡 Vehicle and health insurance
- 🪪 Driving licence, passport
- 📃 Rent agreements, warranties, subscriptions

People forget renewal dates, pay **fines and late fees**, or scramble to find the document when it's needed. Existing options are poor:
- **Phone gallery / WhatsApp "saved messages"**: no reminders, hard to search
- **Calendar reminders**: have to be entered by hand, so people don't do it
- **DigiLocker**: only government-issued documents, no reminders for private documents
- **Cloud apps**: sensitive documents (Aadhaar, passport) sit on someone else's server

## The solution
**DocVault**: *"Snap it once, never miss an expiry again."*

1. Take a photo or upload a PDF of the document.
2. DocVault **reads it** (OCR + local AI) and fills in the type, number, holder and **expiry date**.
3. You confirm with one click.
4. You get **reminders** on Telegram, email or browser before it expires.
5. The original file is stored **encrypted** on **your own machine**.

## Target users
| Persona | Need |
|---|---|
| **Student / young professional** | Tracks their own licence, insurance, PUC and subscriptions |
| **Family organiser** (main persona) | Tracks documents for parents, siblings, vehicles |
| **Self-hosting enthusiast** | Wants a private alternative to cloud document apps |

## Product principles
1. **Privacy first.** Works fully offline. No telemetry. Cloud AI only if the user turns it on.
2. **Low effort.** Adding a document should take under 30 seconds.
3. **Trust but verify.** The AI suggests, the user confirms. Low-confidence results always go to review.
4. **Runs on a normal laptop.** 16 GB RAM, no dedicated GPU required.
5. **One-command setup.** `docker compose up`.

## Goals (v1.0)
- Upload → automatic extraction → confirm → reminders, working end to end
- Supports 10+ Indian document types
- Encrypted storage, family members, dashboard, search, calendar export
- Polished README, demo video, tests, CI, so it works as a portfolio and open-source project

## Non-goals (v1.0)
- ❌ Native mobile apps (the PWA covers mobile)
- ❌ A multi-tenant SaaS / public hosted service
- ❌ Applying for renewals on the user's behalf
- ❌ Payments
- ❌ Editing or signing documents

## Success metrics
| Metric | Target |
|---|---|
| Expiry date extraction accuracy (test set) | ≥ 90% |
| Time to add a document | < 30 s |
| Setup time for a new developer | < 10 min |
| Reminder delivery | 100% of due reminders sent within 15 min |
| Test coverage (API) | ≥ 70% |
