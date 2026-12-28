# Beacon — Interactive Student Dropout & Success Lab

An extended interactive research companion to the published study **"Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction"** (**Lyon Ambrosio Djuanda & Riza Arifudin**, *Journal of Information Systems and Informatics*, Vol. 8, No. 6, pp. 7323–7354, Dec 2026 — [doi:10.63158/journalisi.v8i6.1963](https://doi.org/10.63158/journalisi.v8i6.1963)).

Every number, curve, probability, confusion matrix, correlation value, and student profile in this app is exported directly from the trained models and evaluation reports — nothing is mocked.

## Published Paper & Companion Scope

- **Article:** Djuanda, L. A., & Arifudin, R. (2026). *Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction*. Journal of Information Systems and Informatics, 8(6), 7323–7354.
- **DOI:** https://doi.org/10.63158/journalisi.v8i6.1963 · **PDF (Version of Record):** https://journal-isi.org/index.php/isi/article/download/1963/1116
- **Companion Scope:** All core holdout metrics (78.53% / 77.85% / 77.51% accuracy, 71.79% macro F1, 0.8950 ROC-AUC, per-class metrics, 5-fold CV, confusion matrices, and McNemar 2×2 tests) match the published JISI PDF identically. Beacon additionally surfaces extended post-typeset diagnostics (36-vs-41 feature ablation, 95% bootstrap equivalence CIs, 10-bin Brier calibration, 10-run timing benchmarks, and the Vo et al. 2026 baseline comparison), documented transparently in the `#publication` panel.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with a warm archival paper & lithographic print-ink palette (`Newsreader` serif display, `Geist` sans, `IBM Plex Mono`)
- **Motion & Scroll:** `motion` (Framer Motion) + native smooth scrolling + restrained `IntersectionObserver` reveals
- **Data Viz:** `d3-scale`, `d3-shape`, `d3-array` powering custom interactive SVG charts + HiDPI HTML5 `<canvas>` cohort flow & 885-student radar field
- **Icons & Utilities:** `lucide-react`, `clsx`, `tailwind-merge`

## Sections & Interactive Features

- **Editorial Front Page (`FlowCanvas`)** — Asymmetric monograph opener featuring `Fig. 01` (live cohort outcome stream on archival paper) and a ruled 4-column key findings ledger.
- **Top Consensus Signals Strip** — Static scannable strip displaying the top 5 consensus signals with `%` weights linking straight to `#drivers`.
- **Cohort (`#cohort`)** — Interactive 100-dot waffle chart (hover or tap to pin classes) and a hairline-divided outcome contrast matrix.
- **Students (`#students`)** — 16 real anonymised holdout entries across four archetypes with Prev/Next + keyboard navigation, automated diagnostic takeaways, and a **Test in Sandbox** button.
- **Model Arena (`#arena`)** — Model selector cards, zoomable metric explorer, `mean ± SD` speed bars, interactive cell-inspectable Confusion Matrix with Dropout→Graduate blind-spot badge, per-class F1 rings with inline model switcher, **D3 Signal Curves & Stability** panel (ROC curves with ghost overlays, pinnable 10-bin calibration diagrams, keyboard-accessible 5-fold CV strip plot), and a **3-Tab Verdict** (*Equivalence CI*, *McNemar 2×2*, and *vs. 2026 Baseline* comparing Vo et al. 2026).
- **Risk Radar (`#radar`)** — 60fps HiDPI `<canvas>` threshold simulator plotting all 885 held-out students with cutoff/pinned rings, keyboard navigation, cross-model risk readout, recall/precision gauges with false-alarm breakdown, and an interactive scrubbable **D3 Precision / Recall / F1 tradeoff curve** with an **Optimal F1** preset.
- **What-If Sandbox (`#sandbox`)** — Interactive student trajectory builder with 4 instant presets (plus direct loading from `#students`), live calculation of all 5 derived progression ratios, cohort pass-rate benchmark marker, empirical cohort tier assignment, and Euclidean nearest-neighbor matching with profile-match score and deep-link back to `#students`.
- **Drivers (`#drivers`)** — Switchable **Importance** explorer (Consensus / CatBoost / XGBoost / LightGBM `Gain | Split`, domain filters, live search, Top 12 / Show all 41 toggle, and expandable 3-model breakdown rows) and **Correlation map** (12×12 lower-triangle Pearson `r` heatmap).
- **Feature Lab (`#lab`)** — Live 36-vs-41 feature ablation toggle with visual 36-feature baseline ticks inside each bar.
- **Intervention Playbook (`#playbook`)** — Empirical 3-tier outreach breakdown measured directly on the holdout set with shared outcome legend.
- **Under the Hood (`#stack`, `#publication`, & `#references`)** — Unified hairline-grid pipeline, software + hardware runtime specs, Optuna config viewer with **Copy JSON** button + LightGBM leaf-bound technical note, honest limitations, a **Published Paper & Citation** card (JISI Vol. 8 No. 6, DOI/PDF links, copyable APA/IEEE/BibTeX, and extended companion scope note), and a searchable/filterable **40-paper Literature Library** with DOI links.
- **Global Quick Jump (`⌘K` / `Ctrl+K`)** — Keyboard-accessible command palette with grouped results and deep-link actions searching all sections, holdout students, top predictive signals, and references.

## Project Structure

```text
web/
├── src/
│   ├── app/                  # App Router layout (skip link), globals.css, page.tsx, icon.svg
│   ├── components/
│   │   ├── hero/             # FlowCanvas particle viz & Hero section
│   │   ├── sections/         # Marquee, Cohort, Students, Arena, SignalCurves, Radar, Simulator, Drivers, Lab, Playbook, Stack
│   │   └── ui/               # BackToTop, CommandPalette, CountUp, Reveal, SpotCard, Segmented, SectionHeading
│   ├── data/                 # Auto-generated extractedData.ts & referencesData.ts
│   └── lib/                  # Model/class metadata, cross-section action bus, feature formatters, cn/helpers
└── next.config.ts
```

## Regenerating Real Data

From the **repository root** (requires the Python ML dependencies listed in the root `requirements.txt`):

```bash
python scripts/export_web_data.py
```

This asserts exact parity against `outputs/reports/` and rewrites `web/src/data/extractedData.ts` and `web/src/data/referencesData.ts`.

## Development Commands

Run inside `web/`:

```bash
npm install        # install dependencies
npm run dev        # start dev server at http://localhost:3000
npm run lint       # run ESLint
npx tsc --noEmit   # strict TypeScript check
npm run build      # production build
npm run start      # serve production build
```

## Dataset Attribution

Realinho, V., Vieira Martins, M., Machado, J., & Baptista, L. (2021). *Predict Students' Dropout and Academic Success*. UCI Machine Learning Repository. https://doi.org/10.24432/C5MC89 (CC BY 4.0).
