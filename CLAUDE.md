# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A birthday gift web app (`bday-app`) with two sub-projects:
- `bday-app/view/` — React + Vite + Tailwind frontend
- `bday-app/api/` — Express + MySQL backend

## Commands

### Frontend (`bday-app/view/`)
```bash
npm run dev       # Start dev server on :5173 (proxies /api → localhost:3001)
npm run build     # Production build
npm run lint      # ESLint
npm run preview   # Preview production build
```

### Backend (`bday-app/api/`)
```bash
npm run dev       # Start API with --watch on :3001
npm start         # Start without hot reload
```

### Running the full app
Start both concurrently: API first on :3001, then frontend on :5173. The Vite dev server proxies all `/api` requests to the API.

## Architecture

### Session Management
Every page is wrapped in `SessionGuard` (via `SessionContext`), which enforces a `?id=<uuid>` query parameter on all routes. If missing or invalid, it redirects with a generated UUID. The session ID is used as the primary key for all backend state.

`useSession()` exposes `sessionId` and `buildPath(path)` — always use `buildPath` when constructing internal navigation links to preserve the session ID.

### Discovery System
`DiscoveryContext` tracks which sections (`gifts`, `letter`, `vinyl`, `cake`, `pijamada`) the user has visited, plus an `unwrapped` flag for the intro animation. State is persisted to MySQL via `PUT /api/session/:id`. Pages that require prior discovery use `useRequireDiscovery()`, which redirects to `/` if the page's section hasn't been discovered yet.

### API Routes
- `GET/PUT /api/session/:sessionId` — upserts session row in `app_state` table; stores `unwrapped` (boolean) and `discovered` (JSON blob)
- `/api/gifts` — gift selection data
- `/api/pijamada` — pijamada section data

### Database
MySQL pool in `bday-app/api/database.js`. Configuration via env vars: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`. See `bday-app/api/.env.example`.

### Frontend Structure
- `src/pages/` — one file per route; pages are mostly self-contained with internal sub-components
- `src/components/` — shared components (`SideNavBar`, `Footer`, `MiniCalendar`, `GiftBoxIntro`)
- `src/context/` — `SessionContext` and `DiscoveryContext`
- `src/service/` — thin API wrappers (`api.js` base fetcher, per-domain services)
- `src/locales/es.json` — all user-facing strings in Spanish

### Design System
Tailwind with a custom Material Design 3-style color palette (golden/warm tones). Custom font families: `font-headline` (Epilogue), `font-body` (Newsreader), `font-label` (Space Grotesk), `font-script` (La Belle Aurore), `font-handwritten` (Homemade Apple). Border radius is globally set to `0px` (sharp corners everywhere except `full`).

## Memory Context System

The `CLAUDE_MEMORY.md` file maintains an indexed map of the project's architecture to optimize token usage and faster code navigation. It should be updated when changes affect functionality, structure, or dependencies—but NOT for cosmetic changes (styling, parameter adjustments that don't affect behavior).

### What to Update in CLAUDE_MEMORY.md

**Update when:**
- A new component or service is created, or an existing one is refactored
- Dependencies between modules change (imports, context usage, API calls)
- A function's signature or behavior changes significantly
- New patterns or conventions are introduced
- Database schema or API endpoints change

**Don't update for:**
- CSS/styling changes
- Text content updates (even if it affects UX)
- Minor parameter tweaks that don't change the component's role
- Typo fixes or code formatting

### Structure of CLAUDE_MEMORY.md

The file has three sections:

1. **Quick Find Index** — Maps "what to find" → "where to look"
2. **File Navigation Map** — Organized by feature + architecture layer (Components, Services, Routes, Contexts)
3. **Key Flows & Dependencies** — Documents how major data flows work and component relationships
4. **Recent Changes** — Lists architectural or functional updates from the last few changes

When adding entries, always include:
- **File path** relative to repo root
- **What it does** (1-2 sentences)
- **Key dependencies** (imports, context, API endpoints)
- **Related files** (components that use it, services it calls)
