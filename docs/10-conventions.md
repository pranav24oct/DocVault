# 10 · Conventions

## Language and style
- **TypeScript strict mode** everywhere (`"strict": true`, no `any` unless justified with a comment).
- Formatting by **Prettier** (2 spaces, single quotes, trailing commas, 100 columns). Linting by **ESLint**.
- Python: **ruff** (lint + format), type hints required, Python 3.12.

## Naming
| Thing | Convention | Example |
|---|---|---|
| Files (TS) | kebab-case | `documents.service.ts`, `upload-form.tsx` |
| React components | PascalCase | `DocumentCard` |
| Variables / functions | camelCase | `daysUntilExpiry()` |
| Constants / env vars | UPPER_SNAKE | `VAULT_MASTER_KEY` |
| DB models | PascalCase singular | `Document` |
| API paths | plural nouns, kebab-case | `/documents/:id/reminders` |
| Enums values | UPPER_SNAKE | `DRIVING_LICENCE` |

## NestJS module structure
```
modules/documents/
  documents.module.ts
  documents.controller.ts    ← HTTP only: parse, validate, call service
  documents.service.ts       ← business logic
  documents.repository.ts    ← (optional) Prisma queries
  dto/                       ← re-export Zod schemas from packages/shared
  documents.service.spec.ts  ← unit tests next to the code
```
- Controllers stay thin; business rules live in services.
- Always pass `userId` from the authenticated request into service methods. Never trust IDs in the request body to prove ownership.

## Frontend structure
- Server Components by default; add `"use client"` only when needed (forms, interactivity).
- All API calls go through `src/lib/api.ts` (typed fetch wrapper) + TanStack Query hooks in `src/hooks/`.

## Git workflow
- `main` is always working. Work on branches: `feat/upload-flow`, `fix/reminder-timezone`, `docs/api-spec`.
- **Conventional Commits:**
  - `feat(api): add document upload endpoint (FR-20)`
  - `fix(web): correct expiry badge colour`
  - `docs: update roadmap`
  - `chore: bump dependencies`
  - `test(api): crypto round trip tests`
- One logical change per commit. Update docs and the roadmap in the same commit.

## Testing
- Every service with logic gets unit tests. Every endpoint gets at least one e2e test (happy path + auth failure).
- Test names describe behaviour: `it('marks document NEEDS_REVIEW when confidence < 0.8')`.
- Never use real personal documents in tests.

## Environment variables
- Every new variable must be added to `.env.example` **with a comment** and validated at startup (Zod config schema).
