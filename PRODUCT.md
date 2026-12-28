# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. **General Public & Higher-Education Stakeholders** — readers, students, educators, and university leaders seeking a clear, intuitive understanding of student dropout patterns, what drives retention, and what the benchmark means in practice.
2. **Domain Experts & Researchers** — machine learning practitioners, educational data mining scholars, peer reviewers, and academic examiners verifying statistical validity, methodology, hyperparameters, calibration, and reproducibility.

## Product Purpose

A standalone, static, English-language interactive research website presenting the comparative study *"Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction"* (Polytechnic Institute of Portalegre cohort, N = 4,424, 41 features, 3 classes). Success means every visual, metric, and argument is natively engineered in the web interface from exact research data—completely replacing static Python-exported PNG figures—so both public visitors and academic experts trust and effortlessly navigate the findings.

## Positioning

Unlike conventional ML benchmark showcases that declare a single winner from fractional accuracy gaps, this publication visually and statistically proves that XGBoost, LightGBM, and CatBoost achieve statistically indistinguishable predictive accuracy (McNemar p ≥ 0.2806; all 95% bootstrap CIs span zero within ±2.5% equivalence), reframing Early Warning System selection around operational constraints (CatBoost batch latency vs. LightGBM retraining speed) and first-year academic momentum.

## Operating Context

- Presented publicly on the web and to academic experts/researchers; must read cleanly on desktop monitors, mobile viewports, and bright presentation displays without visual fatigue.
- Fully static frontend inside `web/` (**Next.js 16**, React 19, TypeScript, Tailwind CSS v4, Motion, D3); no backend or live model inference API required. For the active design specification and evolution history, see [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) and [`DESIGN_ROADMAP.md`](./DESIGN_ROADMAP.md).
- All charts, matrices, curves, and diagrams must be rendered natively in the web app directly from exact exported research datasets—never reusing raw PNG outputs from `outputs/figures/`.

## Capabilities and Constraints

- **No backend / no live inference**: Static data-driven presentation only.
- **No static research PNGs**: Delete/replace all raster charts from `outputs/figures/` with interactive, custom-built web data visualizations derived from exact model outputs, dataset statistics, and report CSV/JSON files.
- **Light archival English monograph**: Light-only, English-only publication surface free of theme/language/depth preference chrome.
- **Full redesign permitted**: Overhauled from an unfinalized prototype in `web/` in service of superior UI/UX and scientific credibility.
- **Dual-depth comprehension**: Must remain accessible to general readers while exposing full researcher-grade evidence (McNemar 2×2 tables, Bootstrap CIs, Ablation 36 vs 41 features, 5-Fold CV variance, Reliability/Brier calibration, Confusion Matrices, OvR ROC curves, Top-20 Feature Importance, Optuna search spaces & configs, Cross-Study comparison vs Vo et al. 2026, 3-Tier Institutional Intervention Protocol, Threats to Validity, and Hardware/Environment specs).

## Evidence on Hand

- Raw dataset: `data/data.csv` (N = 4,424, 36 raw attributes, 3 classes, seed 42 80/20 split).
- Saved trained models (for offline exact data extraction into static TS/JSON): `outputs/models/xgboost.pkl`, `outputs/models/lightgbm.pkl`, `outputs/models/catboost.cbm`.
- Evaluation reports: `outputs/reports/model_comparison.csv`, `ablation_study_results.csv`, `bootstrap_ci_results.csv`, `calibration_results.csv`, `timing_benchmark.csv`, `cv_results.csv`, `best_hyperparameters.csv`, `complete_configurations.json`, `environment_report.json`.
- Peer-reviewed manuscript drafts: `manuscript/00_Title_and_Abstract.md`, `01_Introduction.md`, `02_Methods.md`, `03_Results_and_Discussion.md`, `04_Conclusion.md`, `05_References.md`.
- No live prediction API, no user accounts, no external CMS.

## Product Principles

1. **Statistical Honesty Over Hype**: Never exaggerate statistically insignificant gaps; visually foreground uncertainty, equivalence margins, and class-specific bottlenecks (`Enrolled` F1 ≈ 50%, 14.08% dropout-as-graduate error).
2. **Progressive Dual-Audience Clarity**: Lead every section with a crisp plain-language takeaway for public readers, backed immediately by interactive charts and deep methodological detail for researchers.
3. **Native Data Craft**: Every figure is a first-class, responsive, accessible web visualization driven by real numbers—never a pasted static raster plot.
4. **Zero Decorative Distraction**: Visual craft serves comprehension, contrast, and scholarly authority rather than competing with data or prose.
5. **Universal Resilience & Print Parity**: Multi-series figures remain legible under color-blindness (non-color dual-encoding), Windows High Contrast (`forced-colors`), keyboard-only navigation, and direct A4 PDF monograph printing.
