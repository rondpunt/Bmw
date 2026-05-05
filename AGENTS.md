# Noah AI — Emotional Coaching Chatbot

A Dutch-language (Belgian Dutch) AI emotional coaching chatbot prototype built with React + Vite + Tailwind CSS.

## Cursor Cloud specific instructions

### Project overview

This is a **client-side UI prototype** — no backend, no database, no real AI integration. Chat responses are mocked from a static array. All state is stored in `localStorage`.

### Key commands

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (serves at `http://localhost:5173`) |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Preview build | `npm run preview` |

### Important notes

- The `main` branch is empty (only `.gitkeep`). All application code lives on feature branches (most complete: `cursor/noah-ai-app-b860`).
- Node.js 22+ is required. The environment does not come with Node pre-installed; the update script installs it from the official binary tarball if missing.
- There are **no automated tests** configured in this project.
- ESLint is configured but the codebase has pre-existing lint warnings/errors (unused vars, React Hooks issues) — these are known and not blockers.
- No environment variables or secrets are required.
- The dev server binds to port `5173` by default. Use `--host 0.0.0.0` to expose on all interfaces.
