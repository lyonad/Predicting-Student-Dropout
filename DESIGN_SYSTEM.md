# Beacon Design System

Living design architecture for **Beacon** (`web/` — Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion, D3), the interactive research companion to Djuanda & Arifudin (*Journal of Information Systems and Informatics*, Vol. 8, No. 6, pp. 7323–7354, Dec 2026, `doi:10.63158/journalisi.v8i6.1963`). For repeatable verification before every release, run [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md).

---

## 1. Aesthetic Thesis, Archetype & Storyboard Pacing

- **Archetype:** Dual-audience Interactive Scientific Monograph & Empirical Benchmark Showcase (editorial reading comfort + researcher-grade interactive data plates).
- **Aesthetic Thesis:** *Warm archival print precision meets restrained interactive engineering.* Inspired by Stripe Press, NYT Graphics, Distill.pub, and Linear—flat tactile cotton-paper and warm-vellum surfaces separated by double ink rules, hairline grids, and semantic lithographic inks where empirical data always outranks UI chrome.
- **Storyboard Cadence (`~16.9k px`, 12 alternating bands):** Alternates dense analytical chapters (`§03 Models`, `§04 Radar`, `§06 Drivers`, `§09 Methods`) with focused human/breather bands (`Marquee` 0.14vh, `§02 Cases` 1.25vh, `§07 Ablation` 0.97vh) and peaks emotionally at the inverted dark archival `.ink-climax` banner in `§08 Playbook` before closing cleanly on the dark colophon `Footer`.

---

## 2. Color Polarity, Semantic Tokens & Color-Blindness Dual-Encoding

Single source of truth: CSS tokens in `web/src/app/globals.css` mirrored programmatically for Canvas/SVG in `web/src/lib/tokens.ts`. **Never hardcode raw hex codes inside components.**

### Warm-Tinted Neutral Scale (Paper ↔ Vellum Cadence)
All screen neutrals carry a subtle warm archival stone/vellum tint (`#f5f2eb` → `#171614`); pure monochrome greyscale is reserved strictly for `@media print` ink efficiency.

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#f5f2eb` | Primary archival paper canvas (`SectionBand tone="paper"`) |
| `--bg-band` | `#ede8dc` | Full-bleed alternating tonal chapter ground (`SectionBand tone="vellum"`) |
| `--bg-2` | `#e7e1d3` | Subtle control tracks (`Segmented`, bar fills, figure header wash) |
| `--surface` | `#fbf9f4` | Elevated archival plate (`Card`, `FigurePlate`) |
| `--surface-chart` | `#f7f4ec` | Inset SVG & D3 plot ground |
| `--surface-canvas` | `#f2ede3` | Hero `FlowCanvas` ground |
| `--line` / `--line-strong` / `--line-ink` | `#d6cebe` / `#b0a693` / `#171614` | Hairline rules, active borders, 2px top ink rules |
| `--ink` / `--ink-2` / `--ink-3` | `#171614` / `#44413b` / `#5d584f` | Primary text, body copy, metadata/captions & separators (WCAG AA/AAA verified) |

### Inverted Dark Surfaces & Print Re-Scoping
| Token | Screen Hex | Print Hex (`@media print`) | Role |
|---|---|---|---|
| `--ink-bg` / `--ink-surface` / `--ink-surface-2` | `#171614` / `#1f1e1a` / `#2a2823` | `#ffffff` / `#f7f7f7` / `#e5e5e5` | Climax banner, footer, JSON/citation specs, toasts |
| `--ink-border` / `--ink-border-strong` | `#33302a` / `#4e4a41` | `#cccccc` / `#999999` | Dark dividers and outlined button frames |
| `--ink-fg` / `--ink-fg-2` / `--ink-fg-muted` | `#f5f2eb` / `#dbd5c9` / `#aca598` | `#111111` / `#333333` / `#555555` | Dark-surface text hierarchy |
| `--ink-accent-emerald` / `blue` / `amber` / `crimson` / `orange` | `#6cd3a8` / `#90baf7` / `#f2c679` / `#e46c60` / `#e6895b` | `#196b4d` / `#224a8a` / `#945c07` / `#b83227` / `#b5471a` | Syntax tokens, dark-plate bars, `DARK_MODEL_INK` pips |

### Semantic Data Inks & Mandatory Non-Color Dual-Encoding
Color must **never** be the sole carrier of meaning in multi-series plots or status UI:

| Series / Domain | Token | Light Hex | Dark Accent | Line Dash (`strokeDasharray`) | Point Marker Shape |
|---|---|---|---|---|---|
| Outcome: Graduate | `--graduate` | `#196b4d` | `#6cd3a8` | Solid (`none`) | Circle (`<circle>`) |
| Outcome: Dropout | `--dropout` | `#b83227` | `#e46c60` | Long dash (`"7 3"`) | Square (`<rect>`) |
| Outcome: Still enrolled | `--enrolled` | `#945c07` | `#f2c679` | Dotted (`"2.5 2.5"`) | Diamond (`<polygon>`) |
| Tradeoff: Recall / Precision / F1 | `--dropout` / `--graduate` / `--catboost` | `#b83227` / `#196b4d` / `#224a8a` | — | Solid / `"7 3"` / `"2.5 2.5"` | Circle / Square / Diamond |
| Student Comparison Overlay | `--catboost` | `#224a8a` | — | Dashed (`"5 3"`) | Diamond (`<polygon>`) |
| Model: CatBoost / XGBoost / LightGBM | `--catboost` / `--xgboost` / `--lightgbm` | `#224a8a` / `#b5471a` / `#116f75` | `#90baf7` / `#e6895b` / `#6cd3a8` | Active solid vs ghost `"4 4"` | Labeled directly |
| Engineered Ratios | `--engineered` | `#6b3465` | — | — | Explicit `Ratio` badge |

---

## 3. Typography & Punctuation System (Strict 2-Font Architecture)

1. **Display Serif — `Newsreader`** (`--font-display`, weights `400/500/600` normal + italic, `font-optical-sizing: auto`): Hero `h1` (`clamp(2.45rem, 4.5vw, 4.05rem)`, `leading-[1.03]`, `tracking-[-0.028em]`), section `h2` (`2rem`–`2.85rem`, `leading-[1.07]`), display KPI numerals. Never synthesize faux-bold (`font-weight >= 700`) on `Newsreader`.
2. **UI, Prose & Tabular Data — `Geist`** (`--font-sans` & `--font-mono`): Variable sans-serif (`100–900`). All `.font-mono` classes resolve to `Geist` with `font-variant-numeric: tabular-nums` and OpenType features (`tnum`, `cv02`, `cv03`, `cv04`, `cv11`).
3. **Canvas Typography (`FlowCanvas`):** Caches `getComputedStyle(document.body).fontFamily` on mount and refreshes after `document.fonts.ready`; reduced-motion redraws via local `redrawRef` (never triggers global `window` resize).
4. **Legibility & Punctuation Discipline:** Zero HTML text `<11px`; zero SVG annotation text `<9.5px`; `text-balance` on display headings, `text-pretty` on decks, `[overflow-wrap:anywhere]` on DOIs, typographic en-dashes (`–`), minus signs (`−`), multiplication signs (`×`), and non-breaking spaces (`\u00A0`) inside short units/citations (`Vol.\u00A08`, `No.\u00A06`, `pp.\u00A07323–7354`, `N\u00A0=\u00A04,424`, `N_test\u00A0=\u00A0885`).

---

## 4. Modern Platform CSS, Lighting, Pointer Modality & Motion Physics

- **Grid & Container:** Unified `max-w-[1280px] px-4 sm:px-6 lg:px-8` across `Nav`, `Hero`, `Marquee`, all 9 `SectionBand` chapters, `not-found`, `error`, and `Footer`, verified from `320px` to `2560px` plus `+35%` text-expansion stress testing (`0` overflow / `0` clipping).
- **Container Queries (`@container`) & CSS `subgrid`:**
  - Use `@container` on genuinely adaptive block modules (`Simulator` derived progression ratios `@md:grid-cols-5`; `Students` dossier detail `@2xl:grid-cols-[1.15fr_1fr]`) — avoid attaching `container-type` to inline/flex shrink-to-fit wrappers.
  - Use CSS `subgrid` on sibling card rows (`Playbook` 4-tier cards `sm:row-span-4 sm:grid-rows-subgrid`; `Arena` 3-model cards `lg:row-span-2 lg:grid-rows-subgrid`) to enforce `0px` vertical baseline spread across KPIs and action dividers.
  - Use `:has(:focus-visible)` on `.figure-frame` for zero-JS keyboard focus crispness.
- **Full CSS Logical Properties:** Flow-relative spacing, borders, radii, and alignment use logical utilities (`ps-`, `pe-`, `ms-`, `me-`, `border-s-`, `border-e-`, `rounded-e-`, `end-`, `text-start`, `text-end`) across all shared UI primitives and sections. Physical directions stay strictly on directional arrows and Cartesian chart coordinates.
- **Real-World Pointer, Glare & Low-GPU Rules:**
  - `.reveal-on-fine-hover` keeps directional affordances subtly visible (`opacity: 0.72`) on touch/coarse devices and hover-revealed (`0 → 1`) strictly inside `@media (hover: hover) and (pointer: fine)`.
  - Pointer hover handlers (`Cohort`, `Hero`, `Radar`, `Drivers`, `SignalCurves`) ignore `e.pointerType === "touch"` so touch taps never stick in ghost hover.
  - `@media (prefers-reduced-transparency: reduce)` disables sticky `Nav` blur and forces solid opaque `--bg` for outdoor glare & visual accessibility.
  - Single-source overhead lighting: dual-layer warm-ink shadows (`--shadow-sm/md/modal`) + subtle overhead specular top hairline (`--shadow-ink-specular`) on `.ink-climax`.
