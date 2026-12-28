# Dark Observatory Monograph (`ml-comparison-web`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `ml-comparison-web/` into a standalone, static, bilingual (`EN / ID`), dual-depth (`Public / Researcher`) **Dark Observatory Monograph** presenting all 7 research chapters and 11 native interactive web visualizations (`FIG. 01`–`FIG. 11`) generated strictly from real model/dataset/report data with zero static PNG research exports and zero Three.js/cyberpunk chrome.

**Architecture:** An offline Python extraction script (`scripts/export_web_data.py`) loads `data/data.csv`, `outputs/models/*`, and `outputs/reports/*`, asserts exact accuracy parity against `model_comparison.csv`, and writes a strongly typed static TypeScript dataset (`ml-comparison-web/src/data/extractedData.ts`). The React 19 + Vite + TypeScript + Tailwind v4 frontend renders a persistent 272px left chapter-index rail (`MonographShell`), instant `EN / ID` and `Public / Researcher` context switching, and 11 custom native SVG/HTML/Recharts interactive figure plates featuring simultaneous ghost reference traces and exclusive crimson risk markers.

**Tech Stack:** Python 3 (pandas, numpy, scikit-learn, xgboost, lightgbm, catboost), React 19, Vite 8, TypeScript 7, Tailwind CSS v4, Recharts, lucide-react.

**Spec:** `docs/superpowers/specs/2026-11-26-observatory-monograph-web-design.md`

## Global Constraints
- Zero static PNG outputs from `outputs/figures/` or `public/figures/` in the shipped web app.
- Remove `three`, `@types/three`, `FiberOpticCanvas.tsx`, and `public/figures/`.
- Strict JISI Round 3 wording everywhere in EN & ID: *"no statistically significant difference detected"*; annotate `CatBoost vs. LightGBM` upper 95% CI `+2.71%` crossing `+2.50%` by `+0.21%` (*predominantly within ±2.5%*).
- Feature importance narrative (`FIG. 11`, Ch. 06) must match exact saved models (`overall_pass_rate` & `approval_rate_sem2` lead) and provide a LightGBM `Gain / Split` toggle (default `Gain` for apples-to-apples Consensus Average).
- Authorship stays anonymized per `manuscript/Full_Manuscript.md` (JISI 2026 Open Access CC-BY; institutional acknowledgement to Universitas Negeri Semarang — Information Systems & Informatics Engineering; zero `[placeholder]` tokens).
- Flat matte Dark Observatory palette (`#0C111B` ground, `#090D16` rail, `#131A26` plates, `#1E293B` 1px rules, `#F1F5F9`/`#E2E8F0` ink; CatBoost `#10B981`, LightGBM `#38BDF8`, XGBoost `#F59E0B`; Dropout alarm `#F43F5E` exclusively for risk signals).
- Fonts: `Archivo`, `Source Sans 3`, `JetBrains Mono` (`tabular-nums`). Respect `prefers-reduced-motion`.

## Review Focus
- `ID` translations longer than `EN` strings must not overflow KPI cards, table headers, rail items, or SVG axis labels on `390px` mobile or `1440px` desktop.
- Switching between `EN / ID` and `Public / Researcher` depth must preserve scroll position and never break interactive chart state (selected model, metric, LightGBM split/gain mode, confusion matrix count/% mode).
- `export_web_data.py` must assert regenerated holdout accuracies (`0.7785`, `0.7751`, `0.7853`), CatBoost `Dropout→Graduate` count (`40 / 284`), and McNemar $p$-values (`0.2806`, `0.4885`, `0.7201`) match `outputs/reports/` and manuscript tables.
- Mobile (`390px`) layout must have zero horizontal page overflow (`scrollWidth <= innerWidth`), readable horizontal scroll containers for wide tables, and accessible drawer navigation.
- Hovering/focusing interactive SVG charts (ROC, Reliability, Forest Plot, Heatmap, Confusion Matrix) must show accurate readouts without clipping outside card bounds.

---

### Task 1: Offline Exact Data Extraction Script (`scripts/export_web_data.py`)

**Files:**
- Create: `scripts/export_web_data.py`
- Output: `ml-comparison-web/src/data/extractedData.ts`

