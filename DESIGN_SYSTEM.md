# Beacon Design System

Authoritative living design architecture for **Beacon** (`web/` | Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS v4.3.3, Motion 15, D3), the interactive research companion to Djuanda & Arifudin (*Journal of Information Systems and Informatics*, Vol.&nbsp;8, No.&nbsp;6, pp.&nbsp;7323–7354, Dec 2026, `doi:10.63158/journalisi.v8i6.1963`). For pre-release verification, run [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md).

---

## 1. Aesthetic Thesis, Archetype & Storyboard Pacing

- **Archetype:** Dual-audience Interactive Scientific Monograph & Empirical Benchmark Showcase (editorial reading comfort + researcher-grade interactive data plates).
- **Aesthetic Thesis:** *Warm archival print precision meets restrained interactive engineering.* Inspired by Stripe Press, NYT Graphics, Distill.pub, and Linear: flat tactile cotton-paper and warm-vellum surfaces separated by double ink rules, hairline grids, and lithographic data inks where empirical findings always outrank UI chrome.

---

## 2. 4-Tier Spatial Architecture, Fluid Scaling & Gestalt Geometry

Single spatial grammar in `web/src/app/globals.css`: **Nano clearance < Micro anatomy < Meso card padding (`<=` sibling gutter) < Macro fluid chapter bands**.

| Tier | Token / Scale | Value | Role & Gestalt Ratio Rule |
|---|---|---|---|
| **Tier 0: Nano** | `--space-nano-1` / `--space-nano-2` | `2px` / `4px` | Focus-ring offset (`2px`), double-rule seam (`3px`/`1px`), hairline link underline offset (`0.2em` / `1px` thickness), tight optical clearance. |
| **Tier 1: Micro** | `--space-micro-1` / `--space-micro-2` | `6px` / `8px` (`gap-1.5`, `gap-2`) | Eyebrow-to-heading inner bond, chip/badge clusters, button icon-to-label clearance (`6–8px`), slider label-to-track bond (`14px` desktop). |
| **Tier 2: Meso** | `--space-meso-1` / `--space-meso-2` | `20px` / `24px` (`gap-5`, `space-y-6`) | **Monotonic Gap Ladder enforced (`0` violations):** sibling card grids (`Arena` 3-model, `Playbook` 4-tier, `Simulator` panels) pair `20px` (`p-5`) internal card padding with `20px` (`gap-5`) sibling gutters (`childPad <= siblingGap`). `Simulator` slider form rows maintain `1:3.07` Gestalt bonding (`14px` label-to-track vs. `43px` track-to-next-label). |
| **Tier 3: Macro (Tight)** | `--space-macro-tight` | `clamp(3rem, 2.2rem + 2.5vw, 4.5rem)` (`48–72px`) | High-velocity proof bridges across tonal shifts (`§07 Ablation`). |
| **Tier 3: Macro (Balanced)** | `--space-macro-balanced` | `clamp(3.5rem, 2.5rem + 3vw, 5rem)` (`56–80px`) | Mid-act interactive chapters separated by `paper ↔ vellum` polarity shifts (`§02`, `§04`, `§05`, `§06`, `§08`). |
| **Tier 3: Macro (Airy)** | `--space-macro-airy` | `clamp(4rem, 2.8rem + 3.5vw, 6rem)` (`64–96px`) | Primary narrative anchor chapters (`§01 Cohort`, `§03 Arena`, `§09 Methods`). |
| **Page Spine & Fold** | `max-w-[1280px] px-4 sm:px-6 lg:px-8` | `16px` mobile / `24px` tablet / `32px` desktop | Verified `0` horizontal overflow `320px`–`2560px`; `1280×720` Hero frames headline, CTAs, `Fig. 01`, and all 4 KPI values cleanly above the fold (`kpiBottom: 707px`); `390×844` Hero compacts to `1,303px` via 2×2 KPI ledger with zero label truncation even at `320px`. |

---

## 3. Color Alchemy, Native OKLCH Ramps & Dual-Encoding

Single source of truth: CSS variables in `web/src/app/globals.css` (hex fallbacks + progressive `@supports (color: oklch(...))` native perceptual tokens) mirrored programmatically in `web/src/lib/tokens.ts`. **Never hardcode raw hex codes inside TSX components.**

