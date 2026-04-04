# Architecture Overview: tabela_periodica

## System Overview

tabela_periodica is a React + TypeScript Single Page Application (SPA) that renders the complete periodic table of chemical elements with interactive exploration features. It uses a component-driven architecture with a centralised Zustand store for UI state.

## Main Components

- **`App`** — Root component; composes layout, passes modal visibility from the store
- **`PeriodicTable`** — CSS Grid layout (18 columns × 10 rows) rendering all 118 element tiles plus f-block placeholder tiles
- **`ElementTile`** — Individual element card; colour-coded by category, triggers selection on click
- **`ElementModal`** — Popup overlay showing full element properties (closes on Esc or backdrop click)
- **`FilterBar`** — Search input, category pill-filters, and phase toggle; writes directly to the Zustand store

## Data Layer

- **`src/data/elements.ts`** — Static dataset of all 118 elements (number, symbol, name, mass, category, grid position, period, group, electronegativity, electron configuration, phase, summary)
- **`src/types/element.ts`** — TypeScript interfaces (`Element`, `ElementCategory`, `Phase`), category colour map, and `formatMass` helper
- **`src/store/useElementStore.ts`** — Zustand store managing selected element and active filters (category, phase, search term)

## Data Flow

```
User interaction
     │
     ▼
ElementTile / FilterBar
     │  (calls store actions)
     ▼
useElementStore  ◄──── single source of truth
     │  (reactive reads)
     ▼
PeriodicTable  ──► ElementTile (dimmed/highlighted)
App            ──► ElementModal (shown/hidden)
FilterBar      ──► reflects active filter state
```

## Build System

| Tool | Role |
|---|---|
| Vite 5 | Dev server & production bundler |
| TypeScript 5 | Static typing & compilation |
| Tailwind CSS 3 | Utility-first styling |
| PostCSS + Autoprefixer | CSS processing |

## Key Dependencies

- **react / react-dom** `^18` — UI framework
- **zustand** `^4` — lightweight global state
- **@vitejs/plugin-react** — Vite React plugin (Babel fast refresh)

## Design Principles

- **Static data** — no network requests; all 118 elements are bundled as a TypeScript constant
- **Single responsibility** — each component handles one concern; state lives exclusively in the Zustand store
- **CSS Grid layout** — elements are placed by `xpos`/`ypos` grid coordinates rather than manual positioning
- **Accessibility** — keyboard support (Esc closes modal), `title` attributes on tiles, semantic HTML