**Interfaces:**
- Consumes: `src.data_loader.load_data()`, `src.feature_engineering.build_pipeline()`, `outputs/models/{xgboost.pkl,lightgbm.pkl,catboost.cbm}`, `outputs/reports/*.{csv,json}`.
- Produces: `ml-comparison-web/src/data/extractedData.ts` exporting typed constants: `CLASS_DISTRIBUTION`, `COHORT_PROFILE`, `CORRELATION_MATRIX`, `CONFUSION_MATRICES`, `ROC_CURVES`, `RELIABILITY_CURVES`, `FEATURE_IMPORTANCES`, `MCNEMAR_PAIRS`, `MASTER_METRICS`, `CV_FOLDS`, `ABLATION_RESULTS`, `BOOTSTRAP_CIS`, `CALIBRATION_BRIER`, `TUNED_HYPERPARAMETERS`, `SYSTEM_ENVIRONMENT`.

- [ ] **Step 1: Implement `scripts/export_web_data.py` with built-in parity assertions**
  - Load exact stratified 80/20 split (`seed=42`), transform with `build_pipeline(apply_scaling=False)` (41 features).
  - Load all 3 saved models, compute predictions & probabilities on `X_test` ($N=885$).
  - Assert holdout accuracies match `model_comparison.csv` within `1e-4`, CatBoost `cm[0][2] == 40`, and exact binomial McNemar $p$-values match Table 7 (`0.2806`, `0.4885`, `0.7201` within `2e-4`).
  - Extract downsampled ROC polylines (~60 points/curve preserving exact 4-decimal AUC), 10-bin reliability diagrams (`calibration_curve(..., n_bins=10, strategy='uniform')`) + Brier scores, Top-20 normalized feature importances (XGBoost gain, CatBoost PredictionValuesChange, LightGBM both `gain` and `split`), Top-12 correlation matrix with Target, and cohort profiling stats.
  - Emit cleanly formatted, strongly typed `ml-comparison-web/src/data/extractedData.ts`.
- [ ] **Step 2: Run `python scripts/export_web_data.py` and verify all assertions pass**
  - Expected: Exit code `0`, printed verification summary matching `model_comparison.csv`, file written cleanly.

---

### Task 2: Cleanup Legacy Draft & Configure Dark Observatory Theme

**Files:**
- Delete: `ml-comparison-web/public/figures/` (all 3 PNGs), `ml-comparison-web/src/components/FiberOpticCanvas.tsx`, legacy `Hero.tsx`, `Pipeline.tsx`, `Dashboard.tsx`, `DeepDive.tsx`, `Conclusion.tsx`, `ui.tsx`, `src/data/researchData.ts`
- Modify: `ml-comparison-web/package.json` (remove `three`, `@types/three`), `ml-comparison-web/index.html` (load `Archivo`, `Source Sans 3`, `JetBrains Mono`; update title/meta), `ml-comparison-web/src/index.css` (Dark Observatory Monograph CSS custom properties, typography, flat 1px plate rules, tabular numerals, reduced-motion, focus-visible)

- [ ] **Step 1: Remove legacy files and uninstall `three` / `@types/three`**
- [ ] **Step 2: Update `index.html` and `src/index.css` with exact design tokens and typography**

---

### Task 3: Bilingual Dictionary (`EN` / `ID`), Manuscript Metadata & App Context

**Files:**
- Create: `ml-comparison-web/src/data/manuscriptMeta.ts` (Table 1 Feature Domains, Table 2 Optuna Search Spaces, Table 4 Implementation Specs, Table 12 Vo et al. 2026 Cross-Study Benchmark, 3-Tier Institutional Intervention Protocol, 4 Threats to Validity, Study/UCI BibTeX & APA Citations, Key References `[1]–[40]` curated list)
- Create: `ml-comparison-web/src/i18n/types.ts`, `ml-comparison-web/src/i18n/en.ts`, `ml-comparison-web/src/i18n/id.ts`, `ml-comparison-web/src/i18n/context.tsx`

**Interfaces:**
- Produces: `useMonograph()` hook returning `{ locale, setLocale, depth, setDepth, t }` (`locale: 'en' | 'id'`, `depth: 'public' | 'researcher'`, `t: Dictionary`).

- [ ] **Step 1: Author `manuscriptMeta.ts` with exact verified manuscript tables and anonymized JISI 2026 + UCI citations**
- [ ] **Step 2: Author complete, natural `en.ts` and `id.ts` dictionaries with strict JISI Round 3 scientific wording and matching structural keys**

---

