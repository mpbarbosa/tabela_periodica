# Functional Requirements: tabela_periodica

**Project:** tabela_periodica
**Version:** 1.0.0
**Date:** April 2026
**Status:** Active

---

## Table of Contents

1. [Overview](#1-overview)
2. [User Stories](#2-user-stories)
3. [Functional Requirements](#3-functional-requirements)
   - [3.1 Periodic Table Display](#31-periodic-table-display)
   - [3.2 Element Detail Popup](#32-element-detail-popup)
   - [3.3 Filtering & Search](#33-filtering--search)
4. [Non-Functional Requirements](#4-non-functional-requirements)
5. [Data Requirements](#5-data-requirements)
6. [Future Considerations](#6-future-considerations)

---

## 1. Overview

tabela_periodica is an interactive periodic table SPA intended for students, educators, and chemistry enthusiasts. Users can visually explore all 118 known chemical elements, filter them by category or physical state, and open a detail popup for any element.

---

## 2. User Stories

| ID | As a… | I want to… | So that… |
|---|---|---|---|
| US-01 | student | see all 118 elements in a standard periodic table layout | I can study their positions and relationships |
| US-02 | user | click an element to see its properties | I can learn about atomic mass, electron configuration, phase, etc. |
| US-03 | user | filter elements by category (e.g. noble gas, alkali metal) | I can compare groups of related elements |
| US-04 | user | filter elements by physical phase (solid, liquid, gas) | I can explore state-of-matter patterns |
| US-05 | user | search by element name, symbol, or atomic number | I can quickly find a specific element |
| US-06 | user | close the element popup with the Esc key or by clicking outside | I can navigate efficiently without the mouse |

---

## 3. Functional Requirements

### 3.1 Periodic Table Display

| ID | Requirement |
|---|---|
| FR-01 | The table SHALL display all 118 IUPAC elements in a standard 18-column, 7-period main grid |
| FR-02 | Lanthanides (57–71) and actinides (89–103) SHALL appear in dedicated f-block rows below the main grid, separated by a visual gap |
| FR-03 | Placeholder tiles at period 6 / group 3 and period 7 / group 3 SHALL indicate the f-block row reference (e.g. "57–71") |
| FR-04 | Each tile SHALL display: atomic number, symbol, element name, and atomic mass |
| FR-05 | Tile background colour SHALL be determined by the element's category |
| FR-06 | Hovering a tile SHALL apply a scale-up animation to indicate interactivity |
| FR-07 | The table SHALL be horizontally scrollable on viewports narrower than the grid width |

### 3.2 Element Detail Popup

| ID | Requirement |
|---|---|
| FR-08 | Clicking a tile SHALL open a modal popup centred on the viewport |
| FR-09 | The modal SHALL display: atomic number, symbol, name, category badge, period, group (or "f-block"), atomic mass, phase at STP, electronegativity (Pauling scale), electron configuration, and a text summary |
| FR-10 | The modal header SHALL use the element's category colour as background |
| FR-11 | The modal SHALL close when the user presses Esc |
| FR-12 | The modal SHALL close when the user clicks the backdrop outside the card |
| FR-13 | The modal SHALL close when the user clicks the "Close" button |
| FR-14 | Only one modal SHALL be visible at a time |

### 3.3 Filtering & Search

| ID | Requirement |
|---|---|
| FR-15 | A search input SHALL filter elements whose name, symbol, or atomic number contains the search term (case-insensitive) |
| FR-16 | Category filter pills SHALL allow toggling a single category; clicking an active pill SHALL deactivate the filter |
| FR-17 | Phase filter buttons SHALL allow toggling a single phase; clicking an active button SHALL deactivate the filter |
| FR-18 | When any filter is active, non-matching tiles SHALL be visually dimmed (reduced opacity) |
| FR-19 | A "Clear" button SHALL appear whenever any filter is active and SHALL reset all filters simultaneously |
| FR-20 | Category filter pills SHALL be colour-coded to match tile colours for consistency |

---

## 4. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-01 | **Performance** — initial page load SHALL complete in under 2 s on a standard broadband connection |
| NFR-02 | **Bundle size** — production JS bundle SHALL not exceed 400 kB gzipped |
| NFR-03 | **Type safety** — all source files SHALL be fully typed TypeScript with `strict: true` |
| NFR-04 | **Browser support** — the app SHALL run on the latest two major versions of Chrome, Firefox, Safari, and Edge |
| NFR-05 | **Responsiveness** — on viewports ≥ 1280 px width, the table SHALL be fully visible without horizontal scroll |

---

## 5. Data Requirements

| Field | Type | Notes |
|---|---|---|
| `number` | `number` | Atomic number (1–118), unique key |
| `symbol` | `string` | 1–3 character IUPAC symbol |
| `name` | `string` | Full English name |
| `mass` | `number` | Standard atomic weight; mass number for unstable elements |
| `category` | `ElementCategory` | One of 11 defined categories |
| `xpos` | `number` | Grid column (1–18) |
| `ypos` | `number` | Grid row (1–7 main table, 9 lanthanides, 10 actinides) |
| `period` | `number` | Period (1–7) |
| `group` | `number \| null` | Group (1–18); null for f-block elements |
| `electronegativity` | `number \| null` | Pauling scale; null for noble gases and superheavy elements |
| `electronConfig` | `string` | Abbreviated electron configuration with Unicode superscripts |
| `phase` | `Phase` | `'Solid'`, `'Liquid'`, `'Gas'`, or `'Unknown'` |
| `summary` | `string` | 1–2 sentence description of the element |

---

## 6. Future Considerations

- **Isotope explorer** — show all known isotopes with half-lives
- **Element comparison** — select two elements and compare properties side-by-side
- **Trend visualisation** — heatmap overlay for properties like electronegativity or atomic radius across the table
- **Dark/light theme toggle**
- **i18n** — element names and summaries in multiple languages
- **Accessibility audit** — full ARIA labelling and keyboard navigation through tiles
