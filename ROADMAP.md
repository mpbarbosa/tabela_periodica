# Roadmap

This document tracks planned features and improvements for **tabela_periodica**.

---

## v1.0.0 ✅ Released — April 2026

- [x] Full 118-element periodic table with CSS Grid layout
- [x] F-block rows (lanthanides / actinides) with visual gap
- [x] Category-colour-coded tiles with hover animation
- [x] Element detail modal (all key properties + summary)
- [x] FilterBar: search, category pills, phase toggle
- [x] Zustand state management
- [x] TypeScript strict mode, Vite build, Tailwind CSS

---

## v1.1.0 — Accessibility & UX Polish

- [ ] Full keyboard navigation through the periodic table (arrow keys)
- [ ] ARIA labels and roles on all interactive elements
- [ ] Dark / light theme toggle with system preference detection
- [ ] Smooth modal open/close animation (CSS or Framer Motion)
- [ ] Tile tooltip on hover showing name + mass (for small screens)

---

## v1.2.0 — Richer Element Data

- [ ] Boiling point and melting point data per element
- [ ] Atomic radius and ionisation energy
- [ ] Oxidation states
- [ ] Element discovery year and discoverer
- [ ] Link to Wikipedia / external reference

---

## v1.3.0 — Trend Visualisation

- [ ] Heatmap overlay mode: colour tiles by a selected property (electronegativity, atomic radius, melting point, etc.)
- [ ] Property scale legend
- [ ] Toggle between standard colour-by-category and heatmap views

---

## v1.4.0 — Comparison & Isotopes

- [ ] Multi-select mode to compare two elements side-by-side
- [ ] Isotope explorer panel: list all known isotopes with mass number and half-life
- [ ] Radioactive element visual indicator on tile

---

## v2.0.0 — i18n & PWA

- [ ] Internationalisation (i18n): element names and summaries in Portuguese, Spanish, French, German
- [ ] Progressive Web App (PWA) support — installable, offline-capable
- [ ] URL-based deep linking to a specific element (`?element=Au`)
