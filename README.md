# Fleet Tracking Dashboard

A real-time fleet tracking dashboard built for the LogiNext UI Programming Challenge case study — vehicle list, live status filters, fleet statistics, a detail modal, and WebSocket-driven live updates, all wired to a real backend.

## Screenshots

| Desktop | Mobile | Mobile — filter drawer |
|---|---|---|
| ![Desktop view](docs/screenshots/desktop.jpg) | ![Mobile view](docs/screenshots/mobile.jpg) | ![Mobile sidebar drawer](docs/screenshots/mobile-sidebar.jpg) |

| Desktop — vehicle detail modal | Mobile — vehicle detail modal |
|---|---|
| ![Desktop modal](docs/screenshots/desktop-modal.jpg) | ![Mobile modal](docs/screenshots/mobile-modal.jpg) |

## Tech stack

Vite + React 19 + TypeScript + Tailwind CSS 4, TanStack Query for server state, a small Context/`useReducer` layer for client-only UI state, native `WebSocket` for live push updates.

## How to run

```bash
npm install
npm run dev       # start the Vite dev server
```

Other scripts:

```bash
npm run build      # tsc -b type-check, then production build
npm run lint        # ESLint (flat config)
npm run preview     # preview the production build
```

No environment variables needed — the backend base URL and WebSocket URL are already public, read-only endpoints (`case-study-26cf.onrender.com`), hardcoded in `lib/apiClient.ts` and `hooks/service/useWebSocket.ts`.

## Folder structure — what, and why

```
src/
  api/                One folder per REST resource, mirroring the URL path almost 1:1.
    vehicles/           getVehicles({status?, limit?}) — GET /api/vehicles
    vehicles/by-id/      getVehicleById(id) — GET /api/vehicles/{id}
    statistics/          getStatistics() — GET /api/statistics
    normalize/           Wire → domain translation, one file per resource (vehicle.ts, statistics.ts)
  types/
    api/                Wire types — describe exactly what the backend sends (snake_case, "speed" not
                        "currentSpeed", etc). Only imported inside api/.
    vehicle.ts, statistics.ts   Domain types — what components actually consume (camelCase, renamed
                        fields). Deliberately different shape from the wire types.
  hooks/service/       One TanStack Query hook per resource (useVehicles, useStatistics), plus
                        useWebSocket for the live-push connection. Components only ever import from
                        here, never from api/ directly.
  context/             LayoutContext (sidebar open/closed) and FleetContext (status filter, selected
                        vehicle id) — client-only UI state, kept separate from server state.
  components/ui/       Generic, reusable primitives (Button, Badge, Card, Modal, ProgressBar).
  components/fleet/    Feature components built from the ui/ primitives (Header, Sidebar, VehicleTable,
                        VehicleDetailModal, StatsGrid, StatusFilterPanel, LiveIndicator).
  lib/                 Small stateless helpers (apiClient, formatDateTime, computeStatistics,
                        queryClient, utils, statusColors, levels).
```

### Why a wire/domain split (`types/api/*` vs `types/*`, and `api/normalize/*`)

The backend can rename a field or change casing at any time — it already uses inconsistent naming (`speed` instead of `currentSpeed`, `estimatedArrival` instead of `eta`, snake_case `status` values). Rather than let every component read those raw field names, `api/normalize/*.ts` translates the wire shape into a stable internal shape once, at the boundary. If the backend changes tomorrow, only the wire type + the normalizer change — no component is touched. It also lets unknown/new status values degrade gracefully (`STATUS_FROM_API[raw.status] ?? "default"`) instead of crashing the UI.

### Why `api/normalize/` instead of a `lib/normalize*.ts` file

Started as `lib/normalizeVehicle.ts` / `lib/normalizeStatistics.ts`, but normalization is conceptually part of the API layer's job (translate wire response → domain object), not a generic utility — so it now lives under `api/normalize/`, next to the request functions that use it. `vehicle.ts` here is shared by three call sites (REST list, REST by-id, and `useWebSocket`) — the socket payload runs through the exact same normalizer as REST, so there's no separate ad-hoc shape handling for live data.

### Why server state and client state are split (TanStack Query vs Context)

- **Server-derived data** (the vehicle list, fleet statistics) lives in **TanStack Query**'s cache, not in Context. TanStack Query already gives caching, loading/error state, and — most importantly — a single subscribable source of truth: whether a vehicle array update came from a REST fetch or a WebSocket push, it's written to the same cache key (`queryClient.setQueryData(...)`), and every component reading that key re-renders automatically. Copying that data into a second store (Context) would mean keeping two things in sync by hand — the exact class of bug this pattern avoids.
- **Client-only UI state** (which status filter is selected, which vehicle id is open in the modal, whether the mobile sidebar is open) lives in **Context** (`LayoutContext`, `FleetContext`) because it has no server counterpart — there's nothing to cache or refetch, it's just local UI state that several components need to share.
- `FleetContext` stores `selectedVehicleId`, not the selected `Vehicle` object — the actual vehicle is looked up from the TanStack Query cache by id wherever it's needed. Context never holds a copy of API response data.

### Why the modal is lazy-loaded

`VehicleDetailModal` (and everything it pulls in — `Modal`, `DetailField`, `ProgressBar`, nine `lucide-react` icons) isn't needed until a user clicks a row, so it's split into its own chunk with `React.lazy` + `Suspense` and only mounted once a vehicle is selected. Every other component in the tree renders on first paint and has nothing to gain from splitting.

### Why WebSocket updates go through the query cache, not a parallel store

`hooks/service/useWebSocket.ts` connects once, normalizes each push through the same `normalizeVehicle` as REST, then writes into every currently-cached `["vehicles", params]` query (re-filtered per that query's own `status`/`limit`, mirroring what the server would've returned for those params) and recomputes `["statistics"]` from the fresh snapshot. The table, stats grid, filter counts, and the open modal all read from that one cache — none of them know or care whether the data arrived via `fetch` or the socket.
