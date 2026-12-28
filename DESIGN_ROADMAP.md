# Beacon Design Evolution Roadmap

Living changelog, empirical quality scorecard, and prioritized backlog for future design-engineering sessions on **Beacon** (`web/`).

---

## 1. Current Quality Scorecard (12 Dimensions — Verified Post-Pass 2)

| # | Dimension | Baseline | Current | Verification Basis |
|---|---|---:|---:|---|
| 1 | First Impression & Brand Distinctiveness | 8.5 | **9.2** | Visual (`1280`/`1440`/`1920` ATF): unified 2-font `Newsreader` + `Geist` tabular monograph, live `FlowCanvas`, full-bleed `Marquee` |
| 2 | Visual Hierarchy & Focal Control | 8.0 | **9.0** | Visual: elevated `Simulator` Assigned Tier focal card, framed `Boundaries` header in `Stack`, clear `paper` ↔ `vellum` chapter pacing |
| 3 | Typography Craft | 8.5 | **9.2** | Visual + DOM: zero monospace clutter, synchronized Canvas + HTML `Geist` tabular numerals, non-breaking `N_test = 885`, JSON line-number gutter |
| 4 | Color System & Surface Depth | 8.2 | **9.2** | Static scan + Visual: `0` hex leaks outside token files, bright `DARK_MODEL_INK` pips on dark JSON headers, semantic light/dark parity |
| 5 | Spacing, Rhythm & Negative Space | 8.0 | **9.0** | Visual: removed 3-layer box soup in `McNemar 2×2` and `PublicationPanel` (`Authors` & `Journal record`) |
| 6 | Layout Architecture & Grid Discipline | 7.8 | **9.0** | Visual: hairline-divided grids, `snap-x` mobile dossier rail, clean 2-col mobile drawer (`09 Methods` full-width span) |
| 7 | Responsive Fluidity (`320px`–`1920px`) | 6.8 | **9.1** | Visual + DOM across `320`/`390`/`768`/`1280`/`1440`/`1920`: `0` overflow, `320px` Confusion Matrix `MISS` + `40` collision resolved, `768px` Arena cards cleanly stacked |
| 8 | Component Polish & State Completeness | 8.0 | **9.1** | Interactive CDP: `CommandPalette` (`⌘K` + `/`), top-right `ToastProvider`, `EmptyState` with chips + Reset, scroll-elevated sticky `Nav` |
| 9 | Imagery, Iconography & Visual Cohesion | 8.2 | **9.0** | Visual: increased `Calibration` / `ROC` `pad.top` (`26px`) eliminating edge proximity, consistent Lucide icons & `aria-hidden` discipline |
| 10 | Micro-Interactions & Motion Craft | 8.0 | **8.9** | Visual + Code: unified `EASE_EDITORIAL`, `tactile-press`, `snap-x` touch rail, scroll-elevation nav, full `prefers-reduced-motion` support |
| 11 | Accessibility (WCAG 2.2 AA+) | 8.2 | **9.3** | Automated 4/5-viewport CDP: `0` contrast fails, `0` `<10.5px` text, `0` missing ARIA, `0` heading skips, `44×44px` mobile header triggers, `0` mobile buttons/sliders `<40px` |
| 12 | Performance & CSS Architecture | 8.5 | **9.2** | Build + CDP: `tsc`/`eslint`/`next build` exit `0`, `0` console/network errors, 2-font bundle, `@layer base :focus-visible`, cached Canvas font lookup |

---

## 2. Completed Changelog Summary

- **Design System Foundation:** Centralized light/vellum/dark surface tokens, radius/shadow/z-index scales, and `tokens.ts` (`DARK_MODEL_INK`, `EASE_EDITORIAL`, `hexWithAlpha`).
- **2-Font Editorial Shift:** Replaced `IBM Plex Mono` & Canvas `ui-monospace` fallback globally with `Geist` tabular neo-grotesque sans paired with `Newsreader`.
- **Unified Core UI Kit:** Introduced `Button`, `Badge`, `Card`, `FigurePlate`, `FigureHeader`, `SectionBand`, `SearchInput`, `Callout`, `EmptyState`, and `ToastProvider`; retired dead `spot-card.tsx` and `reveal.tsx`.
- **Responsive & Box-Soup Cleanup:** Resolved `320px` Confusion Matrix `BLIND SPOT` clipping, `768px` Arena card squeeze, `390px` Playbook text collision, `390px` mobile drawer empty orphan cell, `§ 05` line-break wrap, and 3-level nested box chrome in `McNemar 2×2` & `PublicationPanel`.
- **Ergonomics & A11y:** Eliminated 100 nameless Waffle `<button>`s, upgraded mobile touch targets to `40–44px` (including `40px` range sliders & `44×44px` header controls), added `/` quick-search shortcut, Tab focus traps, safe-area insets, and explicit clipboard error toasts.

