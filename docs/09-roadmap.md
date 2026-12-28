# 09 · Roadmap and Status

> **This is the live progress tracker.** Agents and contributors: work on the first unchecked item of the current phase, and tick it (`[x]`) in the same commit that completes it.

**Current phase:** Phase 0: Foundation
**Last updated:** 2026-12-28

---

## Phase 0: Foundation (docs + repo)
- [x] Product and technical documentation (`docs/01`–`12`, `AGENTS.md`)
- [x] README, LICENSE (MIT), CONTRIBUTING, .gitignore
- [ ] `git init` + first commit + push to GitHub
- [ ] npm workspaces root (`package.json`), TypeScript base config, ESLint + Prettier
- [ ] `.env.example` + `docker-compose.yml` (Postgres, Redis, MinIO, Mailpit, Ollama)
- [ ] `docs/11-local-setup.md` checked on a clean machine

## Phase 1: Core backend (manual documents, no AI)
- [ ] Scaffold NestJS app `apps/api` with config validation (Zod) and health endpoint
- [ ] `packages/shared`: enums + Zod schemas
- [ ] Prisma schema + first migration
- [ ] Auth module: register / login / refresh / logout / me (argon2, JWT cookies)
- [ ] Members module (auto-create "Self")
- [ ] Crypto service (envelope encryption) + unit tests
- [ ] Storage service (MinIO) + documents upload / download / CRUD with manual fields
- [ ] Ownership guard + e2e tests (Supertest)

## Phase 2: Web app
- [ ] Scaffold Next.js app `apps/web` with Tailwind + shadcn/ui
- [ ] Auth pages (login / register), protected layout
- [ ] Dashboard: summary cards + document list with filters
- [ ] Upload flow (file picker / drag-drop) + manual details form
- [ ] Document detail page (preview, edit, delete)
- [ ] Members management page

## Phase 3: AI extraction
- [ ] OCR service: FastAPI + PaddleOCR + OpenCV + Dockerfile + pytest
- [ ] BullMQ setup + extraction worker
- [ ] Rule-based hints (regex) + tests
- [ ] Ollama provider (JSON schema output) + prompt v1
- [ ] Validation + confidence scoring → ACTIVE / NEEDS_REVIEW
- [ ] Review screen (image next to pre-filled fields) + processing status polling
- [ ] Synthetic fixture set + `eval:extraction` script (target ≥ 90%)

## Phase 4: Reminders
- [ ] Reminder generation from expiry date + offsets (+ regeneration on edit)
- [ ] Repeatable dispatcher job (every 15 min, atomic claim, retries)
- [ ] Email channel (Nodemailer + Mailpit locally)
- [ ] Telegram bot channel (grammY, `/start <code>` linking)
- [ ] Settings page: channels, test notification, default offsets
- [ ] `.ics` calendar export

## Phase 5: Polish and release v1.0
- [ ] PWA (manifest, icons, camera capture)
- [ ] Web push channel
- [ ] Seed script with demo account + sample documents
- [ ] Gemini provider (opt-in) + Lite mode (Tesseract + rules)
- [ ] GitHub Actions CI (lint, typecheck, test, docker build) + badges
- [ ] Playwright e2e for the main flow
- [ ] README screenshots, demo GIF, 2-minute demo video
- [ ] Tag `v1.0.0` release

## Later ideas (post v1)
- Document versions / renewal history (FR-26)
- Multi-language OCR (Hindi, Marathi…)
- WhatsApp channel
- Shared family accounts (multiple logins)
- Hosted demo (Vercel + Render + Neon + R2)
