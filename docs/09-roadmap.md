# 09 · Roadmap and Status

> **Live progress tracker (Full-Stack Rotation).** Both Pranav (`🟦 P`) and Nikhil (`🟩 N`) work across **frontend, backend, OCR/AI, and infra** inside each step so both understand the entire project. See [13-team-plan.md](13-team-plan.md).
>
> **Rules:** Pick your next unchecked task in the **current step**, create the suggested branch, tick `[x]` in the PR that completes it. Move to the next step only after the **sync point** passes.

**Current step:** Step 1: Scaffolds + contract
**Last updated:** 2026-12-31

---

## Step 0: Foundation
- [x] 🤝 Product and technical documentation (`docs/`, `AGENTS.md`)
- [x] 🤝 README, LICENSE (MIT), CONTRIBUTING, `.gitignore`
- [x] 🟦 P `git init`, publish to GitHub (`pranav24oct/DocVault`)
- [x] 🤝 Team plan, CODEOWNERS, PR / issue templates
- [x] 🟦 P npm workspaces root, `tsconfig.base.json`, ESLint + Prettier, `.editorconfig` · `chore/workspace-setup`
- [x] 🟦 P `.env.example` + `docker-compose.yml` (Postgres, Redis, MinIO, Mailpit, Ollama) · `chore/docker-compose`
- [x] 🟦 P CI: GitHub Actions lint + typecheck job · `ci/lint-typecheck`
- [ ] 🟦 P GitHub settings: add Nikhil as collaborator, import `protect-main.json` ruleset, create labels & project board
- [ ] 🟩 N Accept collaborator invite, install recommended VS Code extensions
- [ ] 🟩 N Clone, run `docs/11-local-setup.md` (`npm install`, `docker compose up -d`), fix or report unclear steps · `docs/setup-feedback`
- **✅ Sync point:** both run `npm install` + `docker compose up -d` successfully

## Step 1: Scaffolds + contract *(both touch BE + FE setup)*
- [x] 🤝 `packages/shared`: enums + Zod schemas for auth, members, documents · `feat/shared-contract`
- [ ] 🟦 P **BE:** NestJS app `apps/api` — config validation (Zod), `/api/v1/health`, Swagger · `feat/api-scaffold`
- [ ] 🟩 N **DB:** Prisma schema (from `05-data-model.md`) + first migration · `feat/api-prisma-schema`
- [x] 🟩 N **FE:** Next.js app `apps/web` — Tailwind, shadcn/ui, base layout, theme · `feat/web-scaffold`
- [ ] 🟦 P **FE:** Typed API client `src/lib/api.ts`, TanStack Query provider, health status footer · `feat/web-api-client`
- **✅ Sync point:** `npm run dev` starts web + api; web footer shows the live API health status

## Step 2: Auth + members *(swap BE/FE)*
- [ ] 🟦 P **BE:** Auth module — register / login / refresh / logout / me (argon2, JWT cookies, throttling) · `feat/api-auth` (FR-01..03)
- [ ] 🟩 N **BE:** Members module (`CRUD` + auto-create "Self") · `feat/api-members` (FR-10..12)
- [ ] 🟩 N **FE:** Login & register pages wired to API, protected layout, logout, auth redirect · `feat/web-auth`
- [ ] 🟦 P **FE:** Members management page wired to API · `feat/web-members`
- [ ] 🤝 **Test:** e2e tests for auth + members (Supertest) · `test/api-auth-members`
- **✅ Sync point:** register → login → dashboard shell → add member, end to end

## Step 3: Documents — manual entry *(swap BE/FE)*
- [ ] 🟦 P **BE:** Crypto service (envelope AES-256-GCM + unit tests) + MinIO storage service · `feat/api-crypto-storage` (FR-21)
- [ ] 🟩 N **BE:** Documents module — upload, list (filters), summary, get, patch, delete, file stream, ownership checks · `feat/api-documents` (FR-20..25, FR-50..51)
- [ ] 🟦 P **FE:** Upload flow — drag-drop / file picker + manual details form · `feat/web-upload`
- [ ] 🟩 N **FE:** Dashboard (status summary cards + list + filters/search) + Document detail page (preview, edit, delete) · `feat/web-dashboard`
- **✅ Sync point:** upload a PDF with a manual expiry date → correct badge on dashboard → original opens decrypted

## Step 4: AI extraction *(both touch AI + BE + FE)*
- [ ] 🟩 N **OCR (Python):** FastAPI + PaddleOCR + OpenCV pre-processing + Dockerfile + pytest + compose entry · `feat/ocr-service`
- [ ] 🟦 P **BE:** BullMQ setup + extraction worker skeleton + Ollama provider (JSON schema output, prompt v1) · `feat/api-queue-ollama`
- [ ] 🟩 N **BE:** Rule-based hints (regex) + validation + confidence scoring → `ACTIVE` / `NEEDS_REVIEW` · `feat/api-extraction-rules` (FR-30..34)
- [ ] 🟦 P **FE:** Processing status polling + review screen (image next to pre-filled fields) · `feat/web-review`
- [ ] 🤝 **Eval:** Synthetic fixture documents + `eval:extraction` script (target ≥ 90%) · `test/extraction-eval`
- **✅ Sync point:** upload a sample PUC → fields extracted automatically → review → confirm

## Step 5: Reminders *(swap BE/FE)*
- [ ] 🟦 P **BE:** Reminder generation (+ regen on edit), dispatcher repeatable job (atomic claim, retries), Email channel (Mailpit) · `feat/api-reminders-email` (FR-40, 41, 44, 45)
- [ ] 🟩 N **BE:** Telegram bot channel (grammY, `/start <code>`) + `.ics` calendar endpoint · `feat/api-telegram-calendar` (FR-42, 43, 53)
- [ ] 🟩 N **FE:** Settings page — channels, Telegram linking, test notification, default offsets · `feat/web-settings`
- [ ] 🟦 P **FE:** Timeline view + `.ics` calendar download button · `feat/web-timeline` (FR-52)
- **✅ Sync point:** a document expiring tomorrow → reminder arrives on Telegram and in Mailpit

## Step 6: Polish + release v1.0
- [ ] 🟩 N **BE:** Seed script — demo account + sample documents · `feat/api-seed` (FR-04)
- [ ] 🟦 P **BE:** Gemini provider (opt-in) + Lite mode (Tesseract + rules) · `feat/api-providers` (FR-35, 36)
- [ ] 🟦 P **CI & QA:** GitHub Actions test + Docker build jobs + Playwright e2e for main flow · `ci/test-e2e`
- [ ] 🟩 N **FE:** PWA (manifest, icons, camera capture) + Web Push subscription UI · `feat/web-pwa-push` (FR-60, 61)
- [ ] 🤝 **Release:** Security review against `08-security.md`, README screenshots/GIF, 2-min demo video, tag `v1.0.0`
- **✅ Sync point:** fresh clone → setup → full flow works; `v1.0.0` released

## Later ideas (post v1)
- Document versions / renewal history (FR-26)
- Multi-language OCR (Hindi, Marathi…)
- WhatsApp channel
- Shared family accounts (multiple logins)
- Hosted demo (Vercel + Render + Neon + R2)
