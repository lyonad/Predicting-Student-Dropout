# Beacon Design System

Authoritative living design architecture for **Beacon** (`web/` | Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion, D3), the interactive research companion to Djuanda & Arifudin (*Journal of Information Systems and Informatics*, Vol.&nbsp;8, No.&nbsp;6, pp.&nbsp;7323–7354, Dec 2026, `doi:10.63158/journalisi.v8i6.1963`). For pre-release verification, run [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md).

---

## 1. Aesthetic Thesis, Archetype & Storyboard Pacing

- **Archetype:** Dual-audience Interactive Scientific Monograph & Empirical Benchmark Showcase (editorial reading comfort + researcher-grade interactive data plates).
- **Aesthetic Thesis:** *Warm archival print precision meets restrained interactive engineering.* Inspired by Stripe Press, NYT Graphics, Distill.pub, and Linear: flat tactile cotton-paper and warm-vellum surfaces separated by double ink rules, hairline grids, and lithographic data inks where empirical findings always outrank UI chrome.

---

## 2. Three-Tier Spacing Architecture & Gestalt Proximity

Single spatial grammar in `web/src/app/globals.css`: **internal padding < sibling gap < group gap < chapter macro padding**.

| Tier | Token / Scale | Value | Role & Ratio Rule |
|---|---|---|---|
| **Micro** (Anatomy) | `--space-micro-1` / `--space-micro-2` | `4px` / `8px` (`gap-1.5`, `gap-2`) | Icon-to-label offsets, badge padding, chip clusters, slider label-to-track bond (`14px` desktop). |
| **Meso** (Components) | `--space-meso-1` / `--space-meso-2` | `16px` / `24px` (`gap-4`, `space-y-6`) | Sibling card gutters (`16px`), form row gaps (`43px` track-to-next-label → **`1:3.07` Gestalt proximity ratio** in `Simulator`), heading-to-body anchor (`>= 2:1` above vs. below). |
| **Macro (Tight)** | `--space-macro-tight` | `clamp(3rem, 2.2rem + 2.5vw, 4.5rem)` (`48–72px`) | High-velocity proof bridges across tonal shifts (`§07 Ablation`). |
| **Macro (Balanced)** | `--space-macro-balanced` | `clamp(3.5rem, 2.5rem + 3vw, 5rem)` (`56–80px`) | Mid-act interactive chapters separated by `paper ↔ vellum` polarity shifts (`§02`, `§04`, `§05`, `§06`, `§08`). |
| **Macro (Airy)** | `--space-macro-airy` | `clamp(4rem, 2.8rem + 3.5vw, 6rem)` (`64–96px`) | Primary narrative anchor chapters (`§01 Cohort`, `§03 Arena`, `§09 Methods`). |
| **Outer Page Gutters** | `max-w-[1280px] px-4 sm:px-6 lg:px-8` | `16px` mobile / `24px` tablet / `32px` desktop | Verified `0` overflow `320px`–`2560px`; `1280×720` Hero keeps headline, CTA, `Fig. 01`, and all 4 KPI numbers cleanly above the fold. |

---

## 3. Color Architecture, OKLCH Temperature & Dual-Encoding

Single source of truth: CSS variables in `web/src/app/globals.css` mirrored programmatically in `web/src/lib/tokens.ts`. **Never hardcode raw hex codes inside components.**

- **Palette Rationale (Rejected Clichés):** Rejected cold SaaS snow/cobalt (`#f7f8fa` + `#0369a1` legacy draft), boilerplate Tailwind indigo/violet/flat-grey, and hyper-saturated neon accents. Every screen neutral shares a **perceptually unified warm archival stone hue axis (`OKLCH H = 82°–90°`)** paired with print-calibrated mid-dark lithographic data inks (`OKLCH L = 0.416–0.540`).
- **Role Distribution:** `~65%` calm archival paper/vellum canvas, `~29%` structural plates/rules/warm obsidian typography, `~6%` semantic data inks & focal accents.

