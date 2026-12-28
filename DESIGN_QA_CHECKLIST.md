# Beacon Permanent Design & Accessibility QA Checklist

Repeatable pre-release quality contract for **Beacon** (`web/`). Run after any UI, CSS, chart, or layout change to guarantee zero design drift and zero accessibility regressions.

---

## 1. Build & Static Route Gate
- [ ] `cd web && npx tsc --noEmit` exits `0`.
- [ ] `cd web && npm run lint` exits `0` with `0` warnings.
- [ ] `cd web && npm run build` exits `0` and statically prerenders `/`, `/_not-found`, `/icon.svg`, and `/opengraph-image`.
- [ ] Zero raw hex colors (`#...`) added inside TSX components (all colors live in `globals.css` + `lib/tokens.ts`).
- [ ] Zero monospace/typewriter font families (`IBM Plex Mono`, `Courier`, `ui-monospace`) and zero scroll progress bars in `Nav`.

## 2. Computed Contrast, Typography & Token Hygiene
- [ ] Blended WCAG AA contrast (`>= 4.5:1` body, `>= 3.0:1` large display/UI): **`0`** HTML failures, **`0`** SVG `<text>` failures, **`0`** placeholder failures.
- [ ] `document.fonts` loads `Newsreader` (`400/500/600` normal/italic) + `Geist` (`100–900`); **`0`** faux-bold `Newsreader` (`font-weight >= 700`).
- [ ] Legibility floors: **`0`** HTML text nodes `<11px`; **`0`** SVG annotation labels `<9.5px`.
- [ ] Punctuation & wrapping: non-breaking spaces (`\u00A0`) in short publication tokens (`Vol.\u00A08`, `No.\u00A06`, `N\u00A0=\u00A04,424`, `N_test\u00A0=\u00A0885`) and `[overflow-wrap:anywhere]` on DOIs.

## 3. Responsive, Container, Subgrid & Text-Expansion Resilience
- [ ] **`0` horizontal overflow** across `320×568`, `390×844`, `844×390` (landscape), `768×1024`, `1024×768`, `1280×720`, `1440×900`, `1920×1080`, `2560×1440`, `200%` zoom, and `/nonexistent-folio` (404).
- [ ] CSS `subgrid` cards (`Playbook` 4-tier row & `Arena` 3-model row) maintain **`0px` vertical baseline spread** across sibling KPIs and action footers at desktop & tablet breakpoints.
- [ ] `@container` blocks (`Simulator` derived ratios, `Students` dossier detail) adapt cleanly without overflow.
- [ ] **`+35%` text-expansion stress test** produces `0` horizontal overflow and `0` clipped text inside buttons, tabs, and nav links.
- [ ] Flow-relative CSS logical utilities (`ps-/pe-/ms-/me-/border-s-/border-e-/rounded-e-/text-start/text-end`) used on all new/edited components.

## 4. Screen-Reader Linearized Transcript & Keyboard Mastery
- [ ] Single `<h1>` per route, **`0`** skipped heading levels, **`0`** duplicate `id`s, **`0`** orphan inputs, **`0`** nested interactive controls, **`0`** positive `tabindex`, **`0`** non-semantic clickable `<div>`/`<tr>`.
- [ ] Every data `<table>` has `<caption className="sr-only">` plus explicit `scope="col"` and `scope="row"` headers.
- [ ] Every `target="_blank"` link uses `rel="noopener noreferrer"` and announces new-tab opening (`<span className="sr-only"> (opens in new tab)</span>`).
- [ ] Dynamic filter/threshold outputs (`Drivers`, `Stack` references, `Radar` verdict, `ToastProvider`) expose `aria-live="polite"`.
- [ ] `CommandPalette` maintains WAI-ARIA 1.2 Combobox semantics (`role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`) + Tab focus trap + `overscroll-contain`.
- [ ] `scroll-padding-top: 4.5rem` prevents sticky `Nav` from hiding focused controls; **`0`** focus rings clipped by `overflow-hidden` ancestors (`focus-visible:outline-offset-[-2px]` on flush controls).

## 5. Real-World Input Modality, Performance & Environmental Resilience
- [ ] WCAG 2.2 AA target floor: **`0`** interactive elements `<24×24px`; **`0`** mobile (`390×844`) UI controls (buttons/chips/tabs/sliders/selects/inputs) `<44×44px`.
- [ ] Directional hover cues use `.reveal-on-fine-hover` (`@media (hover: hover) and (pointer: fine)`) so touch devices never lose affordances or stick in ghost hover (`onPointerEnter` ignores `pointerType === "touch"`).
- [ ] **`0`** layout-thrashing CSS transitions (`width`/`height`/`top`/`left`/`margin`/`padding`); animated horizontal bars use GPU `transform: scaleX(...)`.
- [ ] `FlowCanvas` pauses when offscreen (`IntersectionObserver`) or backgrounded (`visibilitychange`), and honors `prefers-reduced-motion: reduce` without global resize broadcasts.
- [ ] `@media (prefers-reduced-transparency: reduce)` renders solid opaque `Nav` chrome for outdoor glare legibility.
- [ ] `@media (forced-colors: active)` preserves visible plate borders, active tab highlights, focus outlines, and range slider tracks.

## 6. Color-Blindness Dual-Encoding & A4 Monograph Print (`Ctrl+P` / PDF)
- [ ] Multi-series curves (`ROC`, `Calibration`, `TradeoffCurve`, 2-student overlay) dual-encode series with distinct `strokeDasharray` + point marker shapes mirrored 1:1 in legend swatches.
- [ ] Multi-page A4 `Page.printToPDF` check confirms:
  - All 9 chapter `<SectionHeading>` headers render unbroken (`body > header` hidden only; `main header` carries `break-inside: avoid; break-after: avoid;`).
  - Dark surfaces & primary CTA links invert cleanly to high-contrast ink on white (`--ink-*` print re-scoping).
  - Wide `CorrelationHeatmap` fits inside A4 portrait width without right-edge clipping (`.print-compact-matrix`).
  - Interactive chrome (`Copy summary`, `Copy JSON`, `Copy citation`, `.bib`, bibliography search/filters, `Compare slope…`) carries `print-hide`.