### Palette Tournament Record (Pass 6.5)
- **Winner (Direction A: Archival Stone & Lithograph):** Monohue warm-stone neutral spine (`OKLCH H = 82°–90°`, natural chroma taper `0.004–0.029`) + print-calibrated mid-dark lithographic data inks (`L = 0.416–0.540`) + obsidian climax punctuations (`#171614`) + `in oklch` gradient interpolation (`.beacon-spectrum-gradient`). Role balance: `~65%` paper/vellum canvas, `~29%` structural plates/rules/warm obsidian ink, `~6%` semantic data inks.
- **Rejected (Direction B: Mineral Chalk & Botanical Pine):** Cool `#f6f7f5` + pine `#144a3c` + copper `#a84a22` shifts temperature toward cool lifestyle editorial and disrupts the established Prussian-blue / burnt-ochre / teal model triad.
- **Rejected (Direction C: Sepia Parchment & Vermilion):** Heavy `#f2eadc` sepia reduces daytime projector legibility and collides vermilion brand accent with reserved `Dropout` alarm crimson.

### Monohue Warm-Stone Neutral Scale (`@supports (color: oklch(...))` + Hex Fallback)
| Token | Hex Fallback | Native OKLCH `(L, C, H)` | Role |
|---|---|---|---|
| `--surface` | `#fbf9f4` | `oklch(0.982 0.007 89)` | Elevated archival plate (`Card`, `FigurePlate`, mounted SVG mat) |
| `--surface-chart` | `#f7f4ec` | `oklch(0.967 0.011 90)` | Inset plot ground & Warm Parchment Thesis Plate (`#verdict`) |
| `--bg` | `#f5f2eb` | `oklch(0.962 0.010 87)` | Primary archival folio ground (`SectionBand tone="paper"`) |
| `--bg-band` | `#ede8dc` | `oklch(0.932 0.017 88)` | Full-bleed tonal chapter ground (`SectionBand tone="vellum"`) |
| `--bg-2` | `#e7e1d3` | `oklch(0.911 0.020 88)` | Control tracks (`Segmented`, bar tracks, figure header wash) |
| `--line` / `--line-strong` | `#d6cebe` / `#b0a693` | `oklch(0.853 0.023 85)` / `oklch(0.728 0.029 84)` | Hairline & active rules |
| `--ink-3` / `--ink-2` / `--ink` | `#5d584f` / `#44413b` / `#171614` | `oklch(0.462..0.201 0.016..0.004 82–85)` | Muted (`>= 5.5:1`), body (`>= 9.2:1`), primary ink (`>= 16:1`) |

### Canonical 3-Tier Surface Washes (Zero Ad-Hoc Opacity Drift)
- **Subtle Wash (`bg-bg-2/45`):** Figure/table header bands, hover states, empty-state recessed ground, case rail ground.
- **Active Wash (`bg-bg-2/80`):** Selected legend cells, active table rows, expanded signal rows, segmented switch tracks.
- **Inset Wash (`bg-bg/70`):** Readout ribbons, summary callout cells, and nested readout boxes inside plates (`bg-surface/80` for subtle light-plate hover lift).

### Inverted Dark Surfaces & Print Re-Scoping
| Token | Screen Hex / OKLCH | Print Hex (`@media print`) | Role |
|---|---|---|---|
| `--ink-bg` / `--ink-surface` / `--ink-surface-2` | `#171614` (`0.201`) / `#1f1e1a` (`0.236`) / `#2a2823` (`0.278`) | `#ffffff` / `#f7f7f7` / `#e5e5e5` | Climax banner, `#verdict` takeaway, footer, JSON/citation specs, toasts |
| `--ink-fg` / `--ink-fg-2` / `--ink-fg-muted` | `#f5f2eb` / `#dbd5c9` / `#aca598` | `#111111` / `#333333` / `#555555` | Dark-surface text hierarchy (with `+0.008em` halation tracking on dark `<p>`; JSON line numbers `>= 85%` muted ink for WCAG AA+) |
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

**Contrast Verification:** True canvas-resolved OKLCH-to-sRGB audit verified **`0 / 956`** WCAG 2.2 AA+ failures across all light, tinted, and dark surfaces.

---

## 4. Font Pairing, OpenType Physics & Multi-Axis Hierarchy Matrix

