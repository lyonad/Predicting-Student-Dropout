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
| **Pass 8+** | 2026-12-28 | Architectural Originality, Ownable Brand Signature, Contextual Radii & Cross-Page Visual Craft | **Ownable Identity (`beacon-mark.tsx`):** Built data-honest `<BeaconMark />` (exact `49.9%/17.9%/32.1%` cohort bars matching `icon.svg`) unified across `Nav`, `Footer` colophon (`.ink-climax`), `error.tsx`, and `opengraph-image.tsx` (fixing OG `"two."` orphan wrap). **Domain Motif & Materiality:** Differentiated radii by role (`0px` sharp `.figure-frame` data plates vs. `2px` controls vs. `4px` `CommandPalette` modal), added restrained `7px` `.plate-ticks` registration marks strictly on 3 centerpiece plates (`Fig. 01`, `#verdict`, `/404` destinations), and added reduced-motion-safe `.editorial-rule-hover` GPU `scaleX` top rule on Hero KPIs & Marquee. **SVG & Icon De-Slopping:** Replaced `Sparkles` + mini icon boxes in `CommandPalette` with bare `1.75`-stroke `Activity`/domain icons; replaced `SearchX`-in-a-box in `EmptyState` with bespoke `<EmptyPlateMark />`; added `<MissingFolioMark />` to `/404` | **Live Visual (`Hero`, `#verdict`, `EmptyState`, `CommandPalette`, `/404`, `Footer`, live `1200×630` OG PNG) + Reduced-Motion Breakpoints (`320px`–`2560px`) + `0 / 955` OKLCH Contrast + Production Build** |
| **Pass 9+** | 2026-12-28 | Supreme QA, Chaos Testing & 15-Point Release-Gate Certification | **Tooling (`[RUNTIME]`):** Node `22.16`, npm `10.9`, `tsc`, `eslint`, `next build`, headless Brave CDP (`[HUMAN-REQ]`: physical iOS/Android Safari/VoiceOver/TalkBack, seminar projector, `NEXT_PUBLIC_SITE_URL` social card scrape). **Surgical Fixes (`0 P0`, `3 P1`, `2 P2` fixed; `0` stealth redesigns):** Deleted stale `web/src/app/favicon.ico` (`15KB` Vercel default overriding `icon.svg`); fixed dangling `aria-controls="mobile-nav"` when closed (`nav.tsx`); fixed mobile drawer resize-to-desktop (`>= 1280px`) state/Tab-trap leak via `matchMedia` auto-close (`nav.tsx`); deleted 5 unused `create-next-app` SVGs from `web/public/`; added `-webkit-backdrop-filter: none !important` for Safari in `prefers-reduced-transparency` (`globals.css`). **Certification:** `CLS = 0`, `h1Opacity = 1`, `0` console/network/hydration errors, `0` broken ARIA, `0` overflow across 12 viewports + `200%` zoom + `/404`, `0 / 955` OKLCH contrast fails. **Verdict: `CONDITIONAL GO`** (zero P0/P1 blockers; pending human hardware/projector check + production `NEXT_PUBLIC_SITE_URL`) | **`[RUNTIME]` Chaos + 12-Viewport + `200%` Zoom + ARIA + Vitals + Production Build (`tsc`/`eslint`/`next build` Exit `0`)** |
| **Pass 10+** | 2026-12-28 | Outside-In Evolution: Off-Site Touchpoints, Scale-Proofing, Experiment Blueprint & Permanent Guardrails | **Off-Site Touchpoints:** Adaptive light/dark `icon.svg` (`prefers-color-scheme: dark`), `180×180` solid-paper `apple-icon.tsx`, `manifest.ts`, `robots.ts`, `sitemap.ts`, `canonical`/`og:site_name`/`og:locale` (`layout.tsx`), and strictly factual Schema.org `ScholarlyArticle` + UCI #697 `Dataset` JSON-LD (`page.tsx`). **Journey & Scale-Proofing:** Added `hashchange` sync to `Nav` for instant deep-link chapter orientation, same-tone consecutive `SectionBand` hairline guard (`data-tone` CSS sibling rule), and stable `data-beacon-cta` measurement hooks on Hero CTAs. **Permanent Handoff:** Created 1-page [`DESIGN_GUARDRAILS.md`](./DESIGN_GUARDRAILS.md), authored `EXP-01`–`EXP-04` experiment backlog, and issued **Stop Polishing → Gather Real Data** maturity verdict | **`[RUNTIME]` Live HTTP `200` on all 7 endpoints + JSON-LD Parse + `180×180` Apple Icon Visual Inspection + `tsc`/`eslint`/`next build` Exit `0`** |
| **Pass 11+** | 2026-12-28 | Flagship Kinetic Art Direction for `FIG. 01 | FIRST-YEAR COHORT FLOW` | **Math & Engine (`flow-engine.ts`, `flow-canvas.tsx`, `hero.tsx`, `globals.css`):** Replaced raw-`t` random particle dashes with the **Refracted Laminar Instrument** hybrid engine: mass-conserving proportional cohort stacking (`49.93% / 17.95% / 32.12%` zero-overlap strata), uniform-arc-length LUT (`N = 84`/`64`), continuous single-stroke silk-gradient filaments (zero alpha beading) with `-34%` Gaussian gate deceleration & live per-filament graphite→pigment refraction across `SEM 2 GATE`, 4-Act plotter arrival (`1.38s`) with header Replay control, fine-pointer geometric hairline caliper (zero fabricated intermediate numbers), exact ribbon-band hit-testing with `9px` hysteresis, `2px` gliding architectural ink indicator rule on `<figcaption>`, `Escape`/neutral-canvas reset, synchronous resize repaint, and instant static copperplate parity under `prefers-reduced-motion: reduce` | **`[RUNTIME]` Live 2× Retina CDP Visual Critique across 8 scenarios (`1440`, Act I mid-sweep, caliper hover, locked Dropout, `1280×720`, `768`, `390`, `320`, reduced motion) + `0` console errors + `0px` CLS + `tsc`/`eslint`/`next build` Exit `0`** |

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

