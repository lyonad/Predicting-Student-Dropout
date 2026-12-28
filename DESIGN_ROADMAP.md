# Beacon Design Evolution Roadmap

Living Evolution Ledger, Art-Direction & Palette Tournament Log, Pass 6.5 Baseline Inventory Delta, strict 14-dimension Studio Scorecard, Anti-Regression Locks, and Next-Step Recommendations for **Beacon** (`web/`). Permanent verification contract: [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md).

---

## 1. Evolution Ledger

| Pass | Date | Focus Theme | Surfaces & Components Covered | Verification Mode |
|---|---|---|---|---|
| **Pass 1** | 2026-12-28 | Design System Foundation & 2-Font Editorial Overhaul | `globals.css`, `tokens.ts`, `layout.tsx`, `ui/` kit, all 9 sections, `Hero`, `FlowCanvas`, `Nav`, `Footer` | **Runtime Computed + Live Visual** (`1440`, `1920`, `768`, `390`) |
| **Pass 2+** | 2026-12-28 | Deep Craft Escalation, Extreme Viewports & Scholarly Controls | `FigurePermalink` (13 plates), `[` / `]` stepping, semantic `OperationalFrontier`, keyboard `ROC`/`Calibration`, `dvh` guards, `@media print` `--ink-*` inversion, `Nav` scroll bar removed | **Runtime Computed + Live Visual** (9 viewports `320×568`–`2560×1440` + `200%` zoom) |
| **Pass 3+** | 2026-12-28 | Systemic Mastery, Forgotten Surfaces, Universal Resilience & Zero-Drift | `not-found.tsx`, `error.tsx`, `opengraph-image.tsx`, `forced-colors`, color-blindness dual-encoding, 3-cycle real A4 PDF audit, `FilterChip`, `Copy summary`, 2D arrow-key `CorrelationHeatmap`, keyboard `EquivalenceForestSvg`, `DESIGN.md` redirect | **Runtime Computed + Live Visual + 31-Page A4 PDF** |
| **Pass 4+** | 2026-12-28 | Forensic Ergonomics, Structural Craft & Automated DOM Verification | `htmlContrastFailCount 13→0`, `sub24TargetCount 9→0`, `mobileSub44Count (UI) 114→0`, `focusRingClipRisks 8→0`, `layoutTransitionCount 15→0` (GPU `scaleX`), `svgUnder9_5Count 14→0`, Combobox ARIA, `overscroll-contain`, `Students` 2-case overlay + `Copy summary`, `PRODUCT.md` alignment | **Runtime Computed-DOM Forensics + Live Visual + 31-Page A4 PDF** (`+35%` text-expansion stress test) |
| **Pass 5+** | 2026-12-28 | 6-Seat Design Council, Real-World Adaptation & Permanent QA Harness | `.reveal-on-fine-hover`, touch-safe pointers, `prefers-reduced-transparency`, `FlowCanvas` `redrawRef`, table `caption`/`scope`, `noopener noreferrer` + `(opens in new tab)`, `aria-live` (`1→4`), CSS `subgrid`, `@container`, `:has()`, full logical CSS, `.bib` download, `DESIGN_QA_CHECKLIST.md`, synced `README.md` + `web/README.md` | **Runtime Computed + Live Visual + Cross-Breakpoint Council Audit** |
| **Pass 6+** | 2026-12-28 | Art-Direction Mastery: 3-Tier Spacing, OKLCH Audit, Fluid Type, Dynamics & Exception Registry | 3-tier `SectionBand` `rhythm`, `Simulator` `1:3.07` Gestalt ratio, `1280×720` Hero fold framing, fluid `--text-hero`/`--text-h2`, `#verdict` Archival Thesis Plate (`EX-02`), 7-entry Exception Registry | **Runtime Computed + Live Visual Before/After + 31-Page A4 PDF** |
| **Post-Pass** | 2026-12-28 | Zero-Em-Dash Typography Lock & Repo Documentation Sync | Replaced all em-dashes (`—`) across 17 `web/src/` files (including tab `<title>`, OG metadata, `Fig. 01`–`Fig. 07`, `Table 02`, Markdown exports, and prose) with `|` and clean punctuation; synced all 8 repo docs | **Live HTML + Static Scan + Full Production Build** |
| **Pass 6.5** | 2026-12-28 | Masterclass Art Direction: 4-Tier Spacing, Native OKLCH Alchemy, OpenType Physics, 4-Critic Audit & `EX-##` Code Governance | **Foundations (`globals.css`):** Native `@supports (color: oklch(...))` warm-stone ramp, `.beacon-spectrum-gradient` OKLCH interpolation, 4-tier Nano/Micro/Meso/Macro tokens, `font-synthesis: none`, `p { text-wrap: pretty }`, `1px` hairline link underlines, `+0.008em` dark-surface halation compensation, calibrated mobile fluid floors (`--text-hero` `34.4px`, `--text-h2` `26.4px` at `360px`). **Geometry & Ergonomics:** Fixed all 4 Meso Gap-Ladder violations (`arena`, `playbook`, `simulator`), all 5 Heading-Anchor violations (`stack` `#boundaries` & `#publication` → `2.33:1`), 2×2 mobile Hero KPI ledger (`390×844` Hero `1556→1303px`, zero `320px` truncation), iOS `16px` mobile inputs (`3→0` auto-zoom risks), `Table 02` GPU `scaleX` bar upgrade. **Chromatic & Contrast Hygiene:** Consolidated 8 drifted surface opacity washes into 3 canonical washes (`bg-bg-2/45`, `bg-bg-2/80`, `bg-bg/70`), fixed 3 over-tracked (`>0.10em`) & 9+ zero-tracked uppercase micro-labels, resolved **26 true canvas OKLCH→sRGB WCAG AA micro-failures** (`Nav` numbers, `Radar` missed hint, `Stack` JSON line numbers → **`0 / 956`**). **Governance:** Added 13 machine-auditable `/* exception: EX-0# | ... */` tags covering `EX-01`–`EX-07` (`~8%` budget) | **Runtime Computed Inventory + True Canvas OKLCH→sRGB Contrast (`956` nodes) + Live Visual (`320`, `390`, `768`, `1280×720`, `1440`, `2560`, `/404`) + Production Build** |
| **Pass 7+** | 2026-12-28 | Anti-AI-Slop Editorial De-Noising, Tag Restraint & Visual Information Encoding | **Affordance Separation (`badge.tsx`):** Re-encoded passive `<Badge>` to borderless soft tint (`rounded-xs border-transparent bg-*/[0.08–0.09]`) so **`falseAffordanceBadgesCount: 10 → 0`** while preserving `forced-colors` frames & `0 / 955` WCAG AA+ contrast. **De-Pilling & Re-Encoding:** Converted 8 runtime `<Badge>` chips (`stack.tsx`) into a 2-col hairline `<dl>` spec table; hoisted `Retain H₀` once above 3 McNemar columns (`arena.tsx`) & dropped duplicate `Two-tailed p` rows; de-pilled `Peak` into inline model-ink `· Peak` (plus GPU `scaleX` bar, removing unused `Badge` import in `arena.tsx`); de-pilled `{pct}% similarity` into plain inline `· {pct}% match` (`simulator.tsx`). **Noise & Echo Pruning:** Cut 11 decorative non-data dots (`SectionHeading` ×9, `Footer`, `Marquee`), stripped `· interactive` suffixes (`Radar`, `Sandbox`), removed 6 redundant click/hover/inspect hints (`Hero`, `Radar`, `Lab`, `Cohort`), and eliminated folio↔lead echoes across `§01`, `§02`, `§03`, and `§08`. Preserved conditional `Simulator` grading warning and all dynamic/rare semantic tags | **Live Telemetry + True Canvas OKLCH→sRGB Contrast (`0 / 955`) + Multi-Section Screenshots (`Hero`, `Arena`, `McNemar`, `Radar`, `Sandbox`, `Protocol`, `Footer`, `390×844`) + Production Build** |