**Strict 2-Font Architecture (Optical Bridge: compatible crisp apertures & generous x-height balance):**
1. **`Newsreader` (`--font-display`, weights `400/500/600` normal + true italic, `font-optical-sizing: auto`):** Literary serif authority for display headlines, editorial italic accents, and sculptural KPI figures.
2. **`Geist` (`--font-sans` & `--font-mono`, variable `100–900`):** Crisp neo-grotesque for prose, UI controls, and tabular data (`font-variant-numeric: tabular-nums`, `cv02/03/04/11`). **Zero monospace/typewriter fonts.**

**OpenType & Micro-Typographic Physics:**
- `font-synthesis: none` on `html` (zero browser faux-bold or faux-italic synthesis).
- `font-kerning: normal` globally; `.font-display-tight` adds `+0.015em` `word-spacing` to compensate for tight display tracking.
- `p { text-wrap: pretty; }` globally in `@layer base` + `text-wrap: balance` on multi-line display headings.
- `a { text-decoration-thickness: 1px; text-underline-offset: 0.2em; }` for archival hairline link underlines.
- Dark-polarity halation compensation: `.bg-ink-bg p, .bg-ink-surface p, footer p { letter-spacing: 0.008em; }`.
- **2-step uppercase tracking lock:** `--track-micro: 0.07em` (table headers, card sub-labels, category tags) and `--track-eyebrow: 0.09em` (section kickers, figure plates; **`0`** over-tracked labels `>0.10em` and **`0`** zero-tracked uppercase micro-labels).
- **Heading Anchor Law:** Space above every heading meaningfully exceeds space below (`>= 2.0:1`; e.g., `14px / 6px = 2.33:1` across `#boundaries` and `#publication`).
- **Zero em-dash (`—`) punctuation lock:** Zero em-dashes in UI copy, figure/table headers, aria-labels, Markdown exports, or browser tab `<title>`. Use `|` for title/header/label/caveat separators and natural punctuation (`;`, `:`, `,`) in prose (preserve en-dash `–` strictly for numeric ranges like `7323–7354` and `−` for math minus signs). Non-breaking spaces (`\u00A0`) lock short publication units (`Vol.\u00A08`, `No.\u00A06`, `N\u00A0=\u00A04,424`).
- **Mobile iOS Auto-Zoom Prevention:** All text inputs & selects (`SearchInput`, `CommandPalette`, `Students` compare select) render at `16px` (`text-base`) below `640px` and compact sizes on `sm:+` (`0` inputs `< 16px` on mobile).

| Role | Family | Fluid Size (`clamp` / Scale) | Leading | Weight | Tracking / Case | Tone |
|---|---|---|---|---|---|---|
| **Hero Display (`H1`)** | `Newsreader` | `--text-hero`: `clamp(2.15rem, 1.48rem + 2.85vw, 4.05rem)` (`34.4–64.8px`, `1.42×` over H2) | `1.03` | `400` (+ *italic*) | `-0.026em` · `+0.015em` word | `--ink` |
| **Chapter `H2`** | `Newsreader` | `--text-h2`: `clamp(1.65rem, 1.18rem + 1.85vw, 2.85rem)` (`26.4–45.6px`) | `1.08` | `400` | `-0.022em` · `+0.015em` word | `--ink` |
| **Plate / Thesis `H3`** | `Newsreader` | `--text-h3` / `1.5–2.2rem` (`24–35px`) | `1.10–1.20` | `400` (+ *italic*) | `-0.015em` to `-0.02em` | `--ink` |
| **Nested Card / Modal `H3`** | `Newsreader` | `1.25rem` (`20px`, subordinated well below page `H2`) | `1.30–1.40` | `400–500` | `0em` | `--ink` |
| **Deck / Primary Prose** | `Geist` | `15–16px` (`0.9375–1rem`, `52–65ch` measure) | `1.64` | `400` | `0em` (`+0.008em` on dark) | `--ink-2` / `--ink-fg-2` |
| **Card Body / Controls** | `Geist` | `12–14px` (`16px` on mobile `<input>`/`<select>`) | `1.40–1.63` | `400–500` | `0em` | `--ink-2` / `--ink` |
| **Micro-Labels & Table Headers** | `Geist` (`tnum`) | `11px` floor | `1.40–1.50` | `500–600` | `+0.07em`–`+0.095em` `UPPER` | `--ink-3` / `--ink` |
| **KPI Numerals** | `Newsreader` (`tnum`) | `24–60px` | `1.00–1.20` | `400` | `-0.02em` | Semantic ink / `--ink` |

---

