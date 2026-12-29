# 13 · Team Plan and Collaboration Workflow

> How two developers build DocVault in parallel **without stepping on each other**.
> Work is **divided by ownership** (who owns which folders), not just split into tasks.

## 1. Team and tracks

| | 🅰️ Track A: Backend, Security & Infra | 🅱️ Track B: Frontend, OCR & UX |
|---|---|---|
| **Owner** | **Pranav** (`@pranav24oct`) | **Friend** (`@FRIEND_GITHUB_USERNAME`) |
| **Owns folders** | `apps/api/**`, `docker-compose*.yml`, `.env.example`, root `package.json`, `.github/workflows/**` | `apps/web/**`, `services/ocr/**`, `e2e/**` |
| **Shared (both review)** | `packages/shared/**` (the API contract), `docs/**` | same |
| **Main skills (for resume)** | NestJS, PostgreSQL/Prisma, AES-256 encryption, BullMQ queues, LLM integration (Ollama), Telegram/email, Docker, CI/CD | Next.js/React, Tailwind/shadcn, UX, Python FastAPI, PaddleOCR + OpenCV (computer vision), PWA, Playwright e2e |
| **Interview story** | "I designed the secure backend, encryption and AI job pipeline" | "I built the product UI and the computer-vision OCR service" |

> Both tracks include AI work and full-stack interaction, so **both people get a strong resume story**. Tracks can be swapped by editing this table and `.github/CODEOWNERS`.

### Why divide by folders?
- **Fewer merge conflicts.** Two people editing the same file at the same time is the main cause of conflicts. With folder ownership, each person mostly edits only their own files.
- **Clear responsibility.** If the upload page breaks, Track B fixes it. If encryption breaks, Track A fixes it.
- **Parallel work.** Track B builds UI against the agreed contract (`packages/shared` + `docs/06-api-spec.md`) even before the backend endpoint exists, using mock data.

## 2. The contract-first rule 📜
The two tracks meet at **one boundary: the API.**
1. Before building a feature, the endpoint shape is written in `docs/06-api-spec.md` and its Zod schema in `packages/shared`.
2. **Changes to `packages/shared` need approval from both people** (enforced by CODEOWNERS).
3. Track B may mock the API (`apps/web/src/mocks/`) until Track A's endpoint is merged.

## 3. Step-by-step plan
Work moves in **steps**. Each step has an A part and a B part that run **in parallel**, and ends with a **sync point** where both parts are merged and tested together before the next step starts.

```mermaid
flowchart LR
    S0["Step 0: Foundation (A leads)"] --> S1["Step 1: Scaffolds + contract"]
    S1 --> S2["Step 2: Auth + members"]
    S2 --> S3["Step 3: Documents (manual)"]
    S3 --> S4["Step 4: AI extraction"]
    S4 --> S5["Step 5: Reminders"]
    S5 --> S6["Step 6: Polish + v1.0 release"]
```

| Step | 🅰️ Pranav (Track A) | 🅱️ Friend (Track B) | ✅ Sync point (done when…) |
|---|---|---|---|
| **0 · Foundation** | npm workspaces root, TS base config, ESLint/Prettier, `.env.example`, `docker-compose.yml`, CI lint job | Clone repo, run local setup, review docs, report any unclear parts; install recommended VS Code extensions | Both can run `docker compose up -d` and `npm install` on their machines |
| **1 · Scaffolds + contract** | NestJS scaffold, config validation, `/health`, Prisma schema + first migration, `packages/shared` enums + schemas | Next.js scaffold, Tailwind + shadcn/ui, app layout, login/register **UI** (mocked), API client `lib/api.ts` | `npm run dev` starts both; web shows the health status from the API |
| **2 · Auth + members** | Auth module (register/login/refresh/logout/me), members module, e2e tests | Wire login/register to the real API, protected routes, members page | Register → login → see dashboard shell → add "Dad" works end to end |
| **3 · Documents (manual)** | Crypto service (envelope AES-GCM) + tests, MinIO storage, documents CRUD + file download, ownership guard | Dashboard (status cards + list + filters), upload form (drag/drop + manual fields), document detail/edit/delete page | Upload a PDF with manual expiry → appears on dashboard with the right badge → open the original file |
| **4 · AI extraction** | BullMQ setup, extraction worker, regex rules, Ollama provider, validation + confidence | **OCR service** (FastAPI + PaddleOCR + OpenCV + Dockerfile + pytest), review screen, processing-status polling | Upload a sample PUC → fields filled in automatically → review → confirm |
| **5 · Reminders** | Reminder generation, dispatcher job, email (Mailpit), Telegram bot, `.ics` endpoint | Settings page (channels, Telegram link flow, test button, default offsets), timeline view, calendar download button | Document expiring tomorrow → reminder arrives on Telegram and in Mailpit |
| **6 · Polish + release** | Seed/demo data, Gemini provider + Lite mode, CI test + Docker build jobs, security review | PWA (manifest, icons, camera), web push UI, Playwright e2e, README screenshots + demo GIF/video | `v1.0.0` tagged; demo video in README |

