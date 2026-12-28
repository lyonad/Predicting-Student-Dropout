# Beacon Permanent Design & Accessibility QA Checklist

Repeatable pre-release quality contract for **Beacon** (`web/`). Run after any UI, CSS, chart, or layout change to guarantee zero design drift and zero accessibility regressions.

---

## 1. Build & Static Route Gate
- [ ] `cd web && npx tsc --noEmit` exits `0`.
- [ ] `cd web && npm run lint` exits `0` with `0` warnings.
- [ ] `cd web && npm run build` exits `0` and statically prerenders `/`, `/_not-found`, `/apple-icon`, `/icon.svg`, `/manifest.webmanifest`, `/opengraph-image`, `/robots.txt`, and `/sitemap.xml` (single adaptive `icon.svg`; valid `ScholarlyArticle` JSON-LD on `/`; zero stale `favicon.ico` or unreferenced boilerplate assets in `web/public/`).
- [ ] Zero raw hex colors (`#...`) added inside TSX components (all colors live in `globals.css` + `lib/tokens.ts`).
- [ ] Zero monospace/typewriter font families (`IBM Plex Mono`, `Courier`, `ui-monospace`) and zero scroll progress bars in `Nav`.
- [ ] Zero em-dashes (`—`, `U+2014`) in UI copy, figure/table headers, aria-labels, Markdown exports, or browser tab `<title>` (use `|` for title/header/label separators and `;`/`:`/`,` in prose; preserve en-dash `–` strictly for numeric ranges).
- [ ] Anti-slop editorial hygiene: **`0`** false-affordance bordered passive `<Badge>` elements (`border-transparent` soft tint only, visually distinct from bordered interactive `Button`/`FilterChip`), **`0`** decorative non-data status dots on section headings/colophon/marquee, **`0`** runtime/spec chip clouds (use `<dl>` spec rows), and **`0`** section-level facts stamped across 100% of sibling cards.
- [ ] Architectural DNA & brand unity: `<BeaconMark />` present across `icon.svg`, `Nav`, `Footer`, `error.tsx`, and `/opengraph-image`; contextual radii preserved (`0px` `.figure-frame`, `2px` controls, `4px` modals); `.plate-ticks` capped strictly to 3 centerpiece plates; **`0`** `Sparkles` or icon-box list clutter; token-bound `EmptyPlateMark` & `MissingFolioMark` SVGs intact.

## 2. Computed Contrast, Typography & Token Hygiene
- [ ] True canvas-resolved OKLCH-to-sRGB WCAG 2.2 AA+ contrast (`>= 4.5:1` body, `>= 3.0:1` large display/UI): **`0`** HTML failures (including `/alpha` modifiers like `Nav` numbers, `Radar` alerts, and `Stack` JSON line numbers), **`0`** SVG `<text>` failures, **`0`** placeholder failures.
- [ ] `document.fonts` loads `Newsreader` (`400/500/600` normal/italic) + `Geist` (`100–900`); `html { font-synthesis: none }` enforced (`0` faux-bold/faux-italic synthesis).
- [ ] Legibility floors: **`0`** HTML text nodes `<11px`; **`0`** SVG annotation labels `<9.5px`; **`0`** mobile (`<640px`) `<input>`/`<select>` elements `<16px` (prevents iOS Safari auto-zoom).
- [ ] Micro-typography & OpenType physics: fluid `--text-hero` (`34.4–64.8px`) and `--text-h2` (`26.4–45.6px`); `font-kerning: normal`; global `p { text-wrap: pretty }`; `1px` hairline link underlines; `+0.008em` dark-surface halation tracking; **`0`** over-tracked (`>0.10em`) or zero-tracked (`0em`) uppercase micro-labels; **`0`** heading-anchor violations (`gapAbove >= 1.4× gapBelow`); non-breaking spaces (`\u00A0`) in short publication tokens (`Vol.\u00A08`, `No.\u00A06`, `N\u00A0=\u00A04,424`, `N_test\u00A0=\u00A0885`) and `[overflow-wrap:anywhere]` on DOIs.
- [ ] Native `@supports (color: oklch(...))` warm-stone neutral spine (`H = 82°–90°`), 3 canonical surface washes (`bg-bg-2/45`, `bg-bg-2/80`, `bg-bg/70`), `.beacon-spectrum-gradient` OKLCH interpolation, and Intentional Exception Registry `EX-01`–`EX-07` (tagged inline via `/* exception: EX-0# | ... */`) remain intact within the `<= 15%` Exception Budget.

## 3. Responsive, 4-Tier Spacing, Container, Subgrid & Text-Expansion Resilience
- [ ] **`0` horizontal overflow** across `320×568`, `390×844`, `844×390` (landscape), `768×1024`, `1024×768`, `1280×720`, `1440×900`, `1920×1080`, `2560×1440`, `200%` zoom, and `/nonexistent-folio` (404).
- [ ] `1280×720` short-laptop Hero keeps headline, CTAs, `Fig. 01`, and all 4 KPI numbers cleanly above the fold (`kpiBottom <= 720px`); `390×844` & `320×568` render 2×2 Hero KPI ledger with zero label clipping.
- [ ] 4-tier Nano/Micro/Meso/Macro spacing tokens intact: **`0`** Meso Gap-Ladder violations (`childPad <= siblingGap`), **`0`** `>= 3`-deep nested-border box soup (`maxBorderDepth <= 2`), 3-tier macro `SectionBand` rhythm (`airy` / `balanced` / `tight`), and `Simulator` `>= 1:3` Gestalt slider proximity ratio.
- [ ] CSS `subgrid` cards (`Playbook` 4-tier row & `Arena` 3-model row) maintain **`0px` vertical baseline spread** across sibling KPIs and action footers at desktop & tablet breakpoints.
- [ ] `@container` blocks (`Simulator` derived ratios, `Students` dossier detail) adapt cleanly without overflow.
- [ ] **`+35%` text-expansion stress test** produces `0` horizontal overflow and `0` clipped text inside buttons, tabs, and nav links.
- [ ] Flow-relative CSS logical utilities (`ps-/pe-/ms-/me-/border-s-/border-e-/rounded-e-/text-start/text-end`) used on all new/edited components.

## 4. Screen-Reader Linearized Transcript & Keyboard Mastery
- [ ] Single `<h1>` per route, **`0`** skipped heading levels, **`0`** duplicate `id`s, **`0`** broken `aria-controls`/`aria-labelledby`/`aria-describedby` references (`aria-controls` bound conditionally on closed drawers), **`0`** orphan inputs, **`0`** nested interactive controls, **`0`** positive `tabindex`, **`0`** non-semantic clickable `<div>`/`<tr>`.
- [ ] Mobile `Nav` drawer auto-closes cleanly on resize to desktop (`matchMedia("(min-width: 1280px)")`) and returns focus to trigger on `Escape`.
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
  - Dark surfaces & primary CTA links invert cleanly to high-contrast ink on white (`--ink-*` print re-scoping), including `#verdict` takeaway and `§08` `.ink-climax`.
  - Wide `CorrelationHeatmap` fits inside A4 portrait width without right-edge clipping (`.print-compact-matrix`).
  - Interactive chrome (`Copy summary`, `Copy JSON`, `Copy citation`, `.bib`, bibliography search/filters, `Compare slope…`) carries `print-hide`.