## 5. Surface Taxonomy, Dynamics Blueprint & Intentional Exception Registry

- **Surface Taxonomy (Max nested border depth = `2`, `0` 3-deep box-soup hotspots):**
  1. *Open Canvas* (`--bg` / `--bg-band`): Editorial headings, decks, and footnotes.
  2. *Single Hairline / Double Rule* (`border-line`, `.double-rule`): Broadsheet openers, ruled 4-column Hero KPI ledger, bibliography rows.
  3. *Tonal Recess* (`bg-surface-chart`, `bg-bg/70`, `bg-bg-2/45`): Plot mats, readout strips, figure header bands.
  4. *Subtle Bordered Elevation* (`.card`, `.figure-frame`): Interactive model cards, empirical tier cards, and primary figure plates.
  5. *Full Polarity Flip* (`--ink-bg`): Used strictly 3 bounded times (`#verdict` takeaway, `§08` `.ink-climax`, `Footer` colophon) for decisive narrative punctuation.
- **Exception Budget Compliance:** Exactly **7 bounded exceptions (`EX-01`–`EX-07`)**, representing **`~8%`** of visual surface decisions (comfortably inside the `10–15%` Exception Budget), every one tagged inline in code via `/* exception: EX-0# | ... */` (`13` tag sites).

### Intentional Exception Registry (Do NOT Flatten!)
| ID | Target / Selector | Rule Intentionally Broken | Exact Purpose | Preserved Anchors (`>= 2`) | Blast Radius | Do-Not-Flatten Note |
|---|---|---|---|---|---|---|
| **EX-01** | `Hero` (`hero.tsx`, `globals.css` `--text-hero`) | Bespoke fluid `34.4–64.8px` display lockup & `1280×720` fold spacing | Keeps headline, CTAs, `Fig. 01`, and all 4 KPIs above `720px` laptop fold while delivering front-page authority | `1280px` spine, `Newsreader` + `Geist`, warm paper ground, `double-rule` | `#top` Hero only | Do not swap `h1` to `--text-h2` or inflate hero top padding (`>32px`) |
| **EX-02** | `Verdict` (`arena.tsx` `#verdict`) | Warm parchment ground (`bg-surface-chart`), `double-rule`, mounted `bg-surface` SVG mat, dark takeaway callout | Breaks 5-plate white monotony in `§03 Arena` (`3.46vh`) and spotlights the study's central statistical verdict | Warm-stone OKLCH tokens, `Newsreader` italic voice, `double-rule`, `--ink-*` print inversion | `#verdict` plate only | Do not revert `#verdict` to plain white or lighten its dark takeaway callout |
| **EX-03** | `Playbook` Climax (`playbook.tsx` `.ink-climax`) | Full-width inverted obsidian surface (`--ink-bg`) inside light monograph | Emotional focal peak highlighting `87.0%` Tier 1–3 dropout capture before closing | Warm obsidian `oklch(0.201 0.004 85)`, `Newsreader` numeral, print token re-scoping | `§08` climax banner only | Do not invert back to white on screen or remove `.ink-climax` top specular hairline |
| **EX-04** | Dense Analytical Matrices (`drivers.tsx`, `arena.tsx`, `signal-curves.tsx`) | Compact `9.5–11px` tabular labels and tight square cell matrix | Allows full 12×12 Pearson matrix, 3×3 confusion grid, and multi-series curves to scan coherently without distortion | `Geist` `tnum`, lithographic semantic inks, 2D keyboard navigation | Analytical matrices & SVG plots | Do not force `15px` prose spacing into matrix cells or drop `<9.5px` floor |
| **EX-05** | Inline DOI Links (`stack.tsx`, `hero.tsx`, `marquee.tsx`) | `24px` (`min-h-6`) vertical target height instead of `44px` button height | Prevents doubling height of 40-reference reading lists while meeting WCAG 2.2 AA `24×24px` target spacing | `--catboost` link ink, hairline underline, `[overflow-wrap:anywhere]`, `(opens in new tab)` SR cue | Inline DOI links only | Do not inflate inline bibliography links to `44px` tall buttons |
| **EX-06** | Edge-Flush Plate Controls (`hero.tsx`, `students.tsx`, `not-found.tsx`) | `focus-visible:outline-offset-[-2px]` inset focus ring instead of global `+2px` outset | Prevents `overflow-hidden` plates from clipping `:focus-visible` outlines | Exact `2px solid var(--catboost)` focus color & contrast | Edge-flush plate buttons/links | Do not strip `focus-visible:outline-offset-[-2px]` |
| **EX-07** | Broadsheet Erratum 404 & Colophon Footer (`not-found.tsx`, `footer.tsx`) | Expressive editorial italic headline and inverted dark colophon closing | Bookends normal and error journeys with unmistakable monograph craft | Identical `Nav`/`Footer` shell, `1280px` spine, `Newsreader` + `Geist`, `+0.008em` dark copy tracking | `/404` & `<footer>` only | Do not replace with generic centered utility error cards |

