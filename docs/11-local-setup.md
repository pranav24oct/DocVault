# 11 · Local Setup

> ⚠️ **Status: planned.** This guide describes the target setup. Commands will work once Phase 0–1 of the roadmap are complete. Update this file whenever the setup changes.

## Prerequisites
| Tool | Version | Check |
|---|---|---|
| Git | any recent | `git --version` |
| Node.js | **24 LTS** (or 22 LTS) | `node -v` |
| Docker Desktop | 4.x | `docker --version` |
| RAM | 16 GB recommended (8 GB with Lite mode) | |

> Windows users: limit Docker/WSL memory by creating `%USERPROFILE%\.wslconfig`:
> ```ini
> [wsl2]
> memory=6GB
> processors=4
> ```
> Then run `wsl --shutdown` and restart Docker Desktop.

## 1. Clone and install
```bash
git clone https://github.com/<your-username>/docvault.git
cd docvault
npm install
```

## 2. Configure environment
```bash
cp .env.example .env
# generate secrets:
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"   # → VAULT_MASTER_KEY
node -e "console.log(require('crypto').randomBytes(48).toString('base64'))"   # → JWT_SECRET
```
> 🔑 **Back up `VAULT_MASTER_KEY`.** If you lose it, your stored documents cannot be decrypted.

## 3. Start infrastructure
```bash
docker compose up -d                       # postgres, redis, minio, mailpit, ollama, ocr
docker compose exec ollama ollama pull qwen2.5:3b   # one-time model download (~2 GB)
```

## 4. Database
```bash
npm run db:migrate      # apply Prisma migrations
npm run db:seed         # optional: demo user demo@docvault.local / demo1234
```

## 5. Run the apps
```bash
npm run dev             # starts api (:4000) and web (:3000)
```

| URL | What |
|---|---|
| http://localhost:3000 | DocVault web app |
| http://localhost:4000/api/docs | API docs (Swagger) |
| http://localhost:8000/docs | OCR service docs |
| http://localhost:9001 | MinIO console |
| http://localhost:8025 | Mailpit (test emails) |

## Lite mode (low RAM)
Set `AI_PROVIDER=rules` and `OCR_ENGINE=tesseract` in `.env`, then use `docker compose -f docker-compose.yml -f docker-compose.lite.yml up -d` (Ollama not started).

## Troubleshooting
| Problem | Fix |
|---|---|
| Port already in use | Change the port in `.env` / compose, or stop the other app |
| Extraction very slow | Close other heavy apps; check `docker stats`; use Lite mode |
| `prisma` can't connect | Make sure `docker compose ps` shows postgres as healthy |
