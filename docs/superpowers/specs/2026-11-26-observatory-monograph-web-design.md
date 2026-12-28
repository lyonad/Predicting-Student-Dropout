# Design Specification — Dark Observatory Monograph (`ml-comparison-web`)

**Date:** 2026-11-26  
**Target:** `ml-comparison-web/` (standalone static frontend inside the Student Dropout & Academic Success repository)  
**Status:** Ready for user approval (Builder check completed & reconciled)

---

## 1. Intent & Why

This study (*"Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction"*, JISI 2026, Polytechnic Institute of Portalegre cohort, $N = 4,424$) needs a public-facing interactive web publication that commands credibility with **two audiences simultaneously**:

1. **General Public & Higher-Education Stakeholders** (university leadership, advisors, students, curious public): Need an immediately legible narrative answering *why student dropout matters*, *what drives retention*, *why accuracy alone doesn't crown a winner*, and *what campuses should actually do*.
2. **Domain Experts & Researchers** (ML practitioners, educational data mining scholars, peer reviewers, thesis examiners): Need rigorous, inspectable, reproducible evidence—exact McNemar $2\times 2$ contingency tables, 95% bootstrap confidence intervals against the $\pm 2.5\%$ equivalence margin, Stratified 5-Fold CV variance, class-wise Brier calibration & reliability curves, 3×3 confusion matrices, One-vs-Rest ROC curves, Top-20 feature attributions, 36 vs. 41 feature ablation deltas, full Optuna search spaces & tuned hyperparameters, cross-study comparison against Vo et al. (2026), threats to validity, and hardware specifications.

The existing prototype in `ml-comparison-web/` was an early draft using a Three.js neon cyberpunk fiber-optic canvas, glowing glassmorphism cards, truncated English-only summaries, and raw static Matplotlib PNG exports pasted in white boxes. It must be completely overhauled so that:
- **Zero static research PNGs** remain; every single chart, matrix, curve, and diagram is built natively in the web interface from exact research data.
- **Full bilingual parity (`EN / ID`)** serves both international academic readers and Indonesian public/academic audiences seamlessly.
- **Visual craft serves comprehension**: zero decorative distractions behind text or data.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Present the complete scientific arc across **7 cohesive monograph chapters** with **11 native, interactive, responsive web visualizations** (`FIG. 01`–`FIG. 11`) driven by exact data extracted offline from `data/data.csv`, `outputs/models/`, and `outputs/reports/`.
- Provide instant **Bilingual switching (`EN` / `ID`)** across every heading, narrative paragraph, table header, chart label, tooltip, annotation, and UI control without resetting scroll position.
- Support **Dual-Depth Reading**: every section opens with concise plain-language interpretation for general readers, paired with a global **Reading Depth control (`Overview` / `Researcher`)** plus inline expandable technical drawers (mathematical formulations, Optuna search spaces, McNemar $2\times 2$ counts, hardware/library environment) so experts never hunt for rigor and public readers are never drowned in notation.
- Make statistical honesty the visual centerpiece: foreground the $\pm 2.5\%$ equivalence zone, highlight the 14.08% Dropout→Graduate false-negative blind spot in exclusive crimson, and render competing models as faint ghost reference curves behind active selections.
- Work cleanly across desktop monitors, darkened seminar projectors, tablets, and mobile viewports with keyboard accessibility and crisp contrast.

### Non-Goals
- **No backend server or live model inference API**: the site remains 100% static (deployable anywhere as `dist/`).
- **No user accounts, comments, or CMS**.
- **No reuse of Python-exported raster plots** (`outputs/figures/*.png`, `public/figures/*.png`).
- **No 3D WebGL background** (`three` and `@types/three` will be removed from `ml-comparison-web/package.json`).

### Anti-Goals (Failure even if technically working)
- Looking like a generic neon-cyberpunk AI template (glow borders, floating glass cards, animated particle noise behind text).
- Exaggerating CatBoost's +0.68% / +1.02% accuracy edge as a decisive victory while burying the McNemar $p \ge 0.2806$ parity result.
- Shipping static screenshots, hardcoded approximations, or fake/smoothed curve points instead of exact data extracted from the trained models and dataset.
- Leaving English strings untranslated in `ID` mode (or awkward machine-translated academic Indonesian) or letting longer Indonesian labels break tables/axes.

