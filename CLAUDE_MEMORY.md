# CLAUDE_MEMORY.md

Indexed reference for quick navigation and architectural understanding of bday-app. Updated when functionality or structure changes.

---

## Quick Find Index

| Looking for | Location | Key imports/exports |
|---|---|---|
| Session ID management | `src/context/SessionContext.jsx` | `useSession()`, `SessionGuard` |
| Discovery state (visited sections) | `src/context/DiscoveryContext.jsx` | `useDiscovery()`, `useRequireDiscovery()` |
| Session API calls | `src/service/sessionService.js` | `getSession()`, `updateSession()` |
| Gifts page (multi-step) | `src/pages/GiftsPage.jsx` | All gift cards + state logic |
| Gifts API & database | `api/routes/gifts.js` | POST/GET/PUT endpoints |
| Database connection | `api/database.js` | MySQL pool config |
| Session persistence | `api/routes/session.js` | GET/PUT session endpoints |
| Shared UI components | `src/components/` | `SideNavBar`, `Footer`, `MiniCalendar`, `GiftBoxIntro` |
| Tailwind config & design tokens | `view/tailwind.config.js` | Custom colors, fonts, border-radius |
| API base fetcher | `src/service/api.js` | `apiFetch()` |
| Locale strings (Spanish) | `src/locales/es.json` | All user-facing text |

---

## File Navigation Map

### Frontend — Contexts (State Management)

**`src/context/SessionContext.jsx`**
- Enforces `?id=<uuid>` query param on all routes via `SessionGuard` wrapper
- Exports: `useSession()` → `{ sessionId, buildPath }`
- Dependencies: `react-router-dom`
- Related: Used at App.jsx root level; all pages access via `useSession()`
- Pattern: Always use `buildPath(path)` to preserve session ID in internal links

**`src/context/DiscoveryContext.jsx`**
- Tracks `unwrapped` (intro seen) and `discovered` (sections visited)
- Exports: `useDiscovery()` → `{ discovered, discover, isDiscovered, discoveredCount, allDiscovered, unwrapped, handleUnwrap }`, `useRequireDiscovery()` hook
- Dependencies: `SessionContext`, `sessionService.js` (getSession, updateSession)
- Related: Wraps all routes in App.jsx; every page calls `useRequireDiscovery()` if gated
- Pattern: Persist to DB on state change, redirect if section not discovered

### Frontend — Services (API & Data)

**`src/service/api.js`**
- Base fetcher wrapper around `fetch()`
- Exports: `apiFetch(path, { body, ...options })`
- Behavior: Auto-JSONifies body, throws on !ok response
- Dependencies: None (pure utility)
- Related: Called by all other service files

**`src/service/sessionService.js`**
- Calls `/api/session` endpoints
- Exports: `getSession(sessionId)`, `updateSession(sessionId, payload)`
- Dependencies: `api.js`, `SessionContext`
- Related: Used by `DiscoveryContext` to sync state to DB

**`src/service/giftsService.js`**
- Calls `/api/gifts` endpoints
- Exports: `getGifts(sessionId)`, `updateGifts(sessionId, giftData)`
- Dependencies: `api.js`
- Related: Used by `GiftsPage.jsx`

**`src/service/pijamadaService.js`**
- Calls `/api/pijamada` endpoints
- Similar pattern to giftsService
- Related: Used by `PijamadaPage.jsx`

### Frontend — Pages

**`src/pages/GiftsPage.jsx`**
- Multi-step gift selection (Cine, Cena, Peluche, etc.) with flipping card animations
- Internal sub-components: `GiftWrap`, `CineCard`, `CenaCard`, `PelucheCard`, etc.
- Dependencies: `DiscoveryContext`, `SessionContext`, `MiniCalendar`, `giftsService`
- State management: useState for each gift's sub-state (movie, showtime, date, etc.)
- Pattern: Card flipping for progressive disclosure; calendar picker for dates; time formatting utility
- Related: Persists via `updateGifts()` on confirm; redirects if discovery not satisfied

**`src/pages/HomePage.jsx`**
- Landing/navigation hub
- Dependencies: `DiscoveryContext`, `SessionContext`, `SideNavBar`, `Footer`