---

## 2. Pass 6.5 Baseline Inventory Delta (Before → After)

| Measured Dimension | Pass 6 Baseline | Pass 6.5 After | Delta / Outcome |
|---|---:|---:|---|
| Unique computed BG colors (`1440×900`) | 61 | **58** | `-3` (8 drifted opacity washes consolidated into 3 canonical washes) |
| Max nested-border depth / `>= 3`-deep box-soup | `2` / `0` | **`2` / `0`** | Locked `0` box-soup hotspots |
| Meso Gap-Ladder violations (`childPad > siblingGap`) | 4 | **`0`** | `Arena`, `Playbook`, `Simulator` unified to `20px` pad `===` `20px` gutter |
| Heading-Anchor Law violations (`gapAbove < 1.4× gapBelow`) | 5 | **`0`** | `#boundaries` & `#publication` `H3` upgraded to `14px / 6px = 2.33:1` |
| Over-tracked uppercase remnants (`> 0.10em`) | 3 | **`0`** | Fixed `error.tsx`, `not-found.tsx`, `simulator.tsx` |
| Zero-tracked uppercase micro-labels (`0em`) | 9+ | **`0`** | All uppercase micro-labels/headers now carry `--track-micro` (`0.07em`) |
| OpenType `font-synthesis` / `p text-wrap` / link thickness | `auto` / `wrap` / `auto` | **`none` / `pretty` / `1px`** | True font synthesis lock + global orphan prevention + archival hairlines |
| Dark-surface `<p>` halation tracking compensation | `0` (`normal`) | **`+0.008em` (`0.12px`)** | Applied on `.bg-ink-bg`, `.bg-ink-surface`, and `footer` |
| Mobile `< 16px` iOS auto-zoom inputs (`390px` & `320px`) | 3 | **`0`** | `SearchInput`, `CommandPalette`, and `Compare slope` select at `16px` mobile |
| Mobile Hero height (`390×844` / `320×568`) | `1,556px` / `1,601px` | **`1,303px` / `1,382px`** | `-253px` / `-219px` via calibrated fluid H1 floor + 2×2 KPI ledger |
| True canvas-resolved OKLCH→sRGB WCAG AA fails (`956` nodes) | 26 *(hidden from `rgb()` regex)* | **`0`** | Fixed `Nav` `text-ink-3/80`, `Radar` `text-dropout/90`, `Stack` `/55` line nums |
| Machine-auditable `/* exception: EX-## */` code tags | 0 | **`13` (`EX-01`–`EX-07`)** | `100%` of registry entries tagged in source (`~8%` surface share `< 15%` cap) |