---

## 3. Approaches Considered & Chosen Direction

Five non-trivial visual/editorial worlds were evaluated alongside the conventional academic preprint standard:

| Approach | Summary | Key Trade-Off | Outcome |
| :--- | :--- | :--- | :--- |
| **Dark Observatory Monograph** | Matte obsidian-slate (`#0C111B`), 1px structural grids, pearl prose, spectral model inks, crimson reserved solely for dropout risk, ghost reference traces, persistent left chapter rail. | Darker ground is heavier in bright outdoor sunlight than paper, but excels in seminar halls, projectors, and long monitor reading with crisp data contrast. | **Selected by user** |
| **Swiss Statistical Atlas** | Cool archival white (`#F8F9FB`), Prussian cobalt rail, numbered figure plates. | Maximum daylight print authority, higher conventional familiarity. | Not chosen |
| **Provenance Monograph** | Warm archival buff (`#F4F1EA`) with vermilion cohort thread distinguishing solid vs. dashed uncertain claims. | Strong exhibition storytelling, warmer editorial tone less crisp for dense numeric tables. | Not chosen |
| **Catalog Plate Monograph** | Matte charcoal sleeve with strict catalog codes (`SEC. 01`, `PLT. 04`) and 3-block color legend. | Iconic minimalist authority, starker for general public audiences. | Not chosen |
| **Structural Balance Monograph** | Pale concrete stock with carbon axes and engineering leader-line annotations. | Crisp engineering clarity, more austere for general readers. | Not chosen |

### Adopted Disciplines (Raises Integrated into Dark Observatory Monograph)
1. **Exclusive Crimson Risk Ink (`#F43F5E`)**: Never used for buttons, active tabs, or neutral accents—strictly signals critical attrition risk (e.g., 14.08% actual dropouts misclassified as graduates, 32.2% tuition arrears in dropouts).
2. **Simultaneous Ghost Reference Traces**: When inspecting one algorithm in multi-curve or multi-bar charts (ROC curves, reliability diagrams, feature importances), the other two algorithms remain softly visible in the background so comparison happens in place without memory load.
3. **Persistent Chapter-Index Rail**: Fixed left-edge navigation rail on desktop (`272px`) with an active vertical indicator flag tracking the reader's live scroll position (`IntersectionObserver`), collapsing into a clean sticky top bar + drawer on mobile/tablet (`< 1024px`).

---

## 4. Visual System & Typography

- **Color Palette (Flat Matte Surface Hierarchy — Zero Glow / Zero Blur Chrome)**
  - Page ground: `#0C111B` (matte obsidian slate)
  - Navigation rail / deep inset: `#090D16`
  - Figure plate & table surface: `#131A26`
  - Hover / subtle highlight surface: `#192233`
  - Structural 1px hairlines: `#1E293B` (stronger dividers `#334155`)
  - Primary ink: `#F8FAFC` (headings), `#E2E8F0` (body prose), `#94A3B8` (secondary labels/captions), `#64748B` (axis ticks & muted metadata)
  - Spectral Algorithm Inks (consistent across EVERY chart, badge, and legend):
    - **CatBoost**: `#10B981` (Emerald — top accuracy & lowest batch latency)
    - **LightGBM**: `#38BDF8` (Sky — fastest training convergence)
    - **XGBoost**: `#F59E0B` (Amber — peak ROC-AUC)
  - Outcome Class Inks (for class-level charts only, cleanly distinct from algorithm context via clear headers & legends):
    - **Dropout**: `#F43F5E` (Crimson — risk alarm)
    - **Enrolled**: `#A78BFA` (Soft Violet — ambiguous transition class)
    - **Graduate**: `#10B981` (Emerald — successful completion)