Detailed checklists for each step are in [`09-roadmap.md`](09-roadmap.md).

## 4. Daily git workflow (both developers)

```mermaid
flowchart LR
    A["git pull on main"] --> B["create branch"]
    B --> C["code + commit"]
    C --> D["push branch"]
    D --> E["open Pull Request"]
    E --> F["other person reviews"]
    F --> G["Squash & merge to main"]
    G --> A
```

```bash
# 1. Start from the latest main
git checkout main
git pull

# 2. Create a branch for ONE task (prefix with track)
git checkout -b feat/api-auth-module        # Track A example
git checkout -b feat/web-dashboard          # Track B example

# 3. Commit small, meaningful changes (Conventional Commits)
git add .
git commit -m "feat(api): add register and login endpoints (FR-01)"

# 4. Push and open a PR on GitHub
git push -u origin feat/api-auth-module

# 5. While working on a long branch, bring in main's latest changes daily
git fetch origin
git rebase origin/main      # or: git merge origin/main
```

### Rules
1. 🚫 **Nobody pushes directly to `main`.** Everything goes through a Pull Request.
2. 👀 **Every PR is reviewed by the other person** (at least 1 approval). Reviewing each other's code also helps you both learn.
3. 🌿 **One branch = one task** (from the roadmap). Keep PRs small, ideally under ~400 changed lines.
4. 🔗 **Link the issue** in the PR description: `Closes #12`.
5. ✅ **CI must pass** (lint + typecheck + tests) before merging.
6. 🔀 **Merge with "Squash and merge"** so `main` has one clean commit per task.
7. 📝 **Tick the roadmap box** and add to `learning-log.md` in the same PR.
8. ⚠️ **Hotspot files:** `package-lock.json`, `packages/shared/**`, `prisma/schema.prisma`, `docker-compose.yml`. Pull before editing them, and say so in chat ("I'm changing the schema now").

### Handling merge conflicts
```bash
git fetch origin
git rebase origin/main
# fix the conflicted files in VS Code (it shows "Accept Current / Incoming / Both")
git add <fixed files>
git rebase --continue
git push --force-with-lease
```
For `package-lock.json` conflicts: accept main's version, then run `npm install` again and commit the result.

## 5. GitHub setup (one-time, done by the repo owner)
1. **Add the collaborator:** Repo → Settings → Collaborators → *Add people* → friend's username (they accept the email invite).
2. **Protect `main`:** Settings → Branches → *Add branch ruleset* for `main`:
   - Require a pull request before merging (1 approval)
   - Require status checks to pass (after CI exists in Step 0)
   - Block force pushes
3. **Project board:** Projects → *New project* → Board → columns `Todo · In Progress · In Review · Done`. Create one **issue per roadmap task**, label it `track-a` / `track-b` + `step-N`, and assign the owner.
4. **Labels:** `track-a`, `track-b`, `step-0` … `step-6`, `contract`, `bug`, `good first issue`, `docs`.
5. Replace `@FRIEND_GITHUB_USERNAME` in `.github/CODEOWNERS` and this file.

## 6. Communication
- **Before starting a task:** move its issue to *In Progress* and assign yourself.
- **Contract change:** open a small PR changing only `packages/shared` + `docs/06-api-spec.md` first; once merged, both build on it.
- **Weekly 20-minute sync:** demo what was merged, plan the next step, update the roadmap.
- **Blocked?** Comment on the issue and tag the other person, and keep working with mocks meanwhile.

## 7. Using AI agents on the team
Each person can use their own AI agent. Start every session with:
> "Read `AGENTS.md` and `docs/13-team-plan.md`. I am **Track A (or B)**. Continue my next unchecked task in `docs/09-roadmap.md`. Only edit files my track owns; propose changes to shared files as a separate PR."