---

## 6. Modern Platform, Pointer, Screen-Reader & Print Contracts

- **Modern CSS:** `@supports (color: oklch(...))` neutral ramps, `@supports (background: linear-gradient(in oklch ...))` `.beacon-spectrum-gradient`, `@container` (`Simulator` ratios, `Students` dossier), CSS `subgrid` (`Playbook` & `Arena` cards, `0px` baseline spread), `.figure-frame:has(:focus-visible)`, full CSS logical utilities (`ps/pe/ms/me/border-s/border-e/rounded-e/end/text-start/text-end`).
- **Real-World Pointer, Glare & Low-GPU:** `.reveal-on-fine-hover` (`@media (hover: hover) and (pointer: fine)`), touch-safe `onPointerEnter`, `@media (prefers-reduced-transparency: reduce)` solid `Nav`, GPU `transform: scaleX(...)` bars across all bar charts including `Table 02` (`0` layout-thrashing width transitions), `FlowCanvas` `IntersectionObserver` + `visibilitychange` + local `redrawRef`, `scroll-padding-top: 4.5rem`, `overscroll-contain` on overlays.
- **Screen Reader & Print:** `<caption className="sr-only">` + `scope="col"/"row"` on all 5 data tables; `rel="noopener noreferrer"` + `(opens in new tab)` on all external links; `aria-live="polite"` on `Drivers`, `Stack`, `Radar`, and `Toast`; WAI-ARIA 1.2 Combobox on `CommandPalette`; `@media (forced-colors: active)`; `@media print` hides ONLY `body > header` + `.print-hide`, welds `main header` (`break-inside: avoid; break-after: avoid`), re-scopes `--ink-*`, inverts dark CTA links, and compacts wide heatmaps via `.print-compact-matrix`.

---

## 7. Anti-Slop Tag, Micro-Text & Visual Encoding Policy (Pass 7+)

- **Approved Passive `<Badge>` Uses (Scarcity Law):** Reserved strictly for (1) live dynamic states (`Observed: Outcome`, `0/3 missed`, `+4.73 pts` ablation delta, `Pinned`/`Inspect`, `Loaded: H-XXXX`), (2) sparse exception flags (`Ratio` marking only the 5 engineered predictors out of 41), and (3) a single authoritative provenance seal (`Published · Version of Record`).
- **Passive vs. Interactive Visual Split (Zero False Affordances):**
  - *Interactive controls (`Button`, `FilterChip`, `Segmented`):* Visible border (`border-line-strong` / `border-ink`), `rounded-sm`, surface fill or solid ink fill, `cursor-pointer`, and `.tactile-press`.
  - *Passive semantic tags (`Badge`):* Borderless soft tint (`rounded-xs border border-transparent bg-*/[0.08–0.09]`), preserving Windows High Contrast `forced-colors` frames without ever mimicking clickable buttons (`0` false-affordance badges).
- **Explicitly Banned AI-Slop Patterns:**
  - Never stamp identical status pills onto 100% of sibling cards (hoist shared conclusions like `All three pairs retain H₀` once above the grid).
  - Never wrap key-value spec lists (e.g., runtime versions) in button-like chips; use structured hairline `<dl>` spec rows instead.
  - Never add decorative non-data status dots before section kickers, strip headers, or colophons, nor append redundant `· interactive` suffixes to section eyebrows.
  - Never repeat interaction hints (`Hover to isolate`, `Click to inspect`, `Click any dot`) across header + caption + button in the same plate, or echo section `folio` facts verbatim in the adjacent `lead`.