---

## 3. Palette Tournament Log (Pass 6.5)

| Direction | Core Palette & Mood | Outcome | Rationale |
|---|---|---|---|
| **A: Archival Stone & Lithograph** | Monohue warm-stone `OKLCH H=82°–90°` + lithographic inks (`#224a8a`, `#b5471a`, `#116f75`, `#196b4d`, `#b83227`) + obsidian focal plates + OKLCH spectrum interpolation | **Winner (Kept)** | Highest monograph authenticity, seamless projector/print legibility, preserves established model triad, zero contrast regressions (`0 / 956`). |
| **B: Mineral Chalk & Botanical Pine** | Cool `#f6f7f5` + pine `#144a3c` + oxidized copper `#a84a22` | **Rejected** | Cool lifestyle-editorial temperature clashes with scientific broadsheet identity and breaks visual continuity across the 3-model color map. |
| **C: Sepia Parchment & Vermilion** | Deep sepia `#f2eadc` + espresso `#2c241c` + vermilion `#b62d1c` | **Rejected** | Heavy yellow cast fatigues long-form daylight reading and collides primary accent with reserved `Dropout` alarm crimson. |

---

## 4. Strict 14-Dimension Pass 6.5 Studio Scorecard

*Rubric: `7` = clean modern web, `8` = strong agency work, `9` = standout studio craft, `10` = reference-grade rarity.*

