# AGENTS.md: Guide for AI Coding Agents

> **If you are an AI agent (Antigravity, Claude, Copilot, Cursor, Codex…) working on this repo, read this file first.**
> Humans: this is also the fastest way to understand the project.

## 1. What is DocVault?
DocVault is an **open-source, self-hosted, privacy-first document expiry tracker**.
A user uploads a photo or PDF of a document (PUC certificate, driving licence, insurance, passport…). OCR plus a **local LLM** detects the document type and **expiry date**, the file is stored **encrypted**, and the user is **reminded** (Telegram / email / web push) before it expires.

It runs fully **on the user's own machine** with `docker compose up`. No cloud is required.

## 2. Read these docs in order
| # | File | Read when |
|---|---|---|
| 1 | [docs/01-vision.md](docs/01-vision.md) | Always: the product goal and non-goals |
| 2 | [docs/02-requirements.md](docs/02-requirements.md) | Before building any feature (requirement IDs `FR-xx`) |
| 3 | [docs/03-architecture.md](docs/03-architecture.md) | Before touching more than one service |
| 4 | [docs/04-tech-stack.md](docs/04-tech-stack.md) | Before adding any dependency |
| 5 | [docs/05-data-model.md](docs/05-data-model.md) | Before changing the database |
| 6 | [docs/06-api-spec.md](docs/06-api-spec.md) | Before adding or changing endpoints |
| 7 | [docs/07-ai-pipeline.md](docs/07-ai-pipeline.md) | Before touching OCR / LLM code |
| 8 | [docs/08-security.md](docs/08-security.md) | Before touching auth, files, encryption |
| 9 | [docs/09-roadmap.md](docs/09-roadmap.md) | **To know the current status and what to do next** |
| 10 | [docs/10-conventions.md](docs/10-conventions.md) | Before writing code: style, naming, git |
| 11 | [docs/11-local-setup.md](docs/11-local-setup.md) | To run the project |
| 12 | [docs/12-decisions.md](docs/12-decisions.md) | Before reversing an earlier design choice |
| 13 | [docs/13-team-plan.md](docs/13-team-plan.md) | **Always: who owns which folders, git workflow** |

## 3. Golden rules for agents
1. **Check the roadmap first.** Ask the user which track they are (🅰️ Track A = Pranav: backend/infra, 🅱️ Track B = Nikhil: frontend/OCR) if it's unclear. Work on the next unchecked item **for that track** in the current step of `docs/09-roadmap.md`. Tick items when they are done.
1a. **Respect folder ownership** (`docs/13-team-plan.md`, `.github/CODEOWNERS`). Only edit files your user's track owns. Changes to `packages/shared` (the API contract) go in a separate, small PR.
1b. **Never commit to `main` directly.** Create a branch named as in the roadmap and commit with Conventional Commits.
2. **Docs are the source of truth.** If code and docs disagree, ask the user, then update whichever is wrong. If you change behaviour, update the related doc **in the same change**.
3. **Privacy first.** Never add telemetry, analytics or calls to external services that are enabled by default. Cloud AI (e.g. Gemini) must be **opt-in** through `AI_PROVIDER`.
4. **Never log or commit secrets or document contents.** Never log OCR text, document numbers or file bytes.
5. **Must run on a 16 GB RAM laptop with no strong GPU.** Prefer models of 3B parameters or smaller and CPU-friendly tools.
6. **Keep the one-command setup working.** `docker compose up` plus the steps in `docs/11-local-setup.md` must always work.
7. **Shared types live in `packages/shared`.** Do not duplicate Zod schemas or DTO types between the web app and the API.
8. **Record big decisions** as a new entry in `docs/12-decisions.md`.
9. **Explain changes for learning.** The repo owner is a student using this project to learn. Add a short entry to `docs/learning-log.md` describing *what* was done and *why*.

## 4. Repository map (target)
```
DocVoult/
├── AGENTS.md              ← you are here
├── README.md              ← public project page
├── docker-compose.yml     ← Postgres, Redis, MinIO, Ollama, OCR
├── .env.example
├── package.json           ← npm workspaces root
├── apps/
│   ├── web/               ← Next.js 15 frontend (PWA)
│   └── api/               ← NestJS backend + BullMQ workers
├── services/
│   └── ocr/               ← Python FastAPI + PaddleOCR + OpenCV
├── packages/
│   └── shared/            ← Zod schemas, enums, shared TS types
└── docs/                  ← all design documentation
```

## 5. Ports (local)
| Service | Port |
|---|---|
| Web (Next.js) | 3000 |
| API (NestJS) | 4000 |
| OCR service (FastAPI) | 8000 |
| PostgreSQL | 5432 |
| Redis | 6379 |
| MinIO API / Console | 9000 / 9001 |
| Ollama | 11434 |