- **Typography**
  - Display & Section Headings: `Archivo` (weights 600, 700, 800; tight tracking `-0.025em`)
  - Reading Column Prose: `Source Sans 3` (weights 400, 500, 600; 16px–18px body, line-height `1.65`, measure `62–72ch`)
  - Tabular Numbers, Metrics, Code & Figure Plates: `JetBrains Mono` (`font-variant-numeric: tabular-nums`)
- **Motion Discipline**
  - Respects `prefers-reduced-motion: reduce`.
  - No continuous looping background animations. Motion is strictly state-driven (smooth SVG bar/curve transitions, tab switches, drawer expansion, scroll-linked active chapter marker).

---

## 5. Offline Data Extraction Pipeline (100% Real Research Data)

To guarantee zero fabricated or approximated chart points while keeping the web app 100% static, we add a reproducible offline Python extraction script at `scripts/export_web_data.py`.

### Inputs Read by `scripts/export_web_data.py`
- `data/data.csv` via `src.data_loader.load_data()` and `src.feature_engineering.build_pipeline(apply_scaling=False)` (preserving exact seed `42`, stratified 80/20 split: $N_{\text{train}} = 3,539$, $N_{\text{test}} = 885$, 41 features).
- Saved trained models: `outputs/models/xgboost.pkl`, `outputs/models/lightgbm.pkl`, `outputs/models/catboost.cbm`.
- Reports: `outputs/reports/*.csv` and `*.json`.

### Output Produced
- `ml-comparison-web/src/data/extractedData.ts` (typed TypeScript module generated cleanly and verified against `outputs/reports/model_comparison.csv` and manuscript tables via assertions inside the script!):
  1. **Class distribution**: exact counts & percentages for Full ($N=4,424$), Train ($3,539$), and Test ($885$) across Dropout / Enrolled / Graduate.
  2. **Cohort profiling statistics**: exact per-class averages for 1st/2nd sem approved units, 1st/2nd sem grades (0–20 scale), overall pass rate, and tuition arrears percentage (`Tuition fees up to date == 0`) so public narrative stats match the exact dataset.
  3. **Top feature correlations**: Pearson correlation matrix ($12\times 12$ top predictors correlated with Target, including engineered progression metrics) for an interactive native correlation heatmap.
  4. **Exact 3×3 Confusion Matrices**: raw counts and row-normalized recall percentages for XGBoost, LightGBM, and CatBoost on $N_{\text{test}} = 885$, verified against `model_comparison.csv` accuracies (`0.7785`, `0.7751`, `0.7853`) and CatBoost's exact `40 / 284 = 14.08%` Dropout→Graduate count.
  5. **One-vs-Rest ROC Curves**: exact per-class `(fpr, tpr)` polylines (downsampled cleanly via Ramer-Douglas-Peucker / quantile thinning to ~55–70 points per curve while preserving exact `auc` to 4 decimals) for all 3 models × 3 classes.
  6. **Class-Wise Reliability Diagrams**: exact 10-bin calibration curves (`meanPredicted`, `fractionPositive`, `binCount`) plus exact per-class and mean Brier scores for all 3 models × 3 classes.
  7. **Top-20 Normalized Feature Importances**: exact normalized importances across all 41 features extracted directly from the saved models—XGBoost (`gain`), CatBoost (`PredictionValuesChange`), and **both** LightGBM `gain` (default for semantically comparable `Consensus Average` across the 3 algorithms) and LightGBM `split` (toggleable to match `src/visualizer.py` / Manuscript Figure 7), marking which features are the 5 domain-engineered velocity features.
  8. **McNemar 2×2 Contingency Tables**: exact `a, b, c, d`, continuity-corrected $\chi^2$, and exact two-tailed binomial $p$-value for every model pair (verified against Table 7 in `03_Results_and_Discussion.md`).
  9. **Master Metrics, Timing Benchmarks, CV Folds, Ablation Study (36 vs 41), Bootstrap CIs, Hyperparameters, Cross-Study Benchmark (Vo et al. 2026), and System Environment**.

> **Verification gate in extractor**: The script asserts that regenerated test accuracies from the saved models match `outputs/reports/model_comparison.csv` within `1e-4` before writing `extractedData.ts`, ensuring zero drift between the paper and website.