### Task 4: Monograph Layout Shell & Reusable Primitives

**Files:**
- Create: `ml-comparison-web/src/components/layout/MonographShell.tsx` (272px fixed desktop left rail `#090D16` with colophon, live scroll-spy active flag on 7 chapters, `EN | ID` switch, `Public | Researcher` depth toggle; responsive `< 1024px` sticky topbar + accessible slide-over TOC drawer)
- Create: `ml-comparison-web/src/components/layout/Primitives.tsx` (`Chapter`, `FigurePlate`, `TechnicalDisclosure` respecting global `depth`, `KpiStrip`, `AlgorithmLegend`)

- [ ] **Step 1: Build `Primitives.tsx` and `MonographShell.tsx` honoring the Direction Contract**

---

### Task 5: 11 Native Interactive Figure Plates (`src/components/charts/`)

**Files:**
- Create:
  - `EquivalenceForestPlot.tsx` (`FIG. 01`: 95% Bootstrap CI forest plot over `±2.5%` shaded zone, explicitly highlighting CatBoost–LightGBM `+2.71%` boundary overhang)
  - `PipelineFlowDiagram.tsx` (`FIG. 02`: Interactive 5-stage leak-free methodology flow with click-to-inspect safeguards)
  - `CohortDistributionChart.tsx` (`FIG. 03`: Full / Train / Test class distribution switcher + cohort profile bars)
  - `AblationDeltaChart.tsx` (`FIG. 04`: 36 vs 41 features paired slope/bar comparison toggling Accuracy, Macro F1, Weighted F1, Enrolled F1)
  - `CorrelationHeatmap.tsx` (`FIG. 05`: Interactive lower-triangle Pearson correlation heatmap with cell hover inspector)
  - `BenchmarkExplorerChart.tsx` (`FIG. 06`: 3-mode explorer — Metric Bars, Operational Frontier Scatter with `±2.5%` equivalence band, 5-Fold CV Stability strip plot)
  - `McNemarInspector.tsx` (`FIG. 07`: Interactive 2×2 concordant/discordant matrix for all 3 model pairs)
  - `ConfusionMatrixPlate.tsx` (`FIG. 08`: 3×3 matrix with model tabs + `Compare All 3`, Raw Counts / Row % toggle, crimson `Dropout→Graduate` blind-spot frame)
  - `RocCurvePlate.tsx` (`FIG. 09`: One-vs-Rest ROC curves with simultaneous ghost reference traces for non-selected models + hover readout)
  - `ReliabilityDiagramPlate.tsx` (`FIG. 10`: Class-wise calibration curves vs 45° diagonal with ghost reference overlays + Brier loss bars)
  - `FeatureImportancePlate.tsx` (`FIG. 11`: Top-20 normalized horizontal bars with Consensus/Model tabs, LightGBM `Gain / Split` toggle, ghost comparison markers, and engineered-feature tags)

- [ ] **Step 1: Implement `FIG. 01` through `FIG. 06`**
- [ ] **Step 2: Implement `FIG. 07` through `FIG. 11`**

---

### Task 6: Assemble All 7 Monograph Chapters & Wire `App.tsx`

**Files:**
- Create: `VerdictSection.tsx`, `MethodologySection.tsx`, `AblationSection.tsx`, `BenchmarkSection.tsx`, `ErrorCalibrationSection.tsx`, `FeaturesInternalsSection.tsx`, `PolicyValiditySection.tsx`
- Modify: `ml-comparison-web/src/App.tsx`, `ml-comparison-web/README.md`

- [ ] **Step 1: Build Chapters 01–04**
- [ ] **Step 2: Build Chapters 05–07 and wire `App.tsx` + `MonographProvider`**
- [ ] **Step 3: Run `npm run build` (`tsc -b && vite build`) and fix any TypeScript or bundling issues**

---

### Task 7: Visual Inspection, Mechanical Detector, Independent Finish Review & `DESIGN.md`

**Files:**
- Verify: `ml-comparison-web/dist/` via preview server + desktop (`1440px`) and mobile (`390px`) browser screenshots in `.impeccable/review/`
- Run: `impeccable.cmd detect --json` on changed files
- Spawn: fresh `impeccable` finish reviewer subagent against Direction Contract, craft floor, and screenshots; fix any material issues and verify verdict
- Create: `DESIGN.md` and `.impeccable/design.json` documenting the shipped Dark Observatory Monograph design system