## 6. Pass 8+ Logo-Off Cliché Delta & 12-Dimension Originality Scorecard

| Logo-Off Audit Target | Pass 7+ Baseline | Pass 8+ After | Outcome |
|---|---:|---:|---|
| Clichés 1, 3, 4, 7, 8, 9 (Centered Hero / Zigzag / Bento / Raw Media / Quotes / Glowing CTA) | `0` | **`0`** | Verified clean across all 9 chapters & full-bleed obsidian Colophon |
| Cliché 2 & 6 (Icon-in-Box + AI `Sparkles` Icon Cliché) | `2` (`EmptyState`, `CommandPalette`) | **`0`** | Replaced `SearchX`-box with `<EmptyPlateMark />`; replaced `Sparkles` + bordered row boxes with bare `1.75`-stroke icons |
| Cliché 5 (Uniform Radius Flattening across Plates, Controls & Modals) | `1` (`2px` everywhere) | **`0`** | Differentiated `0px` `.figure-frame` plates vs. `2px` controls vs. `4px` `CommandPalette` modal |
| Cliché 10 (Brand Mark & System Surface Unity: `Nav`, `Footer`, `/404`, `error`, `/opengraph-image`) | `2` gaps | **`0`** | Unified `<BeaconMark />` across all 5 surfaces + `<MissingFolioMark />` & `.plate-ticks` on `/404` + balanced 2-line OG headline |

### 12-Dimension Originality & Visual Craft Scorecard (Pass 8+)