**`src/pages/CakePage.jsx`, `VinylPage.jsx`, `LetterPage.jsx`, `PijamadaPage.jsx`, `PortfolioPage.jsx`**
- Similar structure: each uses `useRequireDiscovery()`, wraps in layout, persists state via service
- All import `SideNavBar` and `Footer`

### Frontend — Components (Shared UI)

**`src/components/SideNavBar.jsx`**
- Navigation sidebar
- Dependencies: `react-router-dom`, `SessionContext` (for buildPath)
- Related: Appears on most pages

**`src/components/Footer.jsx`**
- Footer section
- Dependencies: None
- Related: Appears on most pages

**`src/components/MiniCalendar.jsx`**
- Date picker calendar
- Exports: `MiniCalendar` component, `formatDate()` utility
- Related: Used by GiftsPage (Cine date), other pages for date selection

**`src/components/GiftBoxIntro.jsx`**
- Intro animation (unwrap gift box)
- Dependencies: `DiscoveryContext` (calls `handleUnwrap()`)
- Related: Conditionally rendered in App.jsx's `AppShell`

### Frontend — Configuration

**`view/vite.config.js`**
- Vite dev server config with `/api` proxy to `http://localhost:3001`

**`view/tailwind.config.js`**
- Extends default with custom Material Design 3 color palette (golden/warm)
- Custom fonts: headline (Epilogue), body (Newsreader), label (Space Grotesk), script (La Belle Aurore), handwritten (Homemade Apple)
- Border radius globally `0px` (sharp), except `full: 9999px`
- Used by all components via Tailwind classes

**`src/locales/es.json`**
- All user-facing text in Spanish
- Organized by page/component (giftsPage, cakePage, etc.)
- Related: Imported by pages to reduce hardcoded strings

---

### Backend — Database

