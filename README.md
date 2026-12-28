<div align="center">

# 🔐 DocVault

### Snap it once. Never miss an expiry again.

**An open-source, self-hosted, privacy-first document expiry tracker, powered by local AI.**

![status](https://img.shields.io/badge/status-in%20development-orange)
![license](https://img.shields.io/badge/license-MIT-blue)
![self-hosted](https://img.shields.io/badge/self--hosted-100%25-green)
![ai](https://img.shields.io/badge/AI-runs%20locally-purple)

</div>

---

## 🤔 The problem
PUC certificates, insurance policies, driving licences, passports… they all **expire**, and we usually remember only *after* paying a fine. Cloud apps want your Aadhaar and passport on their servers. DocVault keeps them **on your machine**.

## ✨ What it does
1. 📸 **Upload** a photo or PDF of any document
2. 🤖 **Local AI reads it**: OCR + a small LLM detect the document type, number and **expiry date**
3. ✅ **Confirm** with one click (low-confidence results always go to review)
4. 🔔 **Get reminded** on Telegram / email / browser at 30, 7 and 1 days before expiry
5. 🔐 **Stored encrypted** (AES-256-GCM envelope encryption) on your own machine

**Supports:** PUC · Driving Licence · Vehicle RC · Vehicle / Health Insurance · Passport · PAN · Aadhaar (auto-masked) · Rent Agreement · Warranty · Subscriptions

> 📽 *Demo video and screenshots coming soon.*

## 🏗 Architecture
```mermaid
flowchart LR
    WEB["Next.js PWA"] --> API["NestJS API"]
    API --> PG[("PostgreSQL")]
    API --> S3[("MinIO (encrypted files)")]
    API --> Q["BullMQ / Redis"]
    Q --> OCR["FastAPI + PaddleOCR"]
    Q --> LLM["Ollama (qwen2.5:3b)"]
    Q --> N["Telegram / Email / Push"]
```

## 🧰 Tech stack
**Frontend:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query
**Backend:** NestJS, Prisma, PostgreSQL, BullMQ, Redis, MinIO
**AI:** PaddleOCR, OpenCV, Ollama (qwen2.5:3b), optional Gemini
**DevOps:** Docker Compose, GitHub Actions, Vitest/Jest, Playwright

## 🚀 Quick start
> Work in progress. See [docs/11-local-setup.md](docs/11-local-setup.md).
```bash
git clone https://github.com/<your-username>/docvault.git && cd docvault
cp .env.example .env
docker compose up -d
npm install && npm run db:migrate && npm run dev
```
Runs on a normal **16 GB RAM laptop, no GPU needed**.

## 📚 Documentation
Full design docs live in [`/docs`](docs/README.md): vision, requirements, architecture, API, AI pipeline, security, roadmap.
AI coding agents: start at [`AGENTS.md`](AGENTS.md).

## 🗺 Roadmap
See [docs/09-roadmap.md](docs/09-roadmap.md) for live progress.

## 🤝 Contributing
Contributions are welcome! Read [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 License
[MIT](LICENSE)