---

## 6. Information Architecture & Native Visualizations (7 Chapters, 11 Figure Plates)

### Persistent Navigation Shell
- **Desktop (`>= 1024px`)**: Fixed `272px` left rail (`#090D16`) containing:
  - Publication colophon (`OBS. MONOGRAPH · JISI 2026`)
  - 7 numbered chapter links (`01`–`07`) with live scroll-spy active flag (`#38BDF8`)
  - Instant **Language Switcher (`EN` / `ID`)** (persisted in `localStorage`, defaulting to `EN` or browser language—builder may default to `EN` with crisp one-click `ID` toggle visible immediately in the rail and mobile topbar)
  - **Reading Depth Toggle (`Public` / `Researcher`)** — in `Public` mode, dense mathematical equations, Optuna search spaces, and implementation tables sit neatly tucked in expandable "Technical Details / Detail Teknis" disclosures; in `Researcher` mode, all technical appendices and statistical tables expand by default!
- **Mobile / Tablet (`< 1024px`)**: Compact sticky top bar with chapter indicator, `EN / ID` toggle, `Public / Researcher` toggle, and slide-over Table of Contents drawer.

### Chapter-by-Chapter Content & Native Figure Plates

#### **01 · Executive Verdict** (`#verdict`)
- **Top metadata ribbon**: `N = 4,424 · 41 Features · Holdout = 885 · Seed = 42 · UCI ID 697`.
- **Headline & Plain-Language Synthesis**: Immediately frames the central paradox—three modern boosters tie statistically (~77.5%–78.5%), so operational constraints and academic velocity decide real-world value.
- **3-Column Verdict KPI Strip**:
  1. Best Accuracy & Batch Latency — CatBoost `78.53%` · `0.0026 ms/sample` (Emerald `#10B981`)
  2. Fastest Retraining Fit — LightGBM `0.14 s` (`9.0×` faster than XGBoost) (Sky `#38BDF8`)
  3. Critical Attrition Blind Spot — `14.08%` (`40/284` actual dropouts predicted as graduates) (Crimson `#F43F5E`)
- **FIG. 01 — Equivalence Forest Plot (Above/Near the Fold)**: Native SVG forest plot displaying the 3 pairwise 95% Bootstrap CIs ($B = 10,000$) over the shaded $\pm 2.5\%$ operational equivalence band with a crisp zero reference line. Strictly adheres to JISI Round 3 Reviewer 1 scientific phrasing: states *"no statistically significant difference detected"* (never claiming McNemar tests *prove* strict equivalence) and explicitly styles/annotates `CatBoost vs. LightGBM` (`[-0.68%, +2.71%]`) where the upper whisker crosses `+2.50%` by `+0.21%` (*predominantly* within the operational margin).

#### **02 · Cohort & Leak-Free Methodology** (`#methodology`)
- **Narrative**: Explains the Polytechnic Institute of Portalegre undergraduate cohort, the post-first-year (end of Semester 2) diagnostic window, and the 4 anti-leakage safeguards.
- **FIG. 02 — Interactive Leak-Free Pipeline Schematic**: Custom native SVG/HTML 5-stage horizontal/vertical flow diagram (`Raw Registry 4,424 × 36` → `Stratified 80/20 Split` → `Row-Wise Velocity Engineering (+5)` → `Optuna TPE 50 Trials × 5-Fold CV` → `Quarantined Holdout Evaluation N=885`), clickable per stage to inspect safeguards & counts.
- **FIG. 03 — Cohort Class Distribution & Feature Domains**: Interactive native grouped bar / stacked breakdown switching between `Full Cohort (4,424)`, `Train (3,539)`, and `Holdout Test (885)` showing exact class imbalance (`49.93%` Graduate, `32.12%` Dropout, `17.95%` Enrolled), paired with the 5 Feature Domain breakdown table (Table 1) and empirical cohort profile cards (e.g., `6.2` vs `1.9–2.6` approved units; `32.2%` vs `1.3%` tuition arrears).