- **Scroll Anchoring & GPU-Composited Motion:** `html { scroll-padding-top: 4.5rem; scrollbar-gutter: stable; }`; all scrollable overlays (`CommandPalette`, `#mobile-nav`) use `overscroll-contain`. Single curve `--ease-editorial` (`160–220ms` enter, `90–120ms` exit). Animated horizontal bars MUST use GPU `transform: scaleX(...)` (`origin-left`), never CSS `width`.

---

## 5. Core UI Kit, Screen-Reader & Scholarly Contracts (`web/src/components/ui/`)

| Component / Pattern | Contract & Verified Standard |
|---|---|
| `Button` / `FilterChip` | Variants `primary`, `secondary`, `ghost`, `ink-primary`, `ink-outline`, `icon`, plus unified toggle chip `FilterChip`. Mobile `min-h-11` (`44×44px`); desktop `>= 28px`; standalone links `>= 24px` (WCAG 2.2 AA). |
| `Badge` / `Callout` | Semantic pills (`11px` tabular sans) and logical start-ruled `Callout` (`border-s-2`, `rounded-e-sm`). |
| `Card`, `FigurePlate`, `FigureHeader`, `FigurePermalink`, `SectionBand` | Archival framing + 1-click permalink copy (`#fig-01`–`#fig-07`, `#table-01`–`#table-03`, `#verdict`, `#protocol`, `#boundaries`, `h-11 w-11 sm:h-7 sm:w-7`). Flush controls inside `overflow-hidden` plates enforce `focus-visible:outline-offset-[-2px]`. |
| `Segmented` / `SearchInput` / `EmptyState` | WAI-ARIA roving-tabindex `tablist`; `SearchInput` with `enterKeyHint="search"`, `autoComplete="off"`, `spellCheck={false}`, `44px` mobile height, `Escape`-to-clear, and clickable `EmptyState` recovery. |
| `CommandPalette` | Full **WAI-ARIA 1.2 Combobox** (`role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, `aria-activedescendant`), `overscroll-contain`, `dvh`-safe landscape framing, Tab focus trap, `⌘K` / `Ctrl+K` / `/`. |
| Screen-Reader Semantics | Every data `<table>` includes `<caption className="sr-only">` + `scope="col"`/`scope="row"`. Every `target="_blank"` link uses `rel="noopener noreferrer"` + `<span className="sr-only"> (opens in new tab)</span>`. Dynamic filter/threshold outputs (`Drivers`, `Stack`, `Radar`, `Toast`) announce via `aria-live="polite"`. |
| Scholarly Workflows | `[` / `]` chapters; 2D arrow-key `CorrelationHeatmap`; focusable `EquivalenceForestSvg`; opt-in 2-student slope comparison overlay with collision-free endpoint separation (`Students`); inline Markdown `Copy summary` (`Students`, `Radar`, `Simulator`); 1-click `.bib` file download (`PublicationPanel`). |

---

## 6. System, Share, Forced-Colors & Print Resilience

- **System & Share Surfaces:** `not-found.tsx` (Broadsheet Erratum Plate), `error.tsx` (runtime recovery boundary), `opengraph-image.tsx` (`1200×630` native `next/og` card + `metadataBase` + `twitter: summary_large_image`).
- **Windows High Contrast (`@media (forced-colors: active)`):** Enforces `CanvasText` borders, `Highlight` active/focus outlines, and high-contrast slider tracks/thumbs.
- **A4 Archival Monograph Print (`@media print`):** Hides ONLY `body > header` and `.print-hide`; welds `main header` via `break-inside: avoid; break-after: avoid;`; re-scopes `--ink-*` tokens and inverts dark primary CTA links; compacts wide matrices via `.print-compact-matrix`; strips interactive bibliography search/filter/export controls cleanly via `print-hide`.

---

## 7. DO / DO NOT Rules

### DO
- Run [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md) after every UI or CSS modification.
- Use `FilterChip`, `.reveal-on-fine-hover`, GPU `scaleX(...)` bars, CSS logical utilities, `rel="noopener noreferrer"` + `(opens in new tab)`, and `<caption className="sr-only">` + `scope` on all tables.
- Dual-encode every multi-series SVG curve with stroke dashes + distinct point marker shapes mirrored in legends.

### DO NOT
- **Do not** add a scroll reading-progress bar to `Nav` or use monospace/typewriter fonts anywhere.
- **Do not** hide essential cues behind hover-only `opacity-0` without `.reveal-on-fine-hover`.
- **Do not** use broad `header { display: none }` in `@media print` or animate layout-thrashing `width`/`height` properties.
- **Do not** attach `onClick` to non-semantic `<div>`/`<tr>` elements or nest bordered cards >2 levels deep.