### Monohue Warm-Stone Neutral Scale (`OKLCH H = 82°–90°`)
| Token | Hex | OKLCH `(L, C, H)` | Role |
|---|---|---|---|
| `--surface` | `#fbf9f4` | `(0.982, 0.007, 89°)` | Elevated archival plate (`Card`, `FigurePlate`, mounted SVG mat) |
| `--surface-chart` | `#f7f4ec` | `(0.967, 0.011, 90°)` | Inset plot ground & Warm Parchment Thesis Plate (`#verdict`) |
| `--bg` | `#f5f2eb` | `(0.962, 0.010, 87°)` | Primary archival folio ground (`SectionBand tone="paper"`) |
| `--bg-band` | `#ede8dc` | `(0.932, 0.017, 88°)` | Full-bleed tonal chapter ground (`SectionBand tone="vellum"`) |
| `--bg-2` | `#e7e1d3` | `(0.911, 0.020, 88°)` | Control tracks (`Segmented`, bar tracks, figure header wash) |
| `--line` / `--line-strong` | `#d6cebe` / `#b0a693` | `(0.853, 0.023, 85°)` / `(0.728, 0.029, 84°)` | Hairline & active rules |
| `--ink-3` / `--ink-2` / `--ink` | `#5d584f` / `#44413b` / `#171614` | `(0.462..0.201, 0.016..0.004, 82–85°)` | Muted (`>= 5.5:1`), body (`>= 9.2:1`), primary ink (`>= 16:1`) |

### Inverted Dark Surfaces & Print Re-Scoping
| Token | Screen Hex | Print Hex (`@media print`) | Role |
|---|---|---|---|
| `--ink-bg` / `--ink-surface` / `--ink-surface-2` | `#171614` / `#1f1e1a` / `#2a2823` | `#ffffff` / `#f7f7f7` / `#e5e5e5` | Climax banner, `#verdict` takeaway, footer, JSON/citation specs, toasts |
| `--ink-fg` / `--ink-fg-2` / `--ink-fg-muted` | `#f5f2eb` / `#dbd5c9` / `#aca598` | `#111111` / `#333333` / `#555555` | Dark-surface text hierarchy |
| `--ink-accent-emerald` / `blue` / `amber` / `crimson` / `orange` | `#6cd3a8` / `#90baf7` / `#f2c679` / `#e46c60` / `#e6895b` | `#196b4d` / `#224a8a` / `#945c07` / `#b83227` / `#b5471a` | Syntax tokens, dark-plate bars, `DARK_MODEL_INK` pips |

### Lithographic Data Inks & Mandatory Color-Blindness Dual-Encoding
| Series / Domain | Token | Hex | OKLCH `(L, C, H)` | Stroke Dash | Point Marker |
|---|---|---|---|---|---|
| Outcome: Graduate | `--graduate` | `#196b4d` | `(0.472, 0.091, 164°)` | Solid | Circle (`<circle>`) |
| Outcome: Dropout | `--dropout` | `#b83227` | `(0.522, 0.173, 29°)` | `"7 3"` | Square (`<rect>`) |
| Outcome: Still enrolled | `--enrolled` | `#945c07` | `(0.525, 0.113, 68°)` | `"2.5 2.5"` | Diamond (`<polygon>`) |
| Tradeoff: Recall / Precision / F1 | `--dropout` / `--graduate` / `--catboost` | `#b83227` / `#196b4d` / `#224a8a` | n/a | Solid / `"7 3"` / `"2.5 2.5"` | Circle / Square / Diamond |
| Model: CatBoost / XGBoost / LightGBM | `--catboost` / `--xgboost` / `--lightgbm` | `#224a8a` / `#b5471a` / `#116f75` | `(0.416..0.540)` | Active solid vs ghost `"4 4"` | Direct labels |
| Engineered Velocity | `--engineered` | `#6b3465` | `(0.416, 0.103, 331°)` | n/a | `Ratio` badge |

---

## 4. Typography Pairing, Micro-Text Spacing & Multi-Axis Hierarchy

**Strict 2-Font Architecture:**
1. **`Newsreader` (`--font-display`, weights `400/500/600` normal + true italic, `font-optical-sizing: auto`):** Literary serif authority for display headlines, editorial italic accents, and sculptural KPI figures. Never synthesize faux-bold (`>= 700`).
2. **`Geist` (`--font-sans` & `--font-mono`, variable `100–900`):** Crisp neo-grotesque for prose, UI controls, and tabular data (`font-variant-numeric: tabular-nums`, `cv02/03/04/11`). **Zero monospace/typewriter fonts.**