| Replaced Slop Pattern | Preferred Alternative Encoding |
|---|---|
| Runtime version chip clouds (`8` bordered badges) | Aligned 2-column hairline `<dl>` spec table (`stack.tsx`) |
| `Retain H₀` stamped on 100% of sibling McNemar cards | Hoisted once in lead + quiet tabular `p = 0.XXXX` per pair header (`arena.tsx`) |
| `Peak` bordered badge nested inside clickable bar button | Quiet unboxed inline model-ink micro-label `· Peak` (`arena.tsx`) |
| `{pct}% similarity` boxed pill beside outcome status | Plain tabular inline sequence `· {pct}% match` (`simulator.tsx`) |
| `Click to inspect` / `Linked filter` meta strings | Concrete scope facts: `5 row-wise ratios` / `100-student unit grid` (`lab.tsx`, `cohort.tsx`) |

---

## 8. Architectural DNA, Ownable Brand Signature & Visual Craft (Pass 8+)

### Ownable Domain Motif: Archival Broadsheet Specimen Grammar
- **Winner:** Data-honest 3-bar `<BeaconMark />` (`web/src/components/ui/beacon-mark.tsx`, encoding the exact `49.9% Graduate / 17.9% Enrolled / 32.1% Dropout` cohort mix across `icon.svg`, `Nav`, `Footer` colophon, `error.tsx`, and `opengraph-image.tsx`) + archival `.double-rule` chapter mastheads + whisper-quiet `7px` `.plate-ticks` registration crops reserved strictly for the **3 centerpiece plates** (`Fig. 01`, `#verdict`, `/404` Suggested Destinations; `~10%` visual presence).
- **Rejected Motifs:** (B) Dotted blueprint coordinate grids behind prose (generic SaaS dev-tool clone, lowers reading calm); (C) Ornamental serif drop-caps & fleurons (novelistic rather than empirical research, harms mobile scanability).

### Contextual Material Radius Matrix
| Component Role | Radius | Material Rationale |
|---|---|---|
| Engraved statistical plates (`.figure-frame`, `<canvas>` mats) | **`0px`** | Sharp square-cut archival paper folios distinct from clickable chrome |
| Interactive cards, controls & inputs (`.card`, `Button`, `FilterChip`, `SearchInput`) | **`2px` (`rounded-sm`)** | Subtle tactile easing signaling interactive affordance |
| Passive semantic highlight tags (`Badge`) & color swatches | **`1px` (`rounded-xs`)** | Quiet borderless editorial ink marks (`0` false affordances) |
| Elevated floating overlays (`CommandPalette` modal) | **`4px` (`rounded-md`)** | Distinct floating modal plane above canvas |

### Iconography, Inline SVG & Earned Tactile Craft
- **Icon Discipline:** Zero `Sparkles` or AI cliché icons; zero repetitive mini bordered icon boxes in lists (`CommandPalette` uses bare `1.75`-stroke `lucide-react` icons aligned on baseline).
- **Bespoke Token-Bound SVGs (`beacon-mark.tsx`):** `<BeaconMark />` (light & dark variants), `<EmptyPlateMark />` (unfilled 3-bar plate replacing `SearchX`-in-a-box in `EmptyState`), and `<MissingFolioMark />` (indexed monograph leaves with dashed uncatalogued center leaf on `/404`), all `aria-hidden="true"` and strictly bound to semantic CSS tokens.
- **Earned Tactile Signature (Reduced-Motion Safe):** `.editorial-rule-hover` (`globals.css`) glides a `2px` GPU `scaleX(0 → 1)` top ink rule on fine-pointer hover/focus-visible across the Hero 4-KPI ledger and Top-5 consensus signals strip, strictly guarded by `@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`.

---

## 9. Off-Site Touchpoints, Post-Action Closure & Scale-Proofing (Pass 10+)

