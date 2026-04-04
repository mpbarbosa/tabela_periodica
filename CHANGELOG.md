# Changelog

All notable changes to **tabela_periodica** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.1/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.1] - 2026-04-04

### Added

- Initial release of the tabela_periodica SPA
- Full periodic table layout: 18-column × 7-period main grid using CSS Grid
- Dedicated f-block rows for lanthanides (57–71) and actinides (89–103)
- Placeholder tiles at period 6 / group 3 and period 7 / group 3 referencing the f-block rows
- Colour-coded element tiles by category (11 categories, each with a distinct colour)
- Hover scale-up animation on element tiles
- `ElementModal` popup showing: atomic number, symbol, name, category, period, group, atomic mass, phase at STP, electronegativity, electron configuration, and summary text
- Modal dismiss via Esc key, backdrop click, or Close button
- `FilterBar` component with:
  - Free-text search by element name, symbol, or atomic number
  - Category pill-filters (toggle active category)
  - Phase toggle buttons (Solid / Liquid / Gas / Unknown)
  - "Clear" button to reset all active filters
- Dimming of non-matching tiles when any filter is active
- Static dataset of all 118 elements with accurate IUPAC data
- Zustand store for selected element and filter state
- Vite 5 build system with TypeScript strict mode
- Tailwind CSS 3 utility styling with PostCSS and Autoprefixer
- `ai-workflow` configuration (`.workflow-config.yaml`) for AI-powered workflow automation

### Tech Stack

- React 18, TypeScript 5, Vite 5, Tailwind CSS 3, Zustand 4