#### **03 · First-Year Velocity & Feature Ablation** (`#ablation`)
- **Narrative**: Explains *why* raw semester snapshots miss academic momentum and introduces the 5 engineered indicators ($\text{AR}_1$, $\text{AR}_2$, $\Delta G$, $U_{\text{total, approved}}$, $\text{PR}_{\text{overall}}$). Mathematical definitions (Equations 1–5) render cleanly in `Researcher` mode or via expandable formula block.
- **FIG. 04 — Ablation Slope / Paired Delta Chart (36 vs. 41 Features)**: Interactive native chart toggling between `Macro F1`, `Accuracy`, `Weighted F1`, and `Enrolled F1`, visually spotlighting CatBoost's **+4.73%** Enrolled F1 jump (`45.09% → 49.82%`) and **+2.18%** Macro F1 lift.
- **FIG. 05 — Interactive Top-Feature Correlation Heatmap**: Native SVG/HTML lower-triangle correlation matrix of the top 12 predictors correlated with outcome, with hover cell inspector showing exact Pearson $r$ and plain-language interpretation.

#### **04 · Master Benchmark, Parity Tests & Cross-Study Context** (`#benchmark`)
- **FIG. 06 — Multi-Metric Interactive Benchmark & Operational Frontier**:
  - Three switchable native views:
    1. **Metric Comparison Bars** (selector across all 10 metrics: Accuracy, Weighted F1, Macro F1, Precision, Recall, ROC-AUC, Kappa, MCC, Train Time, Inference Latency, with transparent axis-range notes and emerald best-per-metric marker).
    2. **Operational Trade-Off Scatter** (Training Time vs. Accuracy with bubble size / callout showing Batch Inference Latency and the shaded $\pm 2.5\%$ equivalence band—replacing static `08_time_vs_accuracy.png`).
    3. **5-Fold CV Stability Strip Plot** (exact per-fold dots + mean ± SD error bars across all 3 models—replacing static `07_cv_boxplot.png`).
- **Sortable Master Benchmark Table** (Table 6 with Mean ± SD timing from 10 reps + 2 warm-up).
- **FIG. 07 — Statistical Parity Inspector (McNemar 2×2 Contingency + Bootstrap CIs)**: Interactive pair selector (`CatBoost vs. LightGBM`, `CatBoost vs. XGBoost`, `LightGBM vs. XGBoost`) rendering the exact $2\times 2$ concordant/discordant matrix (`a, b, c, d`), $\chi^2$, exact two-tailed $p$-value, and clear "Fail to Reject $H_0$" explanation.
- **Cross-Study Literature Comparison (vs. Vo et al. 2026)**: Compact comparative table & visual delta strip showing systematic gains across every GBDT architecture on the identical 3-class Portalegre formulation (+1.58% CatBoost accuracy, +2.03% XGBoost accuracy).

#### **05 · Error Anatomy, ROC Curves & Probability Calibration** (`#errors`)
- **Narrative**: Unpacks *where* models fail—the `Enrolled` bottleneck (F1 ≈ 50%, intermediate 4.1–4.3 units, GPA 11.1/20) and the asymmetric operational cost of missing 1 in 7 actual dropouts.
- **FIG. 08 — Interactive 3×3 Confusion Matrices**: Model switcher + `Compare All 3` mode, toggle between `Raw Counts` and `Row % (Recall)`, hovering any cell highlights true vs. predicted class meaning, with a crimson callout frame around the `Dropout → Graduate` cell (`40 / 284 = 14.08%` in CatBoost).
- **FIG. 09 — Interactive One-vs-Rest ROC Curves**: Class filter (`All Classes` / `Dropout` / `Enrolled` / `Graduate`) and active model selector where the other two models render as **faint ghost reference traces** behind the selected curve, displaying exact per-class AUCs (`>0.93` Graduate, `>0.915` Dropout, `>0.83` Enrolled) and hover threshold readouts.
- **FIG. 10 — Class-Wise Reliability Diagrams & Brier Loss**: Native SVG calibration plot (Mean Predicted Probability vs. Observed Positive Fraction against the ideal 45° diagonal) with class tabs (`Dropout`, `Enrolled`, `Graduate`) and ghost model overlays, visually proving strong terminal calibration (`Brier 0.097–0.103`) vs. mid-range `Enrolled` over-confidence (`0.30–0.60`), backed by Table 11 Brier scores.

