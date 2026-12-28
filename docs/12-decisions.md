# 12 · Architecture Decision Records (ADR)

> A short log of important decisions: **what** we chose, **why**, and what we **rejected**. Add new entries at the bottom. Don't delete old ones; mark them "Superseded by ADR-xxx".

---

### ADR-001: Self-hosted and local-first, no hosted deployment for v1
- **Date:** 2026-12-28 · **Status:** Accepted
- **Context:** The app stores highly sensitive documents. Free cloud hosting has little RAM and can't run local AI models.
- **Decision:** v1 runs fully locally with Docker Compose and is distributed as open source on GitHub. A demo video replaces a live link.
- **Consequences:** Strong privacy story; there is no live link, so the README and demo video must be very good. Hosting can be added later through the `AI_PROVIDER=gemini` switch and S3-compatible storage.

### ADR-002: npm workspaces monorepo
- **Date:** 2026-12-28 · **Status:** Accepted
- **Decision:** One repo with `apps/web`, `apps/api`, `services/ocr`, `packages/shared`, using npm workspaces.
- **Why:** Shared Zod schemas and types, one place for docs and issues, simple for contributors. npm comes with Node, so there's nothing extra to install.
- **Rejected:** Separate repos (types drift apart, harder setup); Turborepo / Nx (unnecessary complexity at this size, can be added later).

### ADR-003: NestJS for the backend
- **Date:** 2026-12-28 · **Status:** Accepted
- **Why:** Clear module structure, dependency injection, guards and interceptors, first-class BullMQ and Swagger support. Matches the structure of enterprise codebases, which is useful for placements.
- **Rejected:** Express (no structure); Fastify (good, but more wiring needed); Next.js API routes only (background workers don't fit well).

### ADR-004: Reminders via a periodic scan, not one delayed job per reminder
- **Date:** 2026-12-28 · **Status:** Accepted
- **Decision:** Reminders are database rows. A repeatable BullMQ job every 15 minutes claims due rows atomically and sends them.
- **Why:** Editing an expiry date only means updating rows. Survives Redis data loss. Easy to inspect and test.
- **Trade-off:** Reminders can be up to 15 minutes late, which is fine for day-level reminders.

### ADR-005: OCR in a separate Python service
- **Date:** 2026-12-28 · **Status:** Accepted
- **Why:** PaddleOCR and OpenCV are the best tools available and are Python-only. Isolating them in Docker (Python 3.12) avoids version conflicts with the host's Python.
- **Rejected:** Tesseract.js in Node (lower accuracy on ID cards); kept as Lite-mode fallback via Tesseract in the OCR service.

### ADR-006: Local LLM (Ollama + qwen2.5:3b) for field extraction, behind a provider interface
- **Date:** 2026-12-28 · **Status:** Accepted
- **Why:** Free, offline and private; 3B q4 models run on a CPU within ~2.5 GB RAM. The provider interface allows Gemini (opt-in) or rules-only mode.
- **Safeguards:** Regex hints + validation + confidence threshold + human review to catch made-up values.

### ADR-007: Envelope encryption with AES-256-GCM
- **Date:** 2026-12-28 · **Status:** Accepted
- **Why:** A key per file plus a wrapping master key allows cheap key rotation; GCM detects tampering. Same pattern as cloud key-management services.