**`api/database.js`**
- MySQL connection pool (mysql2/promise)
- Config via env vars: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`
- Exports: pool object (default export)
- Related: Imported by all route files

**Schema (inferred from routes):**
- `app_state` table: `session_id` (PK), `unwrapped` (boolean), `discovered` (JSON string)
- Other tables likely exist for gifts, pijamada (not yet explored)

### Backend — Routes

**`api/routes/session.js`**
- `GET /api/session/:sessionId` — Upsert + return current session state
  - Response: `{ unwrapped: boolean, discovered: object }`
- `PUT /api/session/:sessionId` — Update unwrapped and/or discovered
  - Request body: `{ unwrapped?: boolean, discovered?: object }`
  - Response: `{ ok: true }`
- Dependencies: `database.js`
- Related: Called by `sessionService.js`

**`api/routes/gifts.js`**
- Endpoints for gift selection data (presumed: GET, POST, PUT per session)
- Dependencies: `database.js`
- Related: Called by `giftsService.js`

**`api/routes/pijamada.js`**
- Endpoints for pijamada section (presumed: similar structure)
- Dependencies: `database.js`
- Related: Called by `pijamadaService.js`

### Backend — Server

**`api/server.js`**
- Express app setup
- Routes: `/api/session`, `/api/gifts`, `/api/pijamada`, `/api/health`
- CORS enabled
- Port: `process.env.PORT || 3001`
- Dependencies: `cors`, `express`, all route files

---

## Key Flows & Dependencies

### Flow 1: User Session Initialization
1. App loads → `SessionGuard` checks for `?id=<uuid>` in query params
2. If missing/invalid, generates new UUID and redirects with it
3. `DiscoveryContext` fetches session from `GET /api/session/:id` (upsert if new)
4. State (`unwrapped`, `discovered`) loaded into context
5. Pages render, `useRequireDiscovery()` gates access based on `discovered` state

### Flow 2: Gift Selection & Persistence
1. User navigates to `/gifts?id=<uuid>`
2. `GiftsPage` initializes with sub-components (CineCard, CenaCard, etc.)
3. User selects dates, times, options → local `useState` updates
4. On confirm, `updateGifts(sessionId, giftData)` persists to backend
5. Backend stores in database; frontend shows success/error

### Flow 3: Section Discovery
1. User visits a page (e.g., `/vinyl?id=<uuid>`)
2. `useRequireDiscovery()` checks if `discovered.vinyl === true`
3. If false, redirects to `/` (homepage)
4. When user "unwraps" or completes a section, `discover('vinyl')` updates state
5. `updateSession(sessionId, { discovered: { ...discovered, vinyl: true } })` persists to DB
6. Next visit to `/vinyl` is allowed

### Component Dependency Graph (Frontend)
```
App.jsx
├── SessionGuard (SessionContext)
│   └── DiscoveryProvider (DiscoveryContext)
│       └── AppShell
│           ├── GiftBoxIntro (conditionally)
│           └── Routes (via Outlet)
│               ├── HomePage (SideNavBar, Footer)
│               ├── GiftsPage (MiniCalendar, SideNavBar, Footer)
│               ├── CakePage (SideNavBar, Footer)
│               ├── ... (all pages follow similar pattern)
│               └── PijamadaPage (SideNavBar, Footer)
```

### Service Call Graph
- Pages call `*Service.js` (giftsService, sessionService, etc.)
- Services call `apiFetch()` → backend `/api/*` routes
- Routes query `database.js` (pool) → MySQL

---

## Recent Changes

### Commit: `8528d60` — Refactor: GiftRevealPage removed, movie/showtime into GiftsPage
- **Changed**: `GiftsPage.jsx` — integrated CineCard sub-logic (movie picker, showtime picker) directly
- **Impact**: CineCard now handles its own state flow (cartelera → movieInfo → calendar → front)
- **Files touched**: `src/pages/GiftsPage.jsx`
- **Related components affected**: None (was internal refactor)

### Commit: `1d16436` — Refactor: SessionGuard & query strings
- **Changed**: Session ID now passed via `?id=<uuid>` instead of URL params
- **Impact**: All links must use `buildPath(path)` to preserve session; Redux/context pattern tightened
- **Files touched**: `src/context/SessionContext.jsx`, `src/App.jsx`
- **Pattern introduced**: `buildPath()` pattern for route construction
- **All pages affected**: Updated to use `buildPath()` when navigating

### Commit: `f841d04` — Feat: API server & session routes initialized
- **Changed**: Backend created with Express + MySQL
- **Files added**: `api/server.js`, `api/database.js`, `api/routes/session.js`
- **Pattern established**: upsert pattern in session routes (INSERT...ON DUPLICATE KEY UPDATE)
- **Frontend changes**: sessionService.js created to call backend

### Commit: `befbad2` — Feat: moved app to view/ folder
- **Restructured**: Frontend is now `bday-app/view/` (separate from API)
- **Dependencies**: Vite proxy config updated to route `/api` → `localhost:3001`

---

## Conventions & Patterns

### React/Frontend Patterns
- **Hooks-only** components (no class components)
- **Context for global state** (Session, Discovery)
- **Local useState** for page-level forms and card state
- **useEffect with cleanup** for async calls (see DiscoveryContext)
- **useCallback for memoization** in context to prevent re-renders

### Naming Conventions
- Service files: `*Service.js` (e.g., `giftsService.js`)
- Context files: `*Context.jsx`
- Pages: one per route, named after route (GiftsPage.jsx → /gifts)
- Sub-components inside pages: internal to file, not exported
- Utilities: exported as named exports (e.g., `formatDate()` from MiniCalendar)

### API Patterns
- All requests go through `apiFetch()` (no direct fetch calls)
- Services wrap API calls and return parsed data
- Session ID always passed as query param, never in body
- Upsert pattern used in session routes (simplifies new user onboarding)
- JSON stored in MySQL as string (parsed/stringified on read/write)

### Git Commit Pattern
- Feat: new features
- Refactor: internal restructuring without behavior change
- Fix: bug fixes
- Commits reference files and high-level impact

---

## Next Steps for Future Work

- [ ] Explore `/api/gifts` and `/api/pijamada` route implementations
- [ ] Document database schema (gifts, pijamada tables)
- [ ] Map out remaining page components (Cake, Vinyl, Letter, Portfolio, Pijamada)
- [ ] Identify if any additional services or utils are needed