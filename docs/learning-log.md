# 📚 Learning Log

> A diary of **what we built and why**, written for learning and interview preparation.
> Each session adds an entry. When preparing for interviews, read this top to bottom: it is your project story.

---

## Session 1: 2026-12-28 · Project foundation and documentation

### What we did
1. Chose the project: **DocVault**, a self-hosted document expiry tracker.
2. Wrote the **design documentation before any code**:
   - `01-vision.md`: the problem, users, goals and **non-goals**
   - `02-requirements.md`: numbered requirements (`FR-xx`, `NFR-xx`)
   - `03-architecture.md`: the services and how data flows between them
   - `04-tech-stack.md`: every tool and *why* it was chosen
   - `05-data-model.md`: the database schema
   - `06-api-spec.md`: every API endpoint
   - `07-ai-pipeline.md`: how OCR + LLM extraction works
   - `08-security.md`: threat model + encryption design
   - `09-roadmap.md`: phased task list (our progress tracker)
   - `10-conventions.md`: coding style + git rules
   - `12-decisions.md`: architecture decision records (ADRs)
3. Added `AGENTS.md` so any AI agent can pick up the project in a new session.

### Why we did it this way
- **Docs first = clear thinking.** Real companies write design docs (often called RFCs or design docs) before coding. It forces decisions early and avoids rewrites.
- **Non-goals matter.** Writing down what we *won't* build (mobile apps, payments) stops the project from growing until it never finishes.
- **Requirement IDs** (`FR-20`) let us link commits to features: "which code implements upload?" → search `FR-20`.
- **ADRs** record *why*. Six months later (or in an interview) you can explain every decision and the alternatives you rejected.
- **AGENTS.md** gives AI tools the context they need, so they follow our architecture instead of inventing their own.

### Interview talking points
- *"Why a separate Python OCR service?"* → The best OCR libraries are Python-only; isolating them in Docker avoids version conflicts, and the service has a single, clear job.
- *"How do you secure documents?"* → Envelope encryption: a random AES-256-GCM key per file, wrapped by a master key; key rotation only re-wraps the small keys.
- *"How do reminders work reliably?"* → They are database rows plus a periodic scanner job that claims them atomically, so editing a date is easy and nothing is lost if Redis restarts.

### Next session
Phase 0: initialise git, set up the npm workspace, TypeScript/ESLint config, `.env.example` and `docker-compose.yml`.

---

## Session 2: 2026-12-29 · Environment setup and team plan

### What we did
1. **Fixed the dev environment:** replaced Node v27 *alpha* with **Node 26 LTS**, enabled Windows **Virtual Machine Platform + WSL2** for Docker, and limited Docker to 6 GB RAM using `.wslconfig`.
2. **Published the repo** to GitHub: `pranav24oct/DocVault`.
3. **Divided the work between two developers** (`docs/13-team-plan.md`):
   - 🅰️ Track A (Pranav): backend, security, infrastructure
   - 🅱️ Track B (Nikhil): frontend, OCR service, UX
4. Rebuilt the roadmap into **steps**, each with A and B tasks plus a **sync point**.
5. Added `CODEOWNERS`, a PR template, issue templates and `.gitattributes`.

### Why we did it this way
- **LTS vs alpha:** libraries are tested against LTS (Long-Term Support) versions. Alpha builds can break packages in confusing ways.
- **WSL2:** Docker containers are Linux programs. On Windows they run in a lightweight Linux VM (WSL2), which needs Virtual Machine Platform.
- **Dividing by folder ownership** avoids merge conflicts and makes responsibility clear. This is how real teams split work (e.g. a "frontend team" and a "backend team").
- **Contract first:** both tracks agree on the API shape (`packages/shared` + `06-api-spec.md`) before building, so the frontend can build against mock data while the backend is still in progress.
- **Pull Requests + reviews:** every change is reviewed by the other person, which catches bugs and teaches both of you each other's part.
- **CODEOWNERS** automatically requests the right reviewer.
- **`.gitattributes` (`eol=lf`)** stops Windows (CRLF) and Mac/Linux (LF) line endings from showing up as fake changes in every file.

### Interview talking points
- *"How did you collaborate?"* → Feature branches, PRs with required reviews, CODEOWNERS, a protected main branch, a contract-first API, and a project board.
- *"How did you avoid conflicts?"* → Clear folder ownership plus a shared contract package; hotspot files (lockfile, schema) were announced before being edited.

### Next session
Step 0 (Track A): npm workspaces root, TypeScript/ESLint/Prettier config, `.env.example`, `docker-compose.yml`, CI lint job.

---

## Session 3: 2026-12-29 · Step 0 workspace, Docker Compose & CI

### What we did (branch: `chore/workspace-setup`)
1. **npm workspaces root (`package.json`)** managing `apps/*` and `packages/*`, with shared scripts (`dev`, `build`, `lint`, `typecheck`, `test`, `format:check`, `docker:up`, `docker:lite`).
2. **Code quality configs:** `tsconfig.base.json` (strict TypeScript), `eslint.config.mjs` (ESLint 9 flat config), `.prettierrc`, `.prettierignore`, and `.editorconfig`.
3. **Environment & local infra:** `.env.example` (every variable documented, no real secrets), `docker-compose.yml` (PostgreSQL 16, Redis 7, MinIO + auto-bucket init, Mailpit, Ollama), and `docker-compose.lite.yml` (skips Ollama for low-RAM machines).
4. **GitHub Actions CI (`.github/workflows/ci.yml`):** automatically runs `npm ci`, Prettier check, ESLint, and TypeScript typecheck on every push/PR to `main`.

### Why we did it this way
- **Workspaces:** lets Track A (`apps/api`) and Track B (`apps/web`) share `packages/shared` without publishing packages to npm or copying types around.
- **Healthchecks + `minio-init`:** `minio-init` waits until MinIO is healthy and automatically creates the `docvault-documents` bucket, so nobody has to create it by hand in the UI.
- **Lite compose override:** using a Compose `profiles: ['full-ai']` override avoids duplicating the entire `docker-compose.yml` for low-RAM users.
- **CI from Day 1:** even before app code exists, every PR is checked for formatting, linting, and type errors automatically.

### Interview talking points
- *"How do you keep local development consistent across machines?"* → Docker Compose with pinned major versions, healthchecks, an automatic MinIO bucket init container, `.editorconfig`, `.gitattributes`, and a single `.env.example`.
- *"How do you support contributors with weaker laptops?"* → A `docker-compose.lite.yml` override using Docker Compose profiles to turn off Ollama.

### Next session
Finish GitHub repo settings (collaborator + ruleset), merge this PR to `main`, then start **Step 1 (Track A)**: NestJS scaffold (`apps/api`), Prisma schema + first migration, and `packages/shared` contract.

---

## Session 3 update: Switched to full-stack rotation
- Changed `docs/13-team-plan.md`, `docs/09-roadmap.md`, `.github/CODEOWNERS`, `AGENTS.md`, and PR/issue templates from fixed Track A (backend) / Track B (frontend) to a **full-stack rotation**.
- Now **both Pranav (`🟦 P`) and Nikhil (`🟩 N`)** work on **both frontend and backend (plus AI/OCR, security, testing, DevOps)** inside every step, so both understand the entire codebase for interviews.
- To avoid merge conflicts without permanent folder locks, each task is a small branch/PR reviewed by the other person.


---

## Session 4: 2026-12-30 · Step 1 Next.js 15 web scaffold

### What we did (branch: `feat/web-scaffold`, Nikhil)
1. **Scaffolded `apps/web` with Next.js 15** (App Router, TypeScript strict mode, Tailwind CSS v4, `src/` directory).
2. **Initialized `shadcn/ui`** (`components.json`, `src/lib/utils.ts`, `src/components/ui/button.tsx`, CSS variables in `src/app/globals.css`).
3. **Created the base DocVault layout & home shell** (`src/app/layout.tsx`, `src/app/page.tsx`) with header, feature cards, and a footer placeholder for the API health check.
4. **Integrated into the monorepo:** extended `tsconfig.base.json` in `apps/web/tsconfig.json` and added `typecheck` so root `npm run lint`, `npm run typecheck`, and `npm run build` work.

### Why we did it this way
- **Root npm workspace hoisting:** running `create-next-app` with `--skip-install` and installing from the repo root keeps a single `package-lock.json` and avoids duplicate dependencies.
- **Extending `tsconfig.base.json` with `bundler` moduleResolution:** inherits strict TypeScript rules (`noUncheckedIndexedAccess`, `strict`) while matching Next.js 15's bundler resolution.

### Next session
Coordinate on `packages/shared` (`feat/shared-contract`) and wire the API health footer (`feat/web-api-client`) + Prisma schema (`feat/api-prisma-schema`).

---

## Session 5: 2026-12-31 · Step 1 shared contract (`packages/shared`)

### What we did (branch: `feat/shared-contract`)
1. Created `@docvault/shared` (`packages/shared`) as an npm workspace package with strict TypeScript (`tsconfig.base.json`).
2. Defined all shared domain enums (`DocType`, `DocStatus`, `ChannelType`, `ReminderStatus`, `ExpiryStatus`, `MemberRelation`) matching `docs/05-data-model.md` and `docs/06-api-spec.md`.
3. Added Zod validation schemas and inferred TypeScript types for **auth** (`registerSchema`, `loginSchema`, `changePasswordSchema`, `userSchema`, `authResponseSchema`), **members** (`createMemberSchema`, `updateMemberSchema`, `memberSchema`), **documents** (`createDocumentSchema`, `updateDocumentSchema` with `expiryDate > issueDate` refinement, `listDocumentsQuerySchema`, `documentSummarySchema`, `documentResponseSchema`), and **API errors** (`apiErrorSchema`).
4. Added Vitest unit tests in `packages/shared/src/schemas.spec.ts`.

### Why we did it this way
- **Single source of truth:** both `apps/api` (NestJS) and `apps/web` (Next.js + React Hook Form) import the exact same Zod schemas and TypeScript types from `@docvault/shared`, preventing drift between frontend forms, API validation, and OpenAPI docs.
- **Zero extra runtime bloat:** `@docvault/shared` only depends on `zod`, keeping it fast to build and easy to import anywhere in the monorepo.