- **SERP & Scholarly Indexing:** Concise 53-character `<title>` (`Beacon | Student Dropout & Academic Success Benchmark`), `alternates.canonical: "/"`, Highwire `citation_*` tags (`layout.tsx`), Schema.org `ScholarlyArticle` + UCI #697 `Dataset` JSON-LD (`page.tsx`), plus native `robots.ts` and `sitemap.ts`.
- **Social & Browser Chrome Touchpoints:** `1200×630` `opengraph-image.tsx` (brand-marked, balanced 2-line headline, safe padding), `180×180` solid-paper `apple-icon.tsx`, adaptive light/dark `icon.svg` (`@media (prefers-color-scheme: dark)`), `manifest.ts` (`theme_color: "#f5f2eb"`), and `openGraph.siteName` / `locale: "en_US"`.
- **Deep-Link & Post-Action Closure:** `Nav` listens to `hashchange` alongside scroll/resize so shared anchors (`/#verdict`, `/#publication`, `/#fig-05`) orient immediately; copy/download actions surface structured `Toast` feedback with next-step detail; `Simulator` preserves dismissible `Loaded: H-XXXX` context + `Reset` + `Open Student` return handoff.
- **Sloppy-Editor & Growth Resilience:** `SectionBand` sets `data-tone={tone}` paired with a CSS sibling rule (`section[data-tone="X"] + section[data-tone="X"] { border-top: 1px solid var(--line) }`) so reordering/deleting chapters never merges adjacent bands; optional fields (`folio`, `lead`, `title`, `meta`, `doi`, `digest`, `note`) collapse cleanly with zero stray `· ·` separators.
- **1-Page Contributor Summary:** See [`DESIGN_GUARDRAILS.md`](./DESIGN_GUARDRAILS.md).

---

## 10. `FIG. 01` Kinetic Architecture Spec (Pass 11+)

- **Winning Concept:** **Refracted Laminar Instrument** (`web/src/components/hero/flow-engine.ts` + `flow-canvas.tsx` + `hero.tsx`), strictly scoped to `#fig-01` with zero visual drift from Beacon's archival monograph identity.
- **Hybrid Rendering Stack:**
  1. *DPR-Capped `<canvas>` (`<= 2×`, `aria-hidden="true"`):* Renders mass-conserving $C^1$-continuous two-segment cubic Bezier ribbons, copperplate engraving strands, single-stroke silk-gradient filaments, right-edge outcome gauge bars, `SEM 2 GATE` aperture ticks & diamond fulcrum, and the fine-pointer geometric hairline caliper with pinpoint spline intersections. Always repaints synchronously inside `ResizeObserver` (`drawFrame(0)`) to eliminate 1-frame resize flicker and blank print captures.
  2. *Native DOM Instrument Overlay (`Geist` subpixel text):* Renders stage headers (`ENTRY · YEAR 1`, `SEM 2 GATE`, `OUTCOME`) and keyboard-accessible right-edge outcome buttons plumb-aligned to `tx + 13px`, guaranteeing infinite print DPI, zero SSR blank flash, and `0px` CLS (`430px` constant plate height across resting, hover, and locked states).
- **Mathematical & Physics Spine (`FLOW_PHYSICS`):**
  - *Mass-Conserving Strata:* The unified entering cohort (`N = 4,424`) partitions continuously without overlap by exact UCI `#697` shares (`49.93%` Graduate, `17.95%` Enrolled, `32.12%` Dropout) from `ENTRY` through the calibrated `SEM 2 GATE` aperture into right-edge gauges.
  - *Arc-Length LUT (`N = 84` ribbons / `64` filaments):* Precomputed on resize for `O(1)` constant-velocity sampling and `O(log N)` curvilinear ribbon-band hit-testing (`16px` cushion + `9px` magnetic hysteresis) and caliper intersection.
  - *Gate Physics & Optical Refraction:* Filaments slow by `-34%` (Gaussian trough `σ = 0.058`) crossing `sGate`, pulse a critically damped escapement micro-echo (`rate = 6.8/s`) on the gate diamond, and refract live along their own chord gradient from warm archival graphite (`rgb(88, 83, 74)`) into exact calibrated pine green (`#196b4d`), muted ochre (`#945c07`), or brick crimson (`#b83227`).
  - *Zero-Bounce Critically Damped Easing:* Act I arrival spans `1.38s` (`grid 0.00–0.28s`, `entry 0.12–0.76s`, `refraction 0.48–1.15s`, `gauge settle 0.72–1.38s`, instant interruption on interaction); focus damping uses asymmetric exit (`in = 10.5/s`, `out = 14.2/s`), `dt <= 0.05s`, and zero per-frame object allocations in the `rAF` hot path.
- **Interactive Controls & Reduced-Motion Parity:** Header Replay button (`RotateCw`, `520ms` single-axis turn), `2px` gliding architectural ink indicator rule across the 3-column summary strip (`cubic-bezier(0.19, 1, 0.22, 1)`), `Escape` / neutral-canvas click reset, arrow-key navigation on both outcome buttons and summary strip, polite `aria-live` status announcements, `IntersectionObserver` + `visibilitychange` loop throttling, and instant static copperplate rendering under `prefers-reduced-motion: reduce`.




