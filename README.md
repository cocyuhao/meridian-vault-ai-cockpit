# Meridian Vault AI Cockpit

Local AI cockpit for an Obsidian-style vault with agent instructions, folder analysis, and usage panels.

## Interview Highlights

- Next.js 16 / React 19 / TypeScript local workflow tool
- Vault binding, local folder analysis, agent instruction discovery
- Shows AI productivity tooling and desktop-local product design

## Local Run

```powershell
npm install
npm run dev
```

## Verification

```powershell
npm run build
```

---

## Original Project Notes

# Meridian

Meridian is a local AI cockpit for an Obsidian vault. It connects your vault, local agent instructions, folder structure, and usage data into a single Next.js interface.

## What It Does

- Bind an existing vault or create a new working folder.
- Read `CLAUDE.md` or `AGENTS.md` from the bound vault.
- Browse vault folders and run lightweight folder analysis.
- Show Claude Code or OpenClaw usage data when local session files are available.
- Add custom navigation panels for local workflows.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 after the dev server starts.

## Current Platform Status

- Core UI and local file reading work cross-platform.
- Some local integrations are still macOS-oriented, especially native folder picking and terminal launching.
- On Windows or Linux, prefer manual path entry or folder creation until those platform adapters are completed.

## Local Requirements

- A local vault folder.
- Optional: Claude Code CLI for Claude mode.
- Optional: OpenClaw CLI plus local session files for OpenClaw mode and usage analytics.

## Notes

- `vault-pilot.config.json` is now a safe example config and should be updated by the app at runtime after binding a vault.
- This repository is still best treated as a local workflow tool and product reference, not a polished turnkey app.

