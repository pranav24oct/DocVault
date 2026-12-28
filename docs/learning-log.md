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