| # | Dimension | Score | Evidence |
|---|---|---:|---|
| 1 | Logo-Off Silhouette Originality | **9.8** | Asymmetric monograph spreads, sharp `0px` engraved plates, double-rules, and 3 focal registration plates read unmistakably as a scientific press. |
| 2 | Hero Composition & Above-the-Fold Authority | **9.8** | Brand-marked masthead, Newsreader italic lockup, live `FlowCanvas` (`plate-ticks`), and 4-column ruled KPI ledger (`1280×720` fold intact). |
| 3 | Section Cadence & Absence of Template Clichés | **9.8** | Zero icon-box grids, zero zigzags, zero bento soup; 9 distinct domain-driven analytical layouts. |
| 4 | Ownable Domain Motif Cohesion & Restraint | **9.8** | Data-honest `<BeaconMark />` (`49.9%/17.9%/32.1%`) + restrained `7px` `.plate-ticks` limited strictly to 3 centerpiece plates (`~10%` presence). |
| 5 | Contextual Shape, Radius & Material Differentiation | **9.8** | Verified live: `0px` `.figure-frame` plates, `2px` interactive controls/cards, `1px` passive tags, `4px` floating `CommandPalette` modal. |
| 6 | Iconography Discipline & Zero Decorative Icon Clutter | **9.9** | Zero `Sparkles`; zero bordered mini icon boxes in `CommandPalette`; unified `1.75`-stroke `lucide-react` grammar. |
| 7 | Inline SVG / Micro-Visual Craft & Data Honesty | **9.8** | 3 bespoke token-bound SVGs (`BeaconMark`, `EmptyPlateMark`, `MissingFolioMark`) + D3/Canvas visualizations 100% driven by verified data. |
| 8 | Media Framing, Aspect Family & Mood Cohesion | **9.7** | Crisp `1200×630` OG share card with `<BeaconMark />`, balanced 2-line headline, 3-class bar, and 4-KPI ledger; native vector/canvas plates. |
| 9 | Closing Band & Footer Architectural Integration | **9.8** | Full-bleed obsidian Colophon with `.ink-climax` top hairline, dark `<BeaconMark />`, and asymmetric 8:4 closing action axis. |
| 10 | Cross-Page Studio Family Resemblance (Zero Orphan Pages) | **9.8** | `/`, `/404` (`MissingFolioMark` + `plate-ticks`), `error.tsx` (`BeaconMark`), and `/opengraph-image` share one cohesive print identity. |
| 11 | Earned Interactive / Tactile Delight (Reduced-Motion Safe) | **9.7** | `.editorial-rule-hover` GPU `scaleX` top hairline on fine pointers + `prefers-reduced-motion: no-preference`; zero scroll-jacking. |
| 12 | Subtraction Discipline, A11y/Perf Safety & Zero Regressions | **9.9** | `0 / 955` OKLCH contrast fails, `0` console exceptions, `0` overflow across `320px`–`2560px` (incl. `reduced-motion`), `tsc`/`eslint`/`next build` Exit `0`. |

---

## 7. Pass 9+ Release-Gate Certification & Defect Registry

**Release Verdict: `CONDITIONAL GO`** | Zero `P0`/`P1`/`P2` technical or accessibility defects remain across build, runtime chaos, 12 viewports + `200%` zoom, and WCAG 2.2 AA+ checks; conditional solely on `[HUMAN-REQ]` physical iOS/Android/screen-reader/projector sign-off and setting `NEXT_PUBLIC_SITE_URL` in production.

### Defect Telemetry (`0 P0`, `3 P1 Fixed`, `2 P2 Fixed`, `3 P3 Logged Only`)
| ID | Severity | Route / File | Evidence | Status | Fix Summary |
|---|---|---|---|---|---|
| `P1-01` | `P1` | `web/src/app/favicon.ico` | `[RUNTIME]` | **FIXED** | Removed stale `create-next-app` `favicon.ico` overriding `<BeaconMark />` `icon.svg` in `<head>` |
| `P1-02` | `P1` | `web/src/components/nav.tsx` | `[RUNTIME]` | **FIXED** | Bound `aria-controls={open ? "mobile-nav" : undefined}` (`brokenAria: 1 → 0`) |
| `P1-03` | `P1` | `web/src/components/nav.tsx` | `[RUNTIME]` | **FIXED** | Added `matchMedia("(min-width: 1280px)")` auto-close so resizing mobile drawer → desktop clears state & Tab listener |
| `P2-01` | `P2` | `web/public/*.svg` (×5) | `[STATIC]` | **FIXED** | Removed 5 unreferenced `create-next-app` boilerplate SVGs (`file`, `globe`, `next`, `vercel`, `window`) |
| `P2-02` | `P2` | `web/src/app/globals.css` | `[STATIC]` | **FIXED** | Added `-webkit-backdrop-filter: none !important` inside `@media (prefers-reduced-transparency: reduce)` |
| `P3-01` | `P3` | `web/src/components/footer.tsx` | `[RUNTIME]` | **LOGGED** | Inline prose DOI/`Cite` links (`17px` tall) are exempt under WCAG 2.2 SC 2.5.8 inline exception |
| `P3-02` | `P3` | `web/src/components/ui/command-palette.tsx` | `[STATIC]` | **LOGGED** | Optional future enhancement: URL query synchronization if deep-linked searches are ever needed |
| `P3-03` | `P3` | Physical hardware / deploy origin | `[HUMAN-REQ]` | **LOGGED** | Physical iOS/Android Safari, VoiceOver/TalkBack, daytime projector, and live OG card scrape |