#### **06 · Feature Attributions & Model Internals** (`#features`)
- **FIG. 11 — Top-20 Normalized Feature Importance Explorer**: Interactive horizontal bar chart with model switcher (`CatBoost` / `LightGBM` / `XGBoost` / `Consensus Average`) showing ghost markers for the other two models' weights, visually tagging the **5 Engineered Velocity Features** vs. **Raw Registry Features**. Includes a **`Gain` / `Split` toggle for LightGBM** (defaulting to `Gain` in `Consensus Average` for apples-to-apples attribution comparison alongside XGBoost gain & CatBoost `PredictionValuesChange`, while letting researchers inspect LightGBM's native `Split Count` matching `src/visualizer.py` with a brief methodological note). Narrative callouts faithfully reflect the exact saved models: engineered velocity features (`overall_pass_rate`, `approval_rate_sem2`) lead XGBoost (`17.19%` / `11.61%`), CatBoost (`11.18%` / `10.68%`), and LightGBM Gain (`33.80%` / `16.40%`), alongside `Tuition fees up to date` and raw approved curricular units—eliminating the legacy prose discrepancy that cited `>20%` for raw 2nd-sem approved units.
- **Algorithm Mechanics & Tuned Configurations** (Expanded in `Researcher` mode, collapsible in `Public` mode):
  - Side-by-side cards explaining *why* CatBoost wins latency (symmetric oblivious trees, $\mathcal{O}(1)$ $d$-bit index lookup) and *why* LightGBM wins fit speed (leaf-wise growth capped at $2^3 = 8$ leaves + EFB histograms).
  - Full Optuna TPE Search Space & Tuned Hyperparameter Table (Tables 2, 3, and 4) plus Execution Hardware & Software Environment specs (`environment_report.json`) for complete reproducibility.

#### **07 · Campus Intervention Protocol, Limitations & Citations** (`#action`)
- **Decision Matrix by Deployment Constraint**: Clean 4-row institutional guide matching campus needs (`Batch Advising Dashboards` → CatBoost, `Nightly SIS Retraining` → LightGBM, `Percentile Risk Ranking` → XGBoost/CatBoost, `Borderline Student Triage` → 41-feature velocity pipeline).
- **Illustrative Three-Tiered Campus Intervention Protocol** (grounded directly in Section 3.6.6, explicitly labeled as requiring local validation prior to policy enforcement):
  - **Tier 1 (Academic Recovery)**: Approval ratio $\le 0.50$ → advisor review & remedial counseling.
  - **Tier 2 (Financial Hold Prevention)**: Passing credits with tuition arrears (`Tuition fees up to date = 0`) → emergency financial aid & flexible payment plans.
  - **Tier 3 (Borderline Pacing)**: Persisting enrollees with `10.0 ≤ GPA ≤ 12.0` → academic coaching & reduced-load pacing.
- **Threats to Validity & Limitations** (4 honest pillars from Section 3.6.7: Single-institution scope, Post-first-year retrospective timing & batched latency, Portuguese 0–20 grading/policy specificity, Local re-estimation & advisor-stigma safeguards).
- **Citation & References Drawer** (strictly aligned with `manuscript/Full_Manuscript.md`, keeping individual authors anonymized per manuscript format—zero placeholder tokens):
  - Colophon & study attribution: *Journal of Information Systems and Informatics (2026), Open Access (CC-BY License)*; institutional acknowledgement to *Universitas Negeri Semarang (Information Systems & Informatics Engineering)*.
  - Ready-to-copy BibTeX & APA blocks for the **UCI Portalegre Dataset** (`DOI: 10.24432/C5MC89` / Martins et al., 2021) and the **JISI 2026 Study Reference** (anonymized manuscript entry), plus a browsable key references drawer (`[5]`, `[8]`, `[10]`, `[11]`, `[12]`, `[17]`, `[31]`, `[34]`, `[36]`, etc.).

