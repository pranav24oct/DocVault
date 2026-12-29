# 04 · Tech Stack (and why)

> Rule: **don't add a new dependency without a reason.** If you replace something here, add an ADR in `12-decisions.md`.

## Runtime versions
| Tool | Version | Notes |
|---|---|---|
| Node.js | **26 LTS** (24 LTS also fine) | Avoid pre-release versions (alpha / RC) |
| npm | 10+ | Uses npm **workspaces** for the monorepo |
| Python | **3.12** (inside Docker) | PaddleOCR doesn't support the newest Python versions yet, so the OCR service always runs in Docker |
| Docker Desktop | 4.x with WSL2 | Limit WSL memory to 4–6 GB (see setup doc) |

## Frontend: `apps/web`
| Tech | Purpose | Why this |
|---|---|---|
| **Next.js 15 (App Router)** | React framework | Industry standard; routing, layouts, image optimisation |
| **TypeScript (strict)** | Type safety | Catches bugs at compile time; shares types with the API |
| **Tailwind CSS** | Styling | Fast, consistent design |
| **shadcn/ui** (Radix) | Components | Accessible, customisable, code lives in our repo |
| **TanStack Query** | Server state | Caching, polling (for "processing" status), retries |
| **React Hook Form + Zod** | Forms | Validation uses the same schemas as the backend |
| **lucide-react** | Icons | Lightweight |
| **Serwist / next-pwa** | PWA | Installable app + offline shell |

## Backend: `apps/api`
| Tech | Purpose | Why this |
|---|---|---|
| **NestJS 11** | API framework | Modules, dependency injection, guards: an enterprise-style structure that's good to show in interviews |
| **Prisma** | ORM + migrations | Type-safe queries, readable schema |
| **PostgreSQL 16** | Database | Reliable, relational, full-text search |
| **BullMQ + Redis 7** | Background jobs | Retries, concurrency, repeatable jobs |
| **@aws-sdk/client-s3 → MinIO** | File storage | S3 API; works with any S3-compatible service later |
| **Node `crypto`** | AES-256-GCM | Built in, no extra library |
| **argon2** | Password hashing | Current best-practice algorithm |
| **@nestjs/jwt + passport-jwt** | Auth | Short-lived access token + refresh token in httpOnly cookies |
| **Zod** (via `packages/shared`) | Validation | One schema shared by frontend and backend |
| **Nodemailer** | Email | Works with any SMTP server (Mailpit locally) |
| **grammY** | Telegram bot | Modern, typed Telegram framework |
| **web-push** | Browser push | Standard VAPID push |
| **ics** | Calendar export | Generates `.ics` files |
| **Pino (nestjs-pino)** | Logging | Fast, structured logs with redaction |

## OCR service: `services/ocr`
| Tech | Purpose | Why this |
|---|---|---|
| **FastAPI** | HTTP API | Fast, typed, auto-generated docs at `/docs` |
| **PaddleOCR** | Text recognition | More accurate than Tesseract on Indian ID cards and printed forms; runs on CPU |
| **OpenCV** | Pre-processing | Deskew, crop, denoise, threshold → better OCR |
| **pdf2image / PyMuPDF** | PDF → images | Handles PDF uploads |
| **Tesseract** (lite mode) | Fallback OCR | Much smaller memory footprint |

## AI / LLM
| Tech | Purpose | Why this |
|---|---|---|
| **Ollama** | Runs local LLMs | One command to pull and serve models; supports JSON output |
| **qwen2.5:3b (q4_K_M)** | Default extraction model | ~2.5 GB RAM, good at structured JSON, multilingual |
| **llama3.2:3b** | Alternative | Similar size |
| **Gemini Flash API** | Opt-in cloud provider | Reads images directly; useful for a hosted demo |

## Dev tooling and quality
| Tech | Purpose |
|---|---|
| **ESLint + Prettier** | Lint / format |
| **Vitest** (web, shared) · **Jest** (Nest default) · **Supertest** | Unit + API tests |
| **pytest** | OCR service tests |
| **Playwright** | End-to-end tests |
| **Husky + lint-staged + commitlint** | Pre-commit checks, Conventional Commits |
| **GitHub Actions** | CI: lint, typecheck, test, build Docker images |
| **Mailpit** (Docker) | Catches emails locally for testing |

## Local infrastructure (Docker Compose)
`postgres:16-alpine` · `redis:7-alpine` · `minio/minio` · `ollama/ollama` · `axllent/mailpit` · `docvault-ocr` (our image)

## Approximate RAM budget (development)
| Service | RAM |
|---|---|
| Postgres + Redis + MinIO + Mailpit | ~0.8 GB |
| Next.js + NestJS dev servers | ~1.2 GB |
| OCR service (PaddleOCR) | ~1.0 GB |
| Ollama qwen2.5:3b | ~2.5 GB |
| **Total** | **~5.5 GB** |