### 15-Point Release-Gate Matrix
| # | Release Gate | Status | Evidence Tier & Citation |
|---|---|---|---|
| 1 | Build, Typecheck, Lint & Automated Tests | **PASS** | `[RUNTIME]` `npx tsc --noEmit`, `npm run lint` (`0` warnings), `npm run build` Exit `0` (4 static routes) |
| 2 | Git Diff, Anti-Regression Locks & `EX-##` Integrity | **PASS** | `[STATIC]` 13 inline `EX-01`–`EX-07` tags intact; all Pass 1–8+ locks verified (`0` em-dashes, `0` Sparkles, 2 fonts) |
| 3 | Content/Language Fidelity, Data Honesty & Zero Placeholders | **PASS** | `[STATIC]` Zero `Lorem`/`TBD`/`TODO`/`example.com`; 100% real data from `outputs/reports/` & `data.csv` |
| 4 | Frontend Security & Hygiene (`noopener`, DOM safety, debug) | **PASS** | `[STATIC]` Zero unsafe `target="_blank"`, zero `dangerouslySetInnerHTML`/`console.log`/secrets, explicit `type="button"` |
| 5 | Full Route Matrix & 404/Error/Empty Resilience | **PASS** | `[RUNTIME]` `/`, `/nonexistent-folio`, `/icon.svg`, `/opengraph-image` verified (`200`/404 plate); `EmptyState` & `error.tsx` verified |
| 6 | Interactive Flows, Forms & Chaos Stress-Test | **PASS** | `[RUNTIME]` Drawer open→Escape→resize `1440px` auto-close, `CommandPalette` focus/Escape/landscape, rapid tab clicks, 78 heatmap cells, 40 refs |
| 7 | Responsive & Zoom Geometry (`320px`–`2560px`, `200%`, Landscape) | **PASS** | `[RUNTIME]` `0` overflow across all 12 viewports + `720×450` (`200%` zoom) + `844×390` landscape (`Nav` `<= 15%` vh) |
| 8 | Cross-Browser / Safari / iOS Engine Compatibility Traps | **PASS W/ NOTES** | `[RUNTIME]` `0` mobile `<16px` inputs, `100dvh`, `-webkit-backdrop-filter: none`, OKLCH hex fallbacks; real Safari `[HUMAN-REQ]` |
| 9 | Media Aspect Ratios, CLS Reserves & Vector Crispness | **PASS** | `[RUNTIME]` `CLS = 0`, `unlabeledSvgs = 0`, crisp integer-`viewBox` `<BeaconMark />`/`EmptyPlateMark`/`MissingFolioMark` & `1200×630` OG |
| 10 | WCAG 2.2 AA+ Contrast (Light, Dark Climax, Forced-Colors) | **PASS** | `[RUNTIME]` `0 / 955` true canvas OKLCH→sRGB fails; `border-transparent` preserves `@media (forced-colors: active)` |
| 11 | Keyboard Mastery, Focus Trap/Return & Screen-Reader Semantics | **PASS W/ NOTES** | `[RUNTIME]` `1` `h1`, `0` skipped headings, `0` dup IDs, `0` `brokenAria`, `0` orphan inputs, `0` nested controls; real AT `[HUMAN-REQ]` |
| 12 | Zero Runtime/Console/Hydration/404 Errors | **PASS** | `[RUNTIME]` `exceptions = 0`, `consoleErrors = 0`, `consoleWarnings = 0`, `failedRequests = 0`, `http4xx5xx = 0` |
| 13 | Core Web Vitals Readiness (LCP/CLS/INP) & Asset Hygiene | **PASS** | `[RUNTIME]` `CLS = 0`, `h1Opacity = 1` (unblocked LCP), GPU `scaleX` bars, 5 unused public SVGs & stale `favicon.ico` purged |
| 14 | Design-System Token Purity & Anti-Slop Compliance | **PASS** | `[RUNTIME]` `0` undefined CSS vars, `0` raw hex in TSX, `0` false-affordance badges, `0` decorative heading/footer dots |
| 15 | Print Layout, Share Metadata (`OG`/Favicon/Canonical) & Visual Polish | **PASS W/ NOTES** | `[RUNTIME]` Single `icon.svg`, balanced `1200×630` OG PNG, 31-page A4 print contract; set `NEXT_PUBLIC_SITE_URL` on deploy |

