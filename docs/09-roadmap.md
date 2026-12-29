# 09 · Roadmap and Status

> **This is the live progress tracker.** Each task has an **owner track** (🅰️ Pranav · 🅱️ Nikhil · 🤝 both) and a **suggested branch name**.
> Rules: work on the first unchecked task **of your track** in the **current step**. Tick it (`[x]`) in the PR that completes it. The next step starts when the current step's **sync point** passes. See [13-team-plan.md](13-team-plan.md).

**Current step:** Step 0: Foundation
**Last updated:** 2026-12-29

---

## Step 0: Foundation
- [x] 🤝 Product and technical documentation (`docs/`, `AGENTS.md`)
- [x] 🤝 README, LICENSE (MIT), CONTRIBUTING, .gitignore
- [x] 🅰️ `git init`, publish to GitHub (`pranav24oct/DocVault`)
- [x] 🤝 Team plan, CODEOWNERS, PR / issue templates
- [ ] 🅰️ Add friend as collaborator, protect `main`, create labels and project board · *GitHub settings*
- [x] 🅰️ npm workspaces root, `tsconfig.base.json`, ESLint + Prettier, `.editorconfig` · `chore/workspace-setup`
- [x] 🅰️ `.env.example` + `docker-compose.yml` (Postgres, Redis, MinIO, Mailpit, Ollama) · `chore/docker-compose`
- [x] 🅰️ CI: GitHub Actions lint + typecheck job · `ci/lint-typecheck`
- [ ] 🅱️ Clone, follow `11-local-setup.md`, fix or report unclear steps · `docs/setup-feedback`
- [ ] 🅱️ Accept the collaborator invite, install the recommended VS Code extensions
- **✅ Sync point:** both run `npm install` + `docker compose up -d` successfully

## Step 1: Scaffolds + contract
- [ ] 🅰️ NestJS app `apps/api`: config validation (Zod), `/api/v1/health`, Swagger · `feat/api-scaffold`
- [ ] 🅰️ Prisma schema (from `05-data-model.md`) + first migration · `feat/api-prisma-schema`
- [ ] 🤝 `packages/shared`: enums + Zod schemas for auth, members, documents (A writes, B reviews) · `feat/shared-contract`
- [ ] 🅱️ Next.js app `apps/web`: Tailwind, shadcn/ui, base layout, theme · `feat/web-scaffold`
- [ ] 🅱️ Login + register pages (UI only, mocked) · `feat/web-auth-ui`
- [ ] 🅱️ Typed API client `src/lib/api.ts` + TanStack Query provider · `feat/web-api-client`
- **✅ Sync point:** `npm run dev` starts web + api; the web footer shows the API health status

## Step 2: Auth + members
- [ ] 🅰️ Auth module: register / login / refresh / logout / me (argon2, JWT cookies, throttling) · `feat/api-auth` (FR-01..03)
- [ ] 🅰️ Members module (auto-create "Self") · `feat/api-members` (FR-10..12)
- [ ] 🅰️ e2e tests for auth + members (Supertest) · `test/api-auth-members`
- [ ] 🅱️ Connect auth pages to the API, protected layout, logout, auth redirect · `feat/web-auth`
- [ ] 🅱️ Members management page · `feat/web-members`
- **✅ Sync point:** register → login → dashboard shell → add member, end to end

## Step 3: Documents (manual entry, no AI)
- [ ] 🅰️ Crypto service: envelope AES-256-GCM + unit tests (round trip, tamper) · `feat/api-crypto`
- [ ] 🅰️ Storage service (MinIO, S3 SDK) · `feat/api-storage`
- [ ] 🅰️ Documents module: upload, list (filters), summary, get, patch, delete, file stream; ownership checks · `feat/api-documents` (FR-20..25, FR-50..51)
- [ ] 🅱️ Dashboard: status summary cards + document list + filters/search · `feat/web-dashboard`
- [ ] 🅱️ Upload flow: drag-drop / file picker + manual details form · `feat/web-upload`
- [ ] 🅱️ Document detail page: preview, edit, delete · `feat/web-document-detail`
- **✅ Sync point:** upload a PDF with a manual expiry date → correct badge on the dashboard → original opens

## Step 4: AI extraction
- [ ] 🅱️ OCR service: FastAPI + PaddleOCR + OpenCV pre-processing + Dockerfile + pytest · `feat/ocr-service`
- [ ] 🅱️ Add OCR service to docker-compose (PR reviewed by A) · `chore/compose-ocr`
- [ ] 🅰️ BullMQ setup + extraction worker skeleton · `feat/api-queue`
- [ ] 🅰️ Rule-based hints (regex) + tests · `feat/api-extraction-rules`
- [ ] 🅰️ Ollama provider (JSON schema output) + prompt v1 · `feat/api-ollama-provider`
- [ ] 🅰️ Validation + confidence scoring → ACTIVE / NEEDS_REVIEW · `feat/api-extraction-scoring` (FR-30..34)
- [ ] 🅱️ Processing status polling + review screen (image next to pre-filled fields) · `feat/web-review`
- [ ] 🤝 Synthetic fixture documents + `eval:extraction` script (target ≥ 90%) · `test/extraction-eval`
- **✅ Sync point:** upload a sample PUC → fields extracted automatically → review → confirm

## Step 5: Reminders
- [ ] 🅰️ Reminder generation + regeneration when an expiry date is edited · `feat/api-reminders` (FR-40, 41, 45)
- [ ] 🅰️ Dispatcher repeatable job (atomic claim, retries) · `feat/api-dispatcher` (FR-44)
- [ ] 🅰️ Email channel (Nodemailer + Mailpit) · `feat/api-email`
- [ ] 🅰️ Telegram bot channel (grammY, `/start <code>`) · `feat/api-telegram` (FR-42, 43)
- [ ] 🅰️ `.ics` calendar endpoint · `feat/api-calendar` (FR-53)
- [ ] 🅱️ Settings page: channels, Telegram linking, test button, default offsets · `feat/web-settings`
- [ ] 🅱️ Timeline view + calendar download button · `feat/web-timeline` (FR-52)
- **✅ Sync point:** a document expiring tomorrow → reminder arrives on Telegram and in Mailpit

## Step 6: Polish + release v1.0
- [ ] 🅰️ Seed script: demo account + sample documents · `feat/api-seed` (FR-04)
- [ ] 🅰️ Gemini provider (opt-in) + Lite mode (Tesseract + rules) · `feat/api-providers` (FR-35, 36)
- [ ] 🅰️ CI: tests + Docker image builds + badges · `ci/test-build`
- [ ] 🅰️ Security review against `08-security.md` · `chore/security-review`
- [ ] 🅱️ PWA: manifest, icons, camera capture · `feat/web-pwa` (FR-60, 61)
- [ ] 🅱️ Web push subscription UI · `feat/web-push`
- [ ] 🅱️ Playwright e2e for the main flow · `test/e2e-main-flow`
- [ ] 🅱️ README screenshots + demo GIF · `docs/readme-media`
- [ ] 🤝 Record the 2-minute demo video, tag `v1.0.0` release
- **✅ Sync point:** fresh clone → setup → full flow works; `v1.0.0` released

## Later ideas (post v1)
- Document versions / renewal history (FR-26)
- Multi-language OCR (Hindi, Marathi…)
- WhatsApp channel
- Shared family accounts (multiple logins)
- Hosted demo (Vercel + Render + Neon + R2)
