# NYC Transit Ridership Prediction Dashboard

An interactive dashboard for visualizing predicted transit ridership across New York City
stations. Pick a date and time, and the app overlays the predicted ridership for each station
on a live map and in a results panel with station cards and trend sparklines.

Predictions are served by a separate FastAPI backend (Prophet time-series model); the frontend
ships with a mock data layer so it runs fully standalone.

## Features

- Interactive **Leaflet / OpenStreetMap** base layer with colour-coded station markers
- **Date + time-of-day** controls that drive prediction lookups
- Per-station **prediction cards** with confidence badges and **trend sparklines** (Recharts)
- Map legend and colour scale mapping ridership intensity to marker colour
- Loading, error, and empty states throughout
- Mock-first architecture: toggle `VITE_USE_MOCK` to switch between local mock data and the live API

## Tech Stack

| Concern | Library |
| --- | --- |
| Framework | React 19 + TypeScript |
| Bundler | Vite |
| Map rendering | Leaflet + react-leaflet |
| Global state | Zustand |
| Server state / caching | TanStack React Query |
| HTTP client | Axios |
| Charts | Recharts |
| Date handling | date-fns |
| Styling | Tailwind CSS |

## Architecture

```
User input (date/time)
        │
        ▼
  Zustand store ──▶ React Query hooks ──▶ API client (Axios) ──▶ FastAPI backend
        │                                        │
        ▼                                        ▼
  Map + controls                          mock data layer (VITE_USE_MOCK=true)
        │
        ▼
  Station markers + prediction panel
```

Source is organized by responsibility:

```
src/
├── api/          # HTTP client + endpoint wrappers
├── components/   # map/, controls/, predictions/, shared/
├── data/         # mock stations & predictions
├── hooks/        # useStations, useStationHistory, usePredictions
├── store/        # Zustand app store
├── types/        # shared TypeScript interfaces
└── utils/        # coordinate + formatting helpers
```

## Getting Started

```bash
npm install
npm run dev          # start dev server (runs with mock data by default)
```

Open the printed local URL in your browser.

### Connecting to the backend

Copy the example env file and point it at a running FastAPI backend:

```bash
cp .env.example .env
# then set:
# VITE_USE_MOCK=false
# VITE_API_BASE_URL=http://localhost:8000
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