---

## 3. Next-Wave Evolution Backlog

### High Impact
1. **Per-Figure Permalink Copy & Deep-Link Anchors (`#fig-01`–`#fig-07`)**
   - **Files:** `web/src/components/ui/card.tsx` (`FigureHeader`), `web/src/components/sections/*.tsx`
   - **Goal:** Add an optional `anchorId` prop to `FigureHeader` rendering a subtle link-copy icon button that copies `window.location.origin + "#" + anchorId` and triggers `showBeaconToast({ message: "Copied link to Fig. XX", tone: "success" })`.
   - **Acceptance Criteria:** Clicking any figure link copies a valid hash URL that scrolls directly to that plate with `scroll-mt-20`, works via keyboard, and stays hidden in `@media print`.
2. **Keyboard Chapter Stepping (`[` / `]` Shortcuts)**
   - **Files:** `web/src/components/nav.tsx` or `web/src/components/ui/command-palette.tsx`
   - **Goal:** Allow researchers reviewing the monograph on desktop to jump cleanly between `#cohort`..`#stack` using `[` (previous section) and `]` (next section) when not typing in inputs, with a subtle toast or nav highlight update.
   - **Acceptance Criteria:** Pressing `[` / `]` smoothly scrolls to adjacent chapters without interfering with sliders, text inputs, or open modals; documented in `CommandPalette` footer hint.
3. **Interactive SVG Keyboard Accessibility on Charts (`SignalCurves` & `Arena` Forest Plot)**
   - **Files:** `web/src/components/sections/signal-curves.tsx`, `web/src/components/sections/arena.tsx`
   - **Goal:** Add keyboard-focusable bin selection on `CalibrationView` circles and keyboard FPR stepping (`ArrowLeft`/`ArrowRight`) on `RocView` so non-pointer users can inspect every exact TPR/Brier value.
   - **Acceptance Criteria:** Tabbing into ROC/Calibration diagrams exposes live readouts in the existing status ribbon underneath each chart with zero visual clutter at rest.

### Medium Impact
4. **Print / PDF Monograph Verification Pass**
   - **Files:** `web/src/app/globals.css`, `web/src/components/sections/stack.tsx`
   - **Goal:** Render a headless CDP PDF export (`Page.printToPDF`, A4 portrait) and visually inspect every page break across all 9 sections so no figure caption orphans from its chart and `.ink-climax` / `footer` invert crisply for ink-saving print.
   - **Acceptance Criteria:** Zero split figures across A4 pages, readable contrast on every inverted dark plate, and clean running page margins.
5. **Interactive Side-by-Side Model Diff Mode in `Students`**
   - **Files:** `web/src/components/sections/students.tsx`
   - **Goal:** On the *Disagreements* category, add a subtle highlight badge on the minority/diverging model row so readers spot in under 1 second which booster broke consensus and by what probability margin.
   - **Acceptance Criteria:** Zero added vertical height; maintains `0` WCAG contrast fails and crisp `320px` wrapping.
6. **Table Scroll Affordance Indicators on Narrow Viewports (`320px`–`640px`)**
   - **Files:** `web/src/components/sections/arena.tsx` (`vs. Vo et al.` table), `web/src/components/sections/drivers.tsx` (`CorrelationHeatmap`)
   - **Goal:** Add subtle right-edge tonal scroll-shadow fade hints on horizontally scrollable tables when `scrollLeft + clientWidth < scrollWidth`, disappearing cleanly once scrolled to the end.
   - **Acceptance Criteria:** Pure CSS scroll-driven shadow or lightweight scroll listener; zero layout shift or horizontal page overflow.

### Experimental Polish
7. **Deterministic Export Snapshot Button on `Risk Radar` & `Sandbox`**
   - **Files:** `web/src/components/sections/radar.tsx`, `web/src/components/sections/simulator.tsx`
   - **Goal:** Provide a lightweight `Copy summary` button copying the user's current threshold (`t%`, recall, precision, flagged count) or counterfactual student profile + matched tier as clean Markdown for advisor memos or paper notes.
   - **Acceptance Criteria:** Pure client-side clipboard export with `showBeaconToast` confirmation and graceful error fallback.
8. **Legacy `DESIGN.md` Consolidation**
   - **Files:** `DESIGN.md`, `PRODUCT.md`
   - **Goal:** Archive or align the legacy Vite-era `DESIGN.md` / `PRODUCT.md` notes (which referenced older Vite/`#f7f8fa`/`IBM Plex Sans` tokens) to point directly to `DESIGN_SYSTEM.md` as the sole authoritative spec.
   - **Acceptance Criteria:** Single unambiguous design documentation source across the repository.
