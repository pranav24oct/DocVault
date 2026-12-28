# Contributing to DocVault

Thanks for your interest! 🎉

## Getting started
1. Read [`AGENTS.md`](AGENTS.md) and [`docs/01-vision.md`](docs/01-vision.md) to understand the goals.
2. Set up locally using [`docs/11-local-setup.md`](docs/11-local-setup.md).
3. Pick an issue labelled **`good first issue`**, or an unchecked item in [`docs/09-roadmap.md`](docs/09-roadmap.md). Comment on it so nobody else works on the same thing.

## Workflow
1. Fork → create a branch: `feat/<short-name>` or `fix/<short-name>`
2. Follow [`docs/10-conventions.md`](docs/10-conventions.md)
3. Use [Conventional Commits](https://www.conventionalcommits.org/): `feat(api): add calendar export (FR-53)`
4. Add or update tests, and update docs if behaviour changes
5. Make sure `npm run lint`, `npm run typecheck` and `npm test` pass
6. Open a PR describing **what** and **why**, with screenshots for UI changes

## Ground rules
- 🔐 **Never commit real personal documents, secrets or `.env` files.** Use synthetic samples only.
- 🕵️ No telemetry, analytics or external calls enabled by default.
- 💻 Changes must still run on a 16 GB RAM laptop without a GPU.
- Be kind and respectful.