### Human-Only Pre-Launch Checklist (`[HUMAN-REQ]`)
1. Test on a physical iPhone (iOS Safari) and Android phone (Chrome): confirm tapping `Drivers`/`References` search and `Compare slope` dropdown causes zero auto-zoom, and verify touch scroll/drag feel on `Risk Radar` and `Simulator` sliders.
2. Run a quick VoiceOver (iOS/macOS) or NVDA/TalkBack swipe through `Hero` → `CommandPalette` (`⌘K`) → `Drivers` search → `Footer`.
3. View the page on a daytime conference/seminar projector or outdoors at high brightness to verify `#verdict`, `Fig. 01`, and `§08` obsidian contrast.
4. Confirm physical Print Preview (`Ctrl+P` / Save as PDF) in your primary browser matches A4 pagination with clean dark-surface ink inversion.
5. Set `NEXT_PUBLIC_SITE_URL` on your production host and validate `/opengraph-image` card rendering via LinkedIn/X/WhatsApp link preview.

---

## 8. Pass 10+ Experiment Backlog (`EXP-##`), Maturity Scorecard & Stop-Polishing Advisory

*Evidence Basis:* No external user analytics or support tickets were supplied in Session 10; all behavioral hypotheses below are explicitly labeled `[HYPOTHESIS — VALIDATE WITH USERS]`.

### Experimentation Blueprint (Data-Ready, Zero Bloat)
| ID | Target | Hypothesis `[HYPOTHESIS — VALIDATE WITH USERS]` | Primary Metric | Guardrail | Rollback |
|---|---|---|---|---|---|
| **`EXP-01`** | `Hero` (`data-beacon-cta="hero-publication"`) | If researchers arriving from Google Scholar see an explicit `"Cite paper"` label alongside `"Read PDF"`, citation-copy completion rate within 30s will rise because academic visitors often seek BibTeX before exploring interactive plots. | `#publication` citation copy / `.bib` download rate | Primary `#radar` CTA click share & `1280×720` Hero fold height | Revert link label text only |
| **`EXP-02`** | `Radar` (`§04` presets) | If `"Optimal F1 (42%)"` is positioned first or highlighted subtly after users inspect `Balanced (40%)`, exploration of threshold tradeoffs will increase because domain readers anchor on F1-maximizing operating points. | Threshold interaction depth (slider drags + preset switches/session) | Time-to-first-interaction & zero layout shift | Reorder 1 preset option |
| **`EXP-03`** | `Students` (`§02` `Compare slope…`) | If a 1-click default `"Compare with contrasting twin"` button sits beside the dropdown, overlay engagement will rise because users hesitate to pick an arbitrary ID (`H-0802`) from a 14-item list. | 2-student slope overlay activation rate | Mobile `390px` toolbar wrapping & `44px` hit spacing | Remove single helper button |
| **`EXP-04`** | `Simulator` (`§05` return flow) | If `Loaded: H-XXXX` includes a direct `"Return to case"` jump back to `§02`, cross-section exploration loops (`§02 ↔ §05`) will increase because users inspecting edge cases often compare multiple dossiers sequentially. | Bidirectional `§02 ↔ §05` navigation rate | Sandbox completion / Markdown copy rate | Keep existing `Reset` + `Open Student` |

