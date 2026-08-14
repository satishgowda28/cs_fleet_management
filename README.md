# Fleet Tracking Dashboard

A real-time fleet tracking dashboard built for the LogiNext UI Programming Challenge case study: vehicle list, live status filters, fleet statistics, a detail modal, and WebSocket-driven live updates, all wired to a real backend.

## Screenshots

| Desktop | Mobile | Mobile filter drawer |
|---|---|---|
| ![Desktop view](docs/screenshots/desktop.jpg) | ![Mobile view](docs/screenshots/mobile.jpg) | ![Mobile sidebar drawer](docs/screenshots/mobile-sidebar.jpg) |

| Desktop modal | Mobile modal |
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

No environment variables needed. The backend base URL and WebSocket URL are public, read-only endpoints (`case-study-26cf.onrender.com`), hardcoded in `lib/apiClient.ts` and `hooks/service/useWebSocket.ts`.

## Folder structure

```
src/
  api/                One folder per REST resource, mirroring the URL path almost 1:1.
    vehicles/           getVehicles({status?, limit?}): GET /api/vehicles
    vehicles/by-id/      getVehicleById(id): GET /api/vehicles/{id}
    statistics/          getStatistics(): GET /api/statistics
    normalize/           Wire → domain translation, one file per resource (vehicle.ts, statistics.ts)
  types/
    api/                Wire types describe exactly what the backend sends (snake_case, "speed" not
                        "currentSpeed", etc). Only imported inside api/.
    vehicle.ts, statistics.ts   Domain types, what components actually consume (camelCase, renamed
                        fields). Deliberately different shape from the wire types.
  hooks/service/       One TanStack Query hook per resource (useVehicles, useStatistics), plus
                        useWebSocket for the live-push connection. Components only ever import from
                        here, never from api/ directly.
  context/             LayoutContext (sidebar open/closed) and FleetContext (status filter, selected
                        vehicle id) client-only UI state, kept separate from server state.
  components/ui/       Generic, reusable primitives (Button, Badge, Card, Modal, ProgressBar).
  components/fleet/    Feature components built from the ui/ primitives (Header, Sidebar, VehicleTable,
                        VehicleDetailModal, StatsGrid, StatusFilterPanel, LiveIndicator).
  lib/                 Small stateless helpers (apiClient, formatDateTime, computeStatistics,
                        queryClient, utils, statusColors, levels).
```

### Why a wire/domain split (`types/api/*` vs `types/*`, and `api/normalize/*`)

The backend's field names and casing are its own contract, free to change. `api/normalize/*.ts` translates that wire shape into a stable internal shape once, at the boundary, so a backend change only touches the wire type + normalizer, not every component. Unknown status values also fall back to `"default"` instead of crashing the UI.

### Why `api/normalize/` instead of `lib/normalize*.ts`

Normalization is API-layer work (wire response to domain object), so it lives next to the request functions that use it. `vehicle.ts` is shared by three call sites (REST list, REST by-id, `useWebSocket`), so the socket payload goes through the same normalizer as REST.

### Why server state and client state are split (TanStack Query vs Context)

Server data (vehicles, statistics) lives in TanStack Query's cache: REST and WebSocket both write to the same cache key, so every component re-renders from one source regardless of which one updated it. Client-only UI state (filter, selected vehicle id, sidebar open) lives in Context instead, since it has no server counterpart. `FleetContext` only stores `selectedVehicleId`; the `Vehicle` itself is looked up from the query cache, never duplicated into Context.

### Why the modal is lazy-loaded

`VehicleDetailModal` and its icons aren't needed until a row click, so it's split into its own chunk via `React.lazy` + `Suspense`, mounted only once a vehicle is selected.

### Why WebSocket updates go through the query cache

`useWebSocket.ts` normalizes each push the same way as REST, then writes it into every cached `["vehicles", params]` query (re-filtered per that query's own params) and recomputes `["statistics"]`. Table, stats, filters, and the open modal all read from that one cache, so none of them care whether data came from `fetch` or the socket.