---

## 7. Technical Cleanup & File Structure

### Removed from `ml-comparison-web/`
- Dependencies: `three`, `@types/three`
- Files: `src/components/FiberOpticCanvas.tsx`, `public/figures/03_confusion_matrices.png`, `public/figures/04_roc_curves.png`, `public/figures/06_feature_importance.png` (and empty `public/figures/` dir)
- Legacy components replaced cleanly by the 7-chapter monograph architecture.

### Planned Module Structure
```
scripts/
└── export_web_data.py              # Extracts exact model/dataset/report arrays → extractedData.ts
ml-comparison-web/
├── index.html                      # Loads Archivo, Source Sans 3, JetBrains Mono; proper meta
├── src/
│   ├── i18n/
│   │   ├── types.ts                # Locale ('en' | 'id') & Depth ('public' | 'researcher')
│   │   ├── en.ts                   # Complete English editorial copy & chart labels
│   │   └── id.ts                   # Complete Indonesian editorial copy & chart labels
│   ├── data/
│   │   ├── extractedData.ts        # Auto-generated exact arrays from models/data/reports
│   │   └── manuscriptMeta.ts       # Structured tables (Vo et al., search spaces, refs, tiers)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── MonographShell.tsx  # Persistent 272px rail, mobile topbar/drawer, scroll-spy
│   │   │   └── Primitives.tsx      # Chapter, FigurePlate, TechnicalDisclosure, KpiStrip
│   │   ├── charts/                 # 100% custom native SVG / Recharts visualizations
│   │   │   ├── EquivalenceForestPlot.tsx     # FIG. 01
│   │   │   ├── PipelineFlowDiagram.tsx       # FIG. 02
│   │   │   ├── CohortDistributionChart.tsx   # FIG. 03
│   │   │   ├── AblationDeltaChart.tsx        # FIG. 04
│   │   │   ├── CorrelationHeatmap.tsx        # FIG. 05
│   │   │   ├── BenchmarkExplorerChart.tsx    # FIG. 06 (Bar / Frontier Scatter / 5-Fold CV)
│   │   │   ├── McNemarInspector.tsx          # FIG. 07
│   │   │   ├── ConfusionMatrixPlate.tsx      # FIG. 08
│   │   │   ├── RocCurvePlate.tsx             # FIG. 09 (with ghost reference traces)
│   │   │   ├── ReliabilityDiagramPlate.tsx   # FIG. 10 (with ghost reference traces)
│   │   │   └── FeatureImportancePlate.tsx    # FIG. 11 (with ghost markers & engineered tags)
│   │   └── sections/
│   │       ├── VerdictSection.tsx            # Chapter 01
│   │       ├── MethodologySection.tsx        # Chapter 02
│   │       ├── AblationSection.tsx           # Chapter 03
│   │       ├── BenchmarkSection.tsx          # Chapter 04
│   │       ├── ErrorCalibrationSection.tsx   # Chapter 05
│   │       ├── FeaturesInternalsSection.tsx  # Chapter 06
│   │       └── PolicyValiditySection.tsx     # Chapter 07
│   ├── App.tsx
│   ├── index.css                   # Dark Observatory Monograph design tokens & typography
│   └── main.tsx
```

---

## 8. Left to the Builder

- Exact responsive SVG viewBox geometry, label collision prevention on mobile viewports, and tooltip clamping logic.
- Exact smoothing/thinning epsilon for ROC curves in `export_web_data.py` (must preserve exact 4-decimal AUC and visual smoothness).
- Exact Tailwind utility breakdown and CSS custom property naming inside `index.css`.
- Verification pass: `npm run build` (`tsc -b && vite build`), live browser inspection at desktop (`1440px`) and mobile (`390px`) in both `EN` and `ID` and both `Public` and `Researcher` depth modes, plus `impeccable detect` and finish review + `DESIGN.md` documentation.
