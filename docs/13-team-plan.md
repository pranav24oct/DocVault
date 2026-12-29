# 13 · Team Plan and Collaboration Workflow

> **Goal: Both developers understand the ENTIRE project** — frontend, backend, database, security, OCR, local AI, queues, and DevOps — so both can explain every layer in interviews.
>
> Instead of locking one person to backend and the other to frontend, **both Pranav and Nikhil work on every step and every layer**, splitting tasks inside each step into small, non-overlapping feature branches.

## 1. Team

| Developer | GitHub | Badge in roadmap |
|---|---|---|
| **Pranav** | `@pranav24oct` | 🟦 **P** |
| **Nikhil** | `@nikhilbahekar5-arch` | 🟩 **N** |
| **Both together** | Pair / both review | 🤝 **Both** |

## 2. How work is split (full-stack rotation)

Both developers get hands-on experience in **every layer**:

| Step | What we build | 🟦 Pranav touches | 🟩 Nikhil touches |
|---|---|---|---|
| **0 · Foundation** | Repo, Docker, CI, setup | Workspace, Docker Compose, CI *(done)* | Local setup, verify Docker, doc feedback |
| **1 · Scaffolds + contract** | NestJS + Prisma + Next.js + shared contract | Backend scaffold (`apps/api`, `/health`, Swagger) + shared contract PR | Prisma schema + migration + Frontend scaffold (`apps/web`, layout, API client) |
| **2 · Auth + members** | Login, register, JWT cookies, family members | Backend Auth module (`register/login/refresh/logout`) + Frontend Members page | Backend Members module (`CRUD` + auto `"Self"`) + Frontend Auth pages & protected routes |
| **3 · Documents (manual)** | Encrypted upload, storage, dashboard | Backend Crypto (AES-256-GCM) & Storage (MinIO) + Frontend Upload form | Backend Documents CRUD & file streaming + Frontend Dashboard & Document detail page |
| **4 · AI extraction** | OCR service, queue, Ollama, review UI | Backend BullMQ queue & Ollama provider + Frontend Processing status & Review UI | Python OCR service (`services/ocr`, FastAPI + PaddleOCR + OpenCV) + Backend regex rules & scoring |
| **5 · Reminders** | Scheduled jobs, email, Telegram, calendar | Backend Reminder engine & Email (Mailpit) + Frontend Timeline & `.ics` download | Backend Telegram bot & `.ics` endpoint + Frontend Settings (channels, Telegram link, test button) |
| **6 · Polish + v1.0** | Seed, providers, PWA, tests, CI, demo | Gemini/Lite provider + Playwright e2e + CI tests/builds | Demo seed script + PWA (manifest, camera) + Web Push UI + README media |

> **Why this works for learning & interviews:**
> - Neither person gets stuck in only one layer.
> - Every single step has a **Frontend + Backend mix** for both of you.
> - **Mandatory PR review** means even for the part your partner wrote, you read and test it before merging.

### Avoiding merge conflicts without folder locks
1. **One branch = one small task / module** (e.g. `feat/api-members`, `feat/web-auth`).
2. **Don't edit the same file at the same time.** Check the roadmap issue before starting.
3. **Contract-first:** Before building a feature, agree on the API shape in `docs/06-api-spec.md` and `packages/shared`. Changes to `packages/shared` go in a small PR reviewed by both.
4. **Hotspot files** (`package-lock.json`, `prisma/schema.prisma`, `docker-compose.yml`): pull `main` first and give a quick heads-up in chat before editing.

## 3. Step-by-step sync points

```mermaid
flowchart LR
    S0["Step 0: Foundation"] --> S1["Step 1: Scaffolds + contract"]
    S1 --> S2["Step 2: Auth + members"]
    S2 --> S3["Step 3: Documents (manual)"]
    S3 --> S4["Step 4: AI extraction"]
    S4 --> S5["Step 5: Reminders"]
    S5 --> S6["Step 6: Polish + v1.0 release"]
```

You only move to Step `N+1` after Step `N`'s **sync point** passes (both parts merged into `main` and tested together).

## 4. Daily git workflow (both developers)

```mermaid
flowchart LR
    A["git pull on main"] --> B["create branch"]
    B --> C["code + commit"]
    C --> D["push branch"]
    D --> E["open Pull Request"]
    E --> F["partner reviews & explains questions"]
    F --> G["Squash & merge to main"]
    G --> A
```

```bash
# 1. Start from the latest main
git checkout main
git pull

# 2. Create a branch for ONE task from the roadmap
git checkout -b feat/api-members      # example
git checkout -b feat/web-auth         # example

# 3. Commit small, meaningful changes (Conventional Commits)
git add .
git commit -m "feat(api): add members CRUD module (FR-10..12)"

# 4. Push and open a PR on GitHub
git push -u origin feat/api-members

# 5. Keep your branch up to date with main
git fetch origin
git rebase origin/main
```

### Rules
1. 🚫 **Nobody pushes directly to `main`.** Everything goes through a Pull Request.
2. 👀 **Every PR is reviewed by the other person** (1 approval required). When reviewing, ask *"why did you do it this way?"* — that helps both of you learn.
3. 🌿 **One branch = one task** from `docs/09-roadmap.md`.
4. 🔗 **Link the issue** in the PR description (`Closes #12`).
5. ✅ **CI must pass** (format, lint, typecheck, tests) before merging.
6. 🔀 **Squash and merge** so `main` stays clean.
7. 📝 **Tick the roadmap box** and add a short note to `docs/learning-log.md` in the same PR.

### Handling merge conflicts
```bash
git fetch origin
git rebase origin/main
# resolve conflicts in VS Code ("Accept Current / Incoming / Both")
git add <fixed files>
git rebase --continue
git push --force-with-lease
```
For `package-lock.json` conflicts: accept `main`'s version, run `npm install`, and commit the updated lockfile.

## 5. GitHub setup (one-time)
1. **Collaborator:** Repo → Settings → Collaborators → add `@nikhilbahekar5-arch`.
2. **Protect `main`:** Settings → Rules → Rulesets → **Import a ruleset** → `.github/rulesets/protect-main.json`.
3. **Project board:** Projects → Board with columns `Todo · In Progress · In Review · Done`. Create one issue per roadmap task with labels `step-N`, `frontend`, `backend`, `ai-ocr`, `docs`, and assign `pranav24oct` or `nikhilbahekar5-arch`.

## 6. Using AI agents on the team
Start every session with:
> "Read `AGENTS.md` and `docs/13-team-plan.md`. I am **Pranav (or Nikhil)**. Continue my next unchecked task in `docs/09-roadmap.md`, and explain **what** we are doing and **why** so I learn the whole stack."