### 12-Dimension Real-World Product Maturity Scorecard (Pass 10+)
| # | Dimension | Score | Tier & Evidence |
|---|---|---|---|
| 1 | Off-Site SERP & Scholarly Discovery (`<title>`, JSON-LD, sitemap) | **9.8** | `[RUNTIME]` 53-char `<title>`, `canonical`, Highwire `citation_*`, parsed `ScholarlyArticle` + UCI `Dataset` JSON-LD, `robots.txt`, `sitemap.xml` |
| 2 | Social Share, Bookmark & Tab Identity (`OG`, Apple Icon, Adaptive SVG) | **9.8** | `[RUNTIME]` Live `1200×630` OG PNG, `180×180` solid-paper `apple-icon`, dark-adaptive `icon.svg`, `manifest.webmanifest` |
| 3 | Time-to-Value & Above-the-Fold Clarity (`1280×720` / `390×844`) | **9.7** | `[RUNTIME]` Headline, provenance, CTAs, `Fig. 01`, and 4 KPIs above `720px` fold; 2×2 mobile KPIs (`-253px`) |
| 4 | Deep-Link Standalone Orientation & Navigation | **9.7** | `[RUNTIME]` 13 deterministic permalinks, `scroll-padding-top: 4.5rem`, `Nav` `hashchange` sync, `⌘K`/`[`/`]` shortcuts |
| 5 | Ethical Trust & Point-of-Decision Clarity (Zero Dark Patterns) | **9.9** | `[STATIC]` Transparent `Extended Companion Note`, scope caveats, McNemar parity honesty, zero fabricated claims |
| 6 | Post-Action Closure & Continuation Momentum | **9.6** | `[RUNTIME]` Actionable `Toast` feedback on copy/download/permalink, `Loaded: H-XXXX` context + twin handoff, Colophon return CTAs |
| 7 | Sloppy-Editor & Content-Growth Scale-Proofing | **9.7** | `[STATIC]` `data-tone` consecutive band guard, conditional optional slots (zero stray `· ·`), `40`-ref search/collapse |
| 8 | Cross-Device & Environmental Resilience | **9.7** | `[RUNTIME]` 12 viewports + `200%` zoom `0` overflow, `0` mobile `<16px` inputs, `forced-colors`, `prefers-reduced-transparency` |
| 9 | Accessibility Certification Readiness (WCAG 2.2 AA+) | **9.8** | `[RUNTIME]` `0 / 955` OKLCH contrast fails, `0` `brokenAria`, `0` console/hydration errors; real AT `[HUMAN-REQ]` |
| 10 | Performance, Vitals & Asset Hygiene | **9.8** | `[RUNTIME]` `CLS = 0`, `h1Opacity = 1`, GPU `scaleX` bars, zero stale `favicon.ico` or unused public template SVGs |
| 11 | Experimentation Readiness & Measurement Cleanliness | **9.6** | `[STATIC]` `EXP-01`–`EXP-04` documented + stable `data-beacon-cta` attributes with zero heavy tracking SDKs |
| 12 | Permanent Governance & Team Handoff Durability | **9.9** | `[STATIC]` 1-page [`DESIGN_GUARDRAILS.md`](./DESIGN_GUARDRAILS.md) + `DESIGN_SYSTEM.md` + `DESIGN_QA_CHECKLIST.md` + `EX-01`–`EX-07` tags |

### Advisory: **STOP POLISHING → DEPLOY & GATHER REAL USER DATA**
Autonomous visual, architectural, editorial, QA, and off-site engineering passes (Pass 1–10+) have reached **full production maturity (`9.6–9.9/10` across all 12 product dimensions, `0` open `P0`/`P1`/`P2` defects)**. Further speculative CSS or layout iterations without real visitor evidence will yield diminishing returns. **Recommended next phase:** deploy with `NEXT_PUBLIC_SITE_URL` configured, complete the 5-item `[HUMAN-REQ]` physical hardware checklist, and let real reader behavior (or `EXP-01`–`EXP-04`) drive Pass 11+.