**Micro-Typographic Rules:** `font-kerning: normal` globally on `html` & `.font-display`; subtle `+0.015em` `word-spacing` (`.font-display-tight`) compensates for negative display tracking; uppercase eyebrows harmonized strictly to `+0.085em`–`+0.095em` (`0` over-tracked labels `>0.115em`); comfortable prose measure `52–65ch`; non-breaking spaces (`\u00A0`) inside publication units (`Vol.\u00A08`, `No.\u00A06`, `N\u00A0=\u00A04,424`); **zero em-dashes (`—`) anywhere in UI copy, figure/table headers, aria-labels, metadata, or browser tab `<title>`**: use `|` for title/header/label/caveat separators and clean natural punctuation (`;`, `:`, `,`, parentheses) in prose (preserving en-dash `–` strictly for numeric ranges like `7323–7354` and `−` for math minus signs).

| Role | Font Family | Fluid Size (`clamp`) | Leading | Weight | Tracking / Case | Tone |
|---|---|---|---|---|---|---|
| **Hero Display (`H1`)** | `Newsreader` | `--text-hero`: `clamp(2.4rem, 1.75rem + 2.55vw, 4.05rem)` (`38–65px`) | `1.03` | `400` (+ *italic*) | `-0.026em` · `+0.015em` word | `--ink` |
| **Chapter `H2`** | `Newsreader` | `--text-h2`: `clamp(1.9rem, 1.35rem + 1.8vw, 2.85rem)` (`30–46px`) | `1.08` | `400` | `-0.022em` · `+0.015em` word | `--ink` |
| **Plate / Thesis `H3`** | `Newsreader` | `1.5rem`–`2.2rem` (`24–35px`) | `1.10–1.20` | `400` (+ *italic*) | `-0.015em` to `-0.02em` | `--ink` |
| **Compact Card `H3`** | `Newsreader` | `1.25rem` (`20px`) | `1.30–1.40` | `400–500` | `0em` | `--ink` |
| **Deck / Primary Body** | `Geist` | `15–16px` (`0.9375–1rem`) | `1.64` | `400` | `0em` (`52–65ch` measure) | `--ink-2` |
| **Card Body / Controls** | `Geist` | `12–14px` | `1.40–1.63` | `400–500` | `0em` | `--ink-2` / `--ink` |
| **Eyebrows & Table Headers** | `Geist` (`tnum`) | `11px` floor | `1.40–1.50` | `500–600` | `+0.085em`–`+0.095em` `UPPER` | `--ink-3` / `--ink` |
| **KPI Numerals** | `Newsreader` (`tnum`) | `30–60px` | `1.00–1.20` | `400` | `-0.02em` | Semantic ink / `--ink` |

---

## 5. Consistency vs. Dynamics Blueprint & Intentional Exception Registry

- **Locked Spine (Never Break):** Monohue warm-stone neutral temperature, 2-font voice, `1280px` grid spine, WCAG AA contrast (`0` fails), `44px` mobile UI hit targets, semantic color meanings, WAI-ARIA keyboard/screen-reader contracts, GPU-composited `scaleX` bars, `@container`/`subgrid`/logical CSS, and A4 print fidelity.
- **Approved Pulse (Dynamics):** Scale tension (`65px` serif vs. `11px` tracked metadata), 3-tier macro rhythm (`airy` / `balanced` / `tight`), alternating `paper` ↔ `vellum` long-chapter cues, dark archival focal punctuations (`#verdict` takeaway & `§08 Playbook` climax), and asymmetric spreads (`5/7`, `7/5`, `1.15/1`).

### Intentional Exception Registry (Do NOT Flatten!)
Every entry below passed the 4-point *Art Direction vs. Bug* Litmus Test (Explicit Purpose, Bounded Blast Radius, >=2 Harmonic Anchors, Documented Intent):