| # | Dimension | Pass 6+ | Pass 6.5 | Runtime & Visual Evidence |
|---|---|---:|---:|---|
| 1 | Baseline Entropy Reduction (Colors / Spaces / Type Deduplicated) | 9.0 | **9.6** | `uniqueBgColors 61→58` (3 canonical washes), `0` raw hexes in TSX, `0` over/under-tracked uppercase drift, `0` em-dashes in UI/docs. |
| 2 | 4-Tier Spatial Architecture & Gestalt Proximity | 9.4 | **9.7** | Nano/Micro/Meso/Macro tokenized in `globals.css`; **`gapViolations: 4 → 0`**; `Simulator` slider proximity locked at `1:3.07`. |
| 3 | Fluid Spacing Scaling & Active Negative Space | 9.5 | **9.7** | 3-tier macro `clamp()` rhythm (`airy`/`balanced`/`tight`) + zero `>= 3`-deep box soup (`maxBorderDepth = 2`). |
| 4 | Fold Framing (`1280×720` / `390×844`) & Ultrawide Poise | 9.3 | **9.7** | `1280×720` Hero keeps all 4 KPIs above fold (`kpiBottom: 707px`); `390×844` Hero cut `-253px` (`1556→1303px`) with 2×2 KPIs; `0` clipping at `320px` & `2560px`. |
| 5 | Micro-Typographic Spacing (Leading, Tracking, Word Space, OpenType) | 9.3 | **9.8** | `font-synthesis: none`, `font-kerning: normal`, `.font-display-tight` (`+0.015em` word space), `1px` hairline underlines, `+0.008em` dark-surface halation tracking. |
| 6 | Heading Anchor Rhythm, Measure & Orphan Control | 9.1 | **9.7** | **`headingAnchors: 5 → 0`** (`#boundaries` & `#publication` now `2.33:1`); global `p { text-wrap: pretty }` + `h1/h2` `text-wrap: balance`. |
| 7 | Color Uniqueness, Taste & Domain Resonance | 9.6 | **9.7** | Distinct warm archival print monograph palette validated via 3-direction tournament; zero boilerplate SaaS/AI clichés. |
| 8 | Perceptual Ramp Craft (`OKLCH`), Temperature & Polarity Parity | 9.4 | **9.8** | Native `@supports (color: oklch(...))` neutral scale (`H=82°–90°`) with chroma taper + `@supports` `in oklch` gradient interpolation on `.beacon-spectrum-gradient`. |
| 9 | WCAG 2.2 AA+ Contrast, Scrims & Simultaneous Contrast | 9.4 | **9.8** | True canvas-resolved OKLCH→sRGB audit fixed 26 subtle `/80`, `/90`, `/55` alpha leaks (`Nav`, `Radar`, `Stack`) down to **`0 / 956`** failures. |
| 10 | Font Pairing Authority & Optical Bridge Harmony | 9.6 | **9.7** | Strict 2-font `Newsreader` (true normal/italic) + `Geist` tabular numerals; zero monospace clutter, zero faux synthesis. |
| 11 | Fluid Scale Math, Legibility Floors & Multi-Axis Hierarchy | 9.4 | **9.7** | Refined fluid `--text-hero` (`34.4–64.8px`) & `--text-h2` (`26.4–45.6px`); `0` mobile `< 16px` inputs; crisp separation between page and card headings. |
| 12 | Visual Weight, Surface Taxonomy & Rhythmic Dynamics | 9.6 | **9.7** | Disciplined 5-level surface taxonomy (`0` box soup), mounted `#verdict` thesis plate (`EX-02`), obsidian climax (`EX-03`), `Table 02` GPU `scaleX` bars. |
| 13 | Exception Governance, Budget Compliance & Registry Hygiene | 9.2 | **9.8** | All 7 exceptions (`EX-01`–`EX-07`, `~8%` budget) pass the 5-point Litmus Test and carry **13 machine-auditable `/* exception: EX-0# */` code tags**. |
| 14 | Overall Cohesion, Subtraction Discipline & Zero Regressions | 9.6 | **9.8** | `tsc`/`eslint`/`next build` Exit `0`, `0` console/overflow/contrast regressions across `320px`–`2560px`, `/404`, and A4 print contracts. |

---

## 5. Pass 7+ Noise Telemetry Delta & 12-Dimension Editorial Signal Scorecard

| Telemetry Metric | Pass 6.5 Baseline | Pass 7+ After | Outcome |
|---|---:|---:|---|
| Rendered `<Badge>` elements on default load (`/` + McNemar) | `22` (`25` w/ McNemar) | **`12`** | `-45%` (`-52%` w/ McNemar): strictly dynamic states, `5/41` engineered `Ratio` exceptions, and 1× `Published` seal |
| False-affordance bordered badges mimicking clickable chips | 10+ | **`0`** | Passive `Badge` switched to borderless soft tint (`border-transparent`) |
| Decorative non-data status dots (`SectionHeading`, `Footer`, `Marquee`) | 11 | **`0`** | Cut cleanly; data-encoding swatches and real error indicators preserved |
| Redundant click/hover/inspect instruction hints & `· interactive` suffixes | 8 | **`0`** | Replaced with concrete data scope (`5 row-wise ratios`, `100-student unit grid`) or single prompt |
| Section `folio` ↔ `lead` echo repetitions | 4 (`§01`, `§02`, `§03`, `§08`) | **`0`** | Non-overlapping provenance/methodology facts |
| Duplicate card-level metrics (`Two-tailed p` in McNemar cards) | 3 | **`0`** | Single `p = 0.XXXX` per card header + hoisted `Retain H₀` |
| Over-pruned / Restored / Preserved Safeguards | n/a | **Preserved** | Kept conditional `Simulator` grading `<Callout>`, `Ratio` (`5/41` signal by absence), live `Observed`/`0/3`/`+pts` badges, and `Fig. 01` single bottom prompt |

### 12-Dimension Editorial Signal Scorecard (Pass 7+)

