# BoostEd | Student Dropout & Academic Success Benchmark

An extended interactive research companion to the published study **"Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction"** (**Lyon Ambrosio Djuanda & Riza Arifudin**, *Journal of Information Systems and Informatics*, Vol.&nbsp;8, No.&nbsp;6, pp.&nbsp;7323–7354, Dec 2026 | [doi:10.63158/journalisi.v8i6.1963](https://doi.org/10.63158/journalisi.v8i6.1963)).

Every number, curve, probability, confusion matrix, correlation value, and student profile in this app is exported directly from the trained models and evaluation reports; nothing is mocked.

---

## Published Paper & Companion Scope

- **Article:** Djuanda, L. A., & Arifudin, R. (2026). *Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction*. Journal of Information Systems and Informatics, 8(6), 7323–7354.
- **DOI:** https://doi.org/10.63158/journalisi.v8i6.1963 · **PDF (Version of Record):** https://journal-isi.org/index.php/isi/article/download/1963/1116
- **Companion Scope:** All core holdout metrics (`78.53%` / `77.85%` / `77.51%` accuracy, `71.79%` macro F1, `0.8950` ROC-AUC, per-class metrics, 5-fold CV, confusion matrices, and McNemar 2×2 tests) match the published JISI PDF identically. BoostEd additionally surfaces extended post-typeset diagnostics (36-vs-41 feature ablation, 95% bootstrap equivalence CIs, 10-bin Brier calibration, 10-run timing benchmarks, and the Vo et al. 2026 baseline comparison), documented transparently in `#publication`.

---

## Tech Stack & Design Architecture

- **Framework:** Next.js `16.5.3` (App Router, Turbopack) + React `19.3.1`
- **Language:** TypeScript (strict mode)
- **Design System:** Tailwind CSS `v4.3.3` (`@tailwindcss/turbopack`) with a crisp archival cotton & print-ink palette (`#fafaf8` paper / `#f2f1ed` band / `#111111` ink; `OKLCH H = 85°–95°`), strict 2-font editorial typography (`Newsreader` display serif + `Geist` UI & tabular numerals; zero monospace clutter), open-canvas hairline framing (`0px` sharp geometry), fluid `--text-hero` / `--text-h2` scale, height-calibrated above-the-fold opening spread (`100%` / `125%` / `150%` desktop scaling), 4-tier Nano/Micro/Meso/Macro spacing, zero em-dash UI/metadata typography (`|` separators throughout), CSS `subgrid`, `@container` queries, CSS logical properties, `@media (hover: hover) and (pointer: fine)`, `@media (prefers-reduced-transparency: reduce)`, `@media (forced-colors: active)`, and a multi-page A4 monograph `@media print` stylesheet. See [`../DESIGN_GUARDRAILS.md`](../DESIGN_GUARDRAILS.md), [`../DESIGN_SYSTEM.md`](../DESIGN_SYSTEM.md), [`../DESIGN_ROADMAP.md`](../DESIGN_ROADMAP.md), and [`../DESIGN_QA_CHECKLIST.md`](../DESIGN_QA_CHECKLIST.md).
- **Motion & Data Viz:** `motion` `v15` (GPU-composited transitions respecting `prefers-reduced-motion`), `d3-scale` / `d3-shape` / `d3-array` for interactive SVG plots with color-blindness dual-encoding (line dashes + distinct point marker shapes), and HiDPI HTML5 `<canvas>` (`FlowCanvas` with `IntersectionObserver` + `visibilitychange` pausing & 885-student `CohortRadarCanvas`).
- **System, Off-Site & Share Routes:** Custom Broadsheet Erratum 404 (`not-found.tsx`), static runtime recovery boundary (`error.tsx`), native `next/og` `1200×630` social share card (`opengraph-image.tsx`), `180×180` iOS `apple-icon.tsx`, dark-adaptive `icon.svg`, `manifest.ts`, `robots.ts`, `sitemap.ts`, and Schema.org `ScholarlyArticle` JSON-LD.

---

## Chapters & Interactive Capabilities

- **Editorial Front Page (`FlowCanvas` · `Fig. 01`):** Asymmetric monograph spread calibrated for above-the-fold framing (`1280×720`+), live linked-brushing cohort stream (`N = 4,424`), and a ruled 4-column key findings ledger.
- **Top Consensus Signals Strip:** Scannable strip highlighting the top 5 consensus predictors linking straight into `#drivers`.
- **§01 The Cohort (`#cohort`):** Interactive 100-dot waffle chart (`Fig. 02`), stratified 80/20 partition ledger, and linked outcome contrast matrix (`Table 01`).
- **§02 Holdout Cases (`#students`):** 16 real holdout dossiers (15 unique students) with Sem-1 → Sem-2 trajectory slopegraph, opt-in **2-student slope comparison overlay** (collision-free endpoint labels), Markdown **Copy summary**, keyboard stepping, and **Test in Sandbox** handoff.
- **§03 Model Benchmark (`#arena`):** Subgrid-aligned model cards, zoomable metric explorer, **2D Operational Pareto Frontier (D3 SVG)** with `±1 SD` error bars, interactive Confusion Matrix (`Fig. 03`), per-class F1 breakdown (`Table 02`), **Signal Diagnostics (`Fig. 04`)** (dual-encoded ROC curves with keyboard slider, dual-encoded 10-bin Brier reliability plot with circle/square/diamond markers, 5-fold CV strip plot), and the **Archival Thesis Plate (`#verdict`)** with 3 tabs (keyboard-focusable Equivalence CI forest plot mounted on cotton surface, McNemar 2×2 tables, and vs. Vo et al. 2026) paired with an inverted dark operational takeaway callout.
- **§04 Risk Radar (`#radar` · `Fig. 05`):** 60fps HiDPI `<canvas>` risk field across all 885 held-out students, dual-encoded scrubbable **Precision / Recall / F1 tradeoff curve**, `Optimal F1` preset, focus lenses (*Captured / Missed / False alarms*), keyboard dot navigation, and Markdown **Copy summary**.
- **§05 Counterfactual Sandbox (`#sandbox`):** Interactive student profile builder with `>= 1:3` Gestalt slider proximity, `@container`-adaptive derived ratios, empirical tier assignment, Euclidean nearest-neighbor holdout twin, and Markdown **Copy summary**.
- **§06 Feature Drivers (`#drivers` · `Fig. 06`):** Switchable **Importance** explorer (`Consensus` / `CatBoost` / `XGBoost` / `LightGBM Gain | Split`, domain `FilterChip`s, live search with `aria-live`, expandable model breakdown) and **12×12 Pearson `r` Correlation Map** with full 2D arrow-key grid navigation.
- **§07 Feature Ablation (`#lab` · `Fig. 07` & `Table 03`):** 36-raw vs. 41-engineered toggle with GPU-composited `scaleX` bars and baseline ticks.
- **§08 Intervention Playbook (`#playbook`):** Inverted dark archival climax banner (`87.0%` Tier 1–3 dropout capture) and 4 subgrid-aligned empirical tier cards.
- **§09 Methods & Sources (`#stack`, `#publication`, `#references`):** 7-step leak-free protocol (`#protocol`), Optuna TPE JSON config viewer with **Copy JSON**, scope boundaries (`#boundaries`), **Published Version of Record** card with APA/IEEE/BibTeX copy, **1-click `.bib` download**, **Print / A4 PDF**, and searchable 40-reference bibliography.
- **Global Navigation & Quick Index:** Minimal sticky header (`Models`, `Interactive`, `Paper`, overlay `Contents` 9-chapter drawer, right-margin scroll side-rail index), WAI-ARIA 1.2 Combobox **Quick Index** (`⌘K` / `Ctrl+K` / `/`), and global `[` / `]` chapter stepping with URL hash sync and keyboard focus management.

---

## Project Structure

```text
web/
├── src/
│   ├── app/
│   │   ├── globals.css          # OKLCH warm-stone tokens, 3-tier spacing, fluid type, logical/forced-colors/print CSS
│   │   ├── layout.tsx           # Newsreader + Geist fonts, scholarly citation & OG metadata
│   │   ├── page.tsx             # Monograph composition
│   │   ├── not-found.tsx        # Broadsheet archival HTTP 404 erratum plate
│   │   ├── error.tsx            # Static runtime recovery boundary
│   │   ├── opengraph-image.tsx  # Native 1200×630 next/og social preview card
│   │   └── icon.svg             # App favicon
│   ├── components/
│   │   ├── hero/                # FlowCanvas & Hero front page
│   │   ├── sections/            # Marquee, Cohort, Students, Arena, SignalCurves, Radar, Simulator, Drivers, Lab, Playbook, Stack
│   │   ├── ui/                  # BackToTop, Badge, Button/FilterChip, Callout, Card/FigurePlate, CommandPalette, CountUp, EmptyState, SearchInput, SectionHeading, Segmented, ToastProvider
│   │   ├── nav.tsx              # Sticky chapter nav, mobile drawer, [ ] stepping
│   │   └── footer.tsx           # Dark archival colophon
│   ├── data/                    # Auto-generated extractedData.ts & referencesData.ts
│   └── lib/                     # tokens.ts, beacon.ts (publication metadata & event bus), utils.ts
└── next.config.ts
```

---

## Regenerating Real Data

From the **repository root** (requires the Python dependencies listed in `requirements.txt`):

```bash
python scripts/export_web_data.py
```

This asserts exact parity against `outputs/reports/` and rewrites `web/src/data/extractedData.ts` and `web/src/data/referencesData.ts`.

---

## Development & Deployment

Run inside `web/`:

```bash
npm install        # install dependencies
npm run dev        # start dev server at http://localhost:3000
npm test           # run unit & data-integrity test suite
npx tsc --noEmit   # strict TypeScript check
npm run lint       # run ESLint
npm run build      # static production build
npm run start      # serve production build
```

For production deployments, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.example`) so `metadataBase` resolves `/opengraph-image` social preview URLs to your public origin.

---

## Dataset Attribution

Realinho, V., Vieira Martins, M., Machado, J., & Baptista, L. (2021). *Predict Students' Dropout and Academic Success*. UCI Machine Learning Repository. https://doi.org/10.24432/C5MC89 (CC BY 4.0).