| # | Component / Selector | Rule Intentionally Broken | Exact Reason | Anchor Traits Preserved | Do-Not-Flatten Warning |
|---|---|---|---|---|---|
| **E1** | `Hero` (`hero.tsx` `#top` `h1` & spread) | Bespoke `--text-hero` (`4.05rem`), `1.03` leading, tightened `1280×720` fold spacing | Keeps headline, CTAs, `Fig. 01`, and all 4 KPI values above the fold on short `1280×720` laptops while giving front-page authority | `1280px` grid, `Newsreader` + `Geist`, warm paper ground, `double-rule` masthead | Do not swap `h1` to `--text-h2` or inflate hero top padding (`>32px`) |
| **E2** | `Verdict` (`arena.tsx` `#verdict`) | Warm parchment ground (`bg-surface-chart`) + `double-rule` + mounted `bg-surface` forest plot + inverted dark `Callout tone="dark"` | Breaks 5-plate white monotony in `§03 Arena` (`3.49vh`) and visually elevates the study's central statistical conclusion | Warm-stone tokens, `Newsreader` italic voice, `double-rule`, `--ink-*` print inversion | Do not revert `#verdict` to a plain white card or lighten its dark takeaway callout |
| **E3** | `Playbook` Climax (`playbook.tsx` `.ink-climax`) | Full-width dark obsidian surface (`--ink-bg`) inside light monograph | Emotional visual peak highlighting `87.0%` Tier 1–3 dropout capture before closing | Warm obsidian `#171614` (`H=85°`), `Newsreader` numeral, print token re-scoping | Do not invert back to white on screen or remove `.ink-climax` specular top hairline |
| **E4** | Dense Analytical Grids (`CorrelationHeatmap`, `Confusion`, SVG axes) | Compact `9.5–11px` tabular labels and tight square cell matrix | Enables full 12×12 matrix & multi-series curves to scan coherently without distortion | `Geist` `tnum`, lithographic semantic inks, 2D keyboard navigation | Do not force `15px` prose spacing into matrix cells or drop `<9.5px` floor |
| **E5** | Bibliography Inline DOI Links (`stack.tsx`, `hero.tsx`, `marquee.tsx`) | `24–26px` vertical height on mobile instead of `44px` button height | Prevents doubling height of 40-reference reading lists while satisfying WCAG 2.2 AA `24×24px` target spacing | `--catboost` link ink, `[overflow-wrap:anywhere]`, `(opens in new tab)` SR cue | Do not inflate inline bibliography links to `44px` tall buttons |
| **E6** | Edge-Flush Plate Controls (`Hero` legend, `Students` rail, `not-found` links) | `outline-offset: -2px` inset focus ring instead of global `+2px` outset | Prevents `overflow-hidden` plates from slicing `:focus-visible` outlines | Exact `2px solid var(--catboost)` focus color & contrast | Do not strip `focus-visible:outline-offset-[-2px]` |
| **E7** | Broadsheet Erratum 404 & Colophon Footer (`not-found.tsx`, `footer.tsx`) | Expressive editorial italic headlines and inverted colophon closing | Bookends normal and error journeys with unmistakable monograph craft | Identical `Nav`/`Footer` shell, `1280px` spine, `Newsreader` + `Geist` | Do not replace with generic centered utility error cards |

---

## 6. Modern Platform, Pointer, Screen-Reader & Print Contracts

- **Modern CSS:** `@container` (`Simulator` ratios, `Students` dossier), CSS `subgrid` (`Playbook` & `Arena` cards, `0px` baseline spread), `.figure-frame:has(:focus-visible)`, full CSS logical utilities (`ps/pe/ms/me/border-s/border-e/rounded-e/end/text-start/text-end`).
- **Real-World Pointer, Glare & Low-GPU:** `.reveal-on-fine-hover` (`@media (hover: hover) and (pointer: fine)`), touch-safe `onPointerEnter`, `@media (prefers-reduced-transparency: reduce)` solid `Nav`, GPU `transform: scaleX(...)` bars (`0` layout transitions), `FlowCanvas` `IntersectionObserver` + `visibilitychange` + local `redrawRef`, `scroll-padding-top: 4.5rem`, `overscroll-contain` on overlays.
- **Screen Reader & Print:** `<caption className="sr-only">` + `scope="col"/"row"` on all 5 data tables; `rel="noopener noreferrer"` + `(opens in new tab)` on all external links; `aria-live="polite"` on `Drivers`, `Stack`, `Radar`, and `Toast`; WAI-ARIA 1.2 Combobox on `CommandPalette`; `@media (forced-colors: active)`; `@media print` hides ONLY `body > header` + `.print-hide`, welds `main header` (`break-inside: avoid; break-after: avoid`), re-scopes `--ink-*`, inverts dark CTA links, and compacts wide heatmaps via `.print-compact-matrix`.