| # | Dimension | Score | Evidence |
|---|---|---:|---|
| 1 | Eyebrow / Kicker Scarcity & Purposefulness | **9.6** | Zero `· interactive` filler suffixes, zero decorative square dots, crisp `§ 01`–`§ 09` broadsheet numbering only. |
| 2 | Card Tag / Badge Restraint & Data Integrity | **9.8** | `25 → 12` rendered badges; zero static chip clouds; 100% of dynamic states & `5/41` `Ratio` flags intact. |
| 3 | Zero False Affordances (Passive vs. Clickable Clarity) | **9.9** | **`0`** bordered passive badges; `Button`/`FilterChip` borders vs. borderless-tint `Badge` split cleanly. |
| 4 | Heading Standalone Strength & Zero Echo Subtitles | **9.7** | Eliminated `folio` ↔ `lead` echoes across `§01`, `§02`, `§03`, `§08` without fabricating claims. |
| 5 | Smart Re-Encoding (Plain Text / Specs / Hoisting / Visuals) | **9.8** | 8 runtime chips → 2-col hairline `<dl>`, 3 `Retain H₀` pills → hoisted lead + `p`, `Peak` → inline model ink, `similarity` → `· XX% match`. |
| 6 | Absence of Decorative Status/Telemetry Theater | **9.9** | **`0`** faux green colophon dots, **`0`** decorative section dots, **`0`** pulsing theater. |
| 7 | Anti-Clone Section Cadence & Human Authorship Feel | **9.6** | Distinct visual layouts across all 9 chapters (flow canvas, waffle, slopegraph dossier, pareto + thesis plate, canvas radar, sandbox sliders, heatmap, obsidian climax, hairline protocol + bibliography). |
| 8 | Micro-Copy Tightness, Authentic Voice & Language Preservation | **9.8** | `0` hollow AI buzzwords; exact scholarly English preserved; redundant instruction strings pruned cleanly. |
| 9 | Post-Pruning Spacing, Alignment & Visual Weight Balance | **9.7** | Re-balanced `Protocol` 8th cell `<dl>`, tightened McNemar 3-col grid, removed dead `Badge` import in `arena.tsx`. |
| 10 | Dynamic Edge-Case Survival (0 / 1 / 5+ / Long Tags) | **9.6** | Verified conditional `Simulator` note, live `Radar` pinned state, `0`-result empty states, `320px`–`2560px` zero overflow. |
| 11 | SEO, Legal, Form-Clarity & Accessibility Preservation | **9.8** | `0 / 955` true canvas OKLCH→sRGB WCAG AA+ contrast fails; `forced-colors` frames preserved; zero labels/ARIA/metadata lost. |
| 12 | Overall Calm, Confidence & Low AI-Slop Fingerprint | **9.8** | Unmistakably reads as an authored scientific print monograph rather than a SaaS card template. |

---

## 6. Anti-Regression Locks & Recommended Next Targets

- **Active Locks:** Strict 2-font `Newsreader` + `Geist` (zero monospace), zero `Nav` scroll progress line, zero em-dash (`—`) punctuation in UI/metadata/docs, native `@supports (color: oklch(...))` warm-stone ramp, `0 / 955` true OKLCH→sRGB WCAG AA+ contrast, `font-synthesis: none`, `p { text-wrap: pretty }`, `0` mobile `< 16px` inputs, `0` meso gap-ladder violations, `0` heading-anchor violations, 2×2 mobile Hero KPI ledger without `320px` truncation, GPU `scaleX` bars, tagged **Intentional Exception Registry `EX-01`–`EX-07`**, **zero false-affordance bordered `<Badge>`**, **zero decorative non-data dots on headings/colophons**, and **zero chip-cloud specs or repeated card-level section facts**.
- **Top 3 Next High-Leverage Targets (Post-Convergence):**
  1. **Real-Device Usability & Projector Check:** Validate the upgraded `390×844` / `320×568` Hero 2×2 KPI ledger, `16px` mobile inputs (iOS Safari zero auto-zoom), and `1280×720` seminar projector framing on physical hardware.
  2. **Production Origin & Social Preview Verification:** Configure `NEXT_PUBLIC_SITE_URL` on deployment so `/opengraph-image` social cards render on LinkedIn/X/Slack/WhatsApp.
  3. **Automated CI Gate:** Wire [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md) (including true canvas OKLCH→sRGB contrast, `EX-##` tag integrity, and zero false-affordance badge checks) into a pre-deploy CI check once a hosting pipeline is connected.
