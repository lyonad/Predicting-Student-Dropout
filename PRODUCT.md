# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. **General Public & Higher-Education Stakeholders:** readers, students, educators, and university leaders seeking a clear, intuitive understanding of student dropout patterns, what drives retention, and what the benchmark means in practice.
2. **Domain Experts & Researchers:** machine learning practitioners, educational data mining scholars, peer reviewers, and academic examiners verifying statistical validity, methodology, hyperparameters, calibration, and reproducibility.

## Product Purpose

**BoostEd** (`web/`) is a standalone, static, English-language interactive research companion presenting the published study *"Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction"* (Djuanda & Arifudin, *Journal of Information Systems and Informatics*, Vol. 8, No. 6, pp. 7323–7354, Dec 2026, `doi:10.63158/journalisi.v8i6.1963`; Polytechnic Institute of Portalegre cohort, `N = 4,424`, 41 features, 3 classes). Success means every visual, metric, and argument is natively engineered in the web interface from exact exported research data (never reusing static PNG charts from `outputs/figures/`), so both public visitors and academic experts trust and effortlessly navigate the findings.

## Positioning

Unlike conventional ML benchmark showcases that declare a single winner from fractional accuracy gaps, this publication visually and statistically proves that XGBoost, LightGBM, and CatBoost achieve statistically indistinguishable predictive accuracy (McNemar `p ≥ 0.2806`; all 95% bootstrap CIs span zero within `±2.5%` equivalence), reframing Early Warning System selection around operational constraints (CatBoost batch latency vs. LightGBM retraining speed) and first-year academic momentum.

## Operating Context

- Presented publicly on the web and to academic experts/researchers; reads cleanly on desktop monitors, mobile viewports, bright presentation displays, and direct A4 monograph print/PDF exports without visual fatigue.
- Fully static frontend inside `web/` (**Next.js 16.5.3**, React 19, TypeScript, Tailwind CSS v4, Motion 15, D3); no backend or live model inference API required. For the authoritative design architecture, Pass 1–6+ evolution history, and pre-release QA gates, see [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md), [`DESIGN_ROADMAP.md`](./DESIGN_ROADMAP.md), and [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md).
- All charts, matrices, curves, and diagrams are rendered natively in the web app directly from exact exported research datasets (`web/src/data/extractedData.ts` & `referencesData.ts`) without reusing static PNG outputs from `outputs/figures/`.

## Capabilities and Constraints

- **No backend / no live inference:** Static data-driven presentation only.
- **Native interactive visualizations only:** Keep `outputs/figures/` strictly for the Python pipeline and paper manuscript; `web/` renders all interactive figures (`Fig. 01`–`Fig. 07`, `Table 01`–`Table 03`, plus 13 figure permalinks) natively via D3 SVG, HiDPI `<canvas>`, and semantic HTML.
- **Light archival English monograph:** Light-only, English-only publication surface free of theme, language, or depth preference chrome, using strict 2-font typography (`Newsreader` + `Geist` tabular numerals) and zero em-dashes (`|`, `:`, `;` instead).
- **Dual-depth comprehension:** Accessible to general readers while exposing full researcher-grade evidence: McNemar 2×2 tables, 95% Bootstrap Equivalence CIs, 36-vs-41 Feature Ablation, 5-Fold CV variance, 10-bin Reliability/Brier calibration, Confusion Matrices, OvR ROC curves, Top-20 & 41-signal Feature Importance + 12×12 Pearson correlation map, Optuna search spaces & JSON configs, Cross-Study comparison vs. Vo et al. (2026), 4-Tier Empirical Intervention Playbook (Tiers 1–3 capturing `87.0%` of dropouts + Tier 4 monitoring), Scope & Validity Boundaries, 40-reference bibliography with APA/IEEE/BibTeX copy and `.bib` download, and Hardware/Environment specs.

## Evidence on Hand

- Raw dataset: `data/data.csv` (`N = 4,424`, 36 raw attributes, 3 classes, stratified `seed = 42` 80/20 split).
- Saved trained models (for offline exact data extraction into static TS): `outputs/models/xgboost.pkl`, `outputs/models/lightgbm.pkl`, `outputs/models/catboost.cbm`.
- Evaluation reports: `outputs/reports/model_comparison.csv`, `ablation_study_results.csv`, `bootstrap_ci_results.csv`, `calibration_results.csv`, `timing_benchmark.csv`, `cv_results.csv`, `best_hyperparameters.csv`, `complete_configurations.json`, `environment_report.json`.
- Published manuscript & local source drafts: `manuscript/Full_Manuscript.md`, `00_Title_and_Abstract.md` through `05_References.md`, and published Version of Record (`doi:10.63158/journalisi.v8i6.1963`).
- No live prediction API, no user accounts, no external CMS.

## Product Principles

1. **Statistical Honesty Over Hype:** Never exaggerate statistically insignificant gaps; visually foreground uncertainty, equivalence margins, and class-specific bottlenecks (`Enrolled` F1 ≈ `50%`, `14.08%` dropout-as-graduate error).
2. **Progressive Dual-Audience Clarity:** Lead every section with a crisp plain-language takeaway for public readers, backed immediately by interactive charts and deep methodological detail for researchers.
3. **Native Data Craft:** Every figure is a first-class, responsive, accessible web visualization driven by real numbers, never a pasted static raster plot.
4. **Zero Decorative Distraction:** Visual craft serves comprehension, contrast, and scholarly authority rather than competing with data or prose.
5. **Universal Resilience & Print Parity:** Multi-series figures remain legible under color-blindness (non-color dual-encoding), Windows High Contrast (`forced-colors`), keyboard-only navigation, and direct A4 PDF monograph printing.
