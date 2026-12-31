# Student Dropout & Academic Success | Boosting Comparison

> Proyek perbandingan ilmiah antara **XGBoost**, **LightGBM**, dan **CatBoost** pada dataset [UCI Predict Students' Dropout and Academic Success](https://archive.ics.uci.edu/dataset/697/predict+students+dropout+and+academic+success) (`N = 4.424`, 41 fitur), dilengkapi aplikasi web penelitian interaktif **BoostEd** (`web/`).

---

## Publikasi Resmi

Artikel ilmiah dari proyek ini telah resmi terbit (*Open Access*, CC BY 4.0) pada **Journal of Information Systems and Informatics (JISI)** (SINTA 2):

> **Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction**  
> **Lyon Ambrosio Djuanda** & **Riza Arifudin** | *Universitas Negeri Semarang*  
> *Journal of Information Systems and Informatics*, Vol. 8, No. 6, pp. 7323–7354, December 2026  
> **DOI:** [https://doi.org/10.63158/journalisi.v8i6.1963](https://doi.org/10.63158/journalisi.v8i6.1963) · **Artikel:** [JournalISI](https://journal-isi.org/index.php/isi/article/view/1963) · **PDF:** [Download VoR](https://journal-isi.org/index.php/isi/article/download/1963/1116)

> **Catatan *Extended Companion*:** Seluruh metrik inti holdout (akurasi `78,53%` / `77,85%` / `77,51%`, Macro F1 `0,7179`, ROC-AUC `0,8950`, confusion matrix, 5-fold CV, dan uji McNemar 2×2) identik 100% dengan PDF terbitan resmi. Repositori lokal (`outputs/reports/`, `manuscript/Full_Manuscript.md`, dan aplikasi web `web/`) juga menyertakan diagnostik lanjutan berupa studi ablasi 36 vs. 41 fitur, 95% bootstrap equivalence CI (±2,5%), kalibrasi Brier 10-bin, benchmark timing 10-run, serta pembanding kohort identik Vo et al. (2026).

```bibtex
@article{djuanda2026comparison,
  author  = {Djuanda, Lyon Ambrosio and Arifudin, Riza},
  title   = {Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction},
  journal = {Journal of Information Systems and Informatics},
  volume  = {8},
  number  = {6},
  pages   = {7323--7354},
  month   = dec,
  year    = {2026},
  issn    = {2656-4882},
  doi     = {10.63158/journalisi.v8i6.1963},
  url     = {https://journal-isi.org/index.php/isi/article/view/1963}
}
```

---

## Ringkasan Hasil Utama (Holdout `N = 885`, 41 Fitur)

| Model | Accuracy | Macro F1 | Weighted F1 | Macro ROC-AUC | Mean Brier | Final Fit (10-run) | Batch Inference (10-run) |
|:---|---:|---:|---:|---:|---:|---:|---:|
| **CatBoost** | **78,53%** | **0,7179** | **0,7760** | 0,8945 | **0,1044** | 0,5081 ± 0,0556 s | **0,0026 ± 0,0002 ms/mhs** |
| **XGBoost** | 77,85% | 0,7172 | 0,7725 | **0,8950** | 0,1048 | 1,2679 ± 0,1628 s | 0,0072 ± 0,0009 ms/mhs |
| **LightGBM** | 77,51% | 0,7139 | 0,7678 | 0,8946 | 0,1054 | **0,1405 ± 0,0252 s** | 0,0049 ± 0,0001 ms/mhs |

- **Kesetaraan Statistik:** Seluruh uji McNemar berpasangan menunjukkan `p ≥ 0,2806` dan seluruh 95% bootstrap CI selisih akurasi melintasi nol, sehingga tidak ada perbedaan performa prediktif yang signifikan secara statistik antar ketiga arsitektur.
- **Keunggulan Operasional:** Pemilihan model ditentukan oleh kendala produksi: **CatBoost** unggul pada latensi inferensi batch (`0,0026 ms/mahasiswa`, ~2,8× lebih cepat dari XGBoost), sedangkan **LightGBM** paling cepat untuk retraining berkala (`0,1405 s` rata-rata 10-run).
- **Dampak Feature Engineering:** Penambahan 5 fitur turunan progresi akademik (36 → 41 fitur) menaikkan akurasi holdout pada semua model (`+1,58 pp` CatBoost, `+0,56 pp` LightGBM, `+0,45 pp` XGBoost).
- **Cakupan Intervensi:** Skema triase empat tingkat (Tier 1–3) menangkap **87,0%** kasus dropout aktual pada kohort holdout.

---

## Struktur Proyek

```text
.
├── data/
│   ├── data.csv                 # Dataset UCI #697 (4.424 mahasiswa, 36 fitur mentah)
│   └── README.md                # Kamus 36 variabel, metadata, dan atribusi dataset
├── src/
│   ├── config.py                # Konfigurasi global & ruang pencarian Optuna
│   ├── data_loader.py           # Load, clean, encode target, dan split 80/20 stratified (seed 42)
│   ├── feature_engineering.py   # Pipeline 5 fitur turunan progresi akademik (tanpa leakage)
│   ├── models.py                # Wrapper XGBoost, LightGBM, CatBoost
│   ├── trainer.py               # Optuna TPE tuning (50 trials/model) + Stratified 5-Fold CV
│   ├── evaluator.py             # Evaluasi 10+ metrik & penyimpanan laporan
│   └── visualizer.py            # Generator plot resolusi tinggi untuk analisis & naskah
├── scripts/
│   ├── export_web_data.py       # Ekstraktor data terverifikasi ke web/src/data/*.ts
│   ├── generate_flowchart.py    # Generator diagram alur penelitian (00_research_steps.png)
│   └── README.md                # Dokumentasi lengkap skrip utilitas
├── web/                         # Aplikasi web interaktif BoostEd (Next.js 16 + React 19 + Tailwind v4 + D3)
│   ├── src/                     # App Router, 9 bab interaktif, UI kit, data terverifikasi, tokens
│   └── README.md                # Panduan arsitektur, bab interaktif, build & deployment BoostEd
├── outputs/
│   ├── models/                  # Model terlatih: catboost.cbm, lightgbm.pkl, xgboost.pkl
│   ├── figures/                 # 13 figur PNG resolusi tinggi untuk analisis & naskah
│   └── reports/                 # 9 file laporan CSV & JSON (metrik, ablasi, CI, kalibrasi, timing)
├── manuscript/                  # Naskah ilmiah JISI, cover letter revisi, & laporan publikasi UNNES
├── archives/                    # Arsip snapshot / zip distribusi (diabaikan git)
├── PRODUCT.md                   # Spesifikasi produk & prinsip dual-audience BoostEd
├── DESIGN_SYSTEM.md             # Arsitektur desain, token OKLCH, Exception Registry & kontrak cetak
├── DESIGN_ROADMAP.md            # Evolution Ledger (Pass 1–6+), scorecard 12 dimensi & anti-regression locks
├── DESIGN_QA_CHECKLIST.md       # Daftar cek QA permanen (WCAG, print A4 PDF, pointer, build)
├── DESIGN.md                    # Arsip historis draf desain awal (non-aktif, merujuk DESIGN_SYSTEM.md)
├── main.py                      # Entry point utama pipeline machine learning
├── requirements.txt             # Dependensi Python
├── .editorconfig                # Standarisasi format editor / IDE
└── .gitignore                   # Filter cache, environment, dan arsip lokal
```

---

## Cara Menjalankan

### 1. Pipeline Machine Learning (Python)

Install dependensi terlebih dahulu:

```bash
pip install -r requirements.txt
```

Jalankan pipeline lengkap (Optuna 50 trials/model + 5-Fold CV + evaluasi + visualisasi):

```bash
python main.py
```

#### Opsi CLI `main.py`

| Flag | Deskripsi |
|:---|:---|
| `--trials N` | Jumlah Optuna trials per model (default: `50`) |
| `--skip-tuning` | Lewati Optuna, gunakan hyperparameter default |
| `--no-plots` | Lewati pembuatan visualisasi PNG |

Contoh cepat tanpa tuning atau tuning intensif:

```bash
python main.py --skip-tuning
python main.py --trials 100
```

### 2. Regenerasi Data untuk Aplikasi Web

Untuk menyinkronkan ulang `web/src/data/extractedData.ts` dan `web/src/data/referencesData.ts` langsung dari model terlatih, laporan evaluasi, dan daftar pustaka naskah:

```bash
python scripts/export_web_data.py
```

### 3. Aplikasi Web Interaktif BoostEd (`web/`)

BoostEd adalah monograf riset statis berbahasa Inggris yang dibangun dengan **Next.js 16.5.3 (App Router, Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion**, dan **D3** (tanpa backend dan tanpa data dummy; seluruh visualisasi digambar langsung di browser dari ekspor data nyata).

```bash
cd web
npm install
npm run dev          # http://localhost:3000
```

Validasi penuh sebelum rilis:

```bash
cd web
npx tsc --noEmit     # Cek TypeScript ketat
npm run lint         # Cek ESLint
npm run build        # Production static build (/, /_not-found, /icon.svg, /opengraph-image)
```

Lihat [`web/README.md`](./web/README.md) untuk daftar lengkap 9 bab interaktif, fitur ekspor `.bib` / Markdown / cetak A4 PDF, dan konfigurasi `NEXT_PUBLIC_SITE_URL`.

---

## Dataset

| Atribut | Detail |
|:---|:---|
| Sumber | UCI Machine Learning Repository (Dataset #697) |
| Institusi Kohort | Polytechnic Institute of Portalegre, Portugal (17 program studi) |
| Jumlah Instansi | 4.424 mahasiswa |
| Jumlah Fitur | 36 mentah + 5 fitur turunan progresi (`41` total) |
| Target | `Dropout` (32,1%), `Enrolled` (17,9%), `Graduate` (49,9%) |
| Missing Values | Tidak ada (`0`) |
| Split | 80% Train (`3.539`) / 20% Holdout Test (`885`), stratified `seed = 42` |

### Kategori Fitur

- **Demografi:** status pernikahan, jenis kelamin, usia saat masuk, kewarganegaraan, status displaced & kebutuhan khusus.
- **Jalur Akademik:** mode aplikasi, urutan pilihan, program studi, jadwal siang/malam, kualifikasi & nilai masuk.
- **Sosio-Ekonomi:** kualifikasi & pekerjaan orang tua, status beasiswa, tunggakan, ketepatan bayar SPP.
- **Kinerja Akademik:** jumlah mata kuliah terdaftar, dievaluasi, lulus, nilai rata-rata semester 1 & 2.
- **Makroekonomi:** tingkat pengangguran, inflasi, dan PDB.
- **Fitur Turunan (5 fitur):** `approval_rate_sem1`, `approval_rate_sem2`, `grade_improvement`, `total_approved`, `overall_pass_rate`.

Lihat kamus 36 variabel selengkapnya di [`data/README.md`](./data/README.md).

---

## Arsitektur Model & Alur Pipeline

- **XGBoost:** Gradient boosting dengan regularisasi L1/L2 dan konstruksi pohon histogram (`tree_method='hist'`). ([Chen & Guestrin, 2016](https://arxiv.org/abs/1603.02754))
- **LightGBM:** Gradient boosting berbasis histogram dengan *leaf-wise tree growth* dan *Exclusive Feature Bundling*. ([Ke et al., 2017](https://papers.nips.cc/paper/2017/hash/6449f44a102fde848669bdd9eb6b76fa-Abstract.html))
- **CatBoost:** *Symmetric oblivious trees* dengan *ordered boosting* untuk inferensi batch bebas cabang yang sangat cepat. ([Prokhorenkova et al., 2018](https://arxiv.org/abs/1706.09516))

```text
data/data.csv (4.424 × 36)
  ↓  src/data_loader.py          | Clean, encode target, stratified 80/20 split (seed 42)
  ↓  src/feature_engineering.py  | Tambah 5 fitur turunan progresi (fit hanya di train set)
  ↓  src/trainer.py              | Optuna TPE (50 trials/model) + Stratified 5-Fold CV + final fit
  ↓  src/evaluator.py            | Evaluasi 10+ metrik & simpan outputs/reports/*
  ↓  src/visualizer.py           | Simpan plot resolusi tinggi ke outputs/figures/*
  ↓  scripts/export_web_data.py  | Verifikasi paritas laporan & ekspor ke web/src/data/*.ts
```

---

## Output Laporan (`outputs/reports/`)

| File | Isi |
|:---|:---|
| `model_comparison.csv` | Ringkasan metrik utama holdout untuk XGBoost, LightGBM, dan CatBoost |
| `cv_results.csv` | Skor per fold dari Stratified 5-Fold Cross-Validation |
| `best_hyperparameters.csv` | Hyperparameter terbaik hasil Optuna TPE per model |
| `ablation_study_results.csv` | Perbandingan lengkap 36 fitur mentah vs. 41 fitur rekayasa |
| `bootstrap_ci_results.csv` | 95% bootstrap confidence interval selisih akurasi antar pasangan model |
| `calibration_results.csv` | Skor Brier per kelas (`Dropout`, `Enrolled`, `Graduate`) & rata-rata |
| `timing_benchmark.csv` | Benchmark waktu pelatihan & inferensi batch 10 pengulangan (2 warmup, `N = 885`) |
| `complete_configurations.json` | Konfigurasi lengkap model & ruang pencarian hyperparameter |
| `environment_report.json` | Spesifikasi perangkat keras, OS, Python, dan versi pustaka eksperimen |

---

## Output Visualisasi (`outputs/figures/`)

| # | Nama File | Deskripsi |
|:--|:---|:---|
| 0 | `00_research_steps.png` | Diagram alur metodologi penelitian (`scripts/generate_flowchart.py`) |
| 1 | `01_class_distribution.png` | Distribusi kelas pada train & holdout test split |
| 2 | `02_correlation_matrix.png` | Matriks korelasi fitur utama |
| 3 | `02_feature_correlation.png` | Heatmap korelasi fitur |
| 4 | `03_confusion_matrices.png` | Confusion matrix ketiga model pada holdout |
| 5 | `04_roc_curves.png` | Kurva ROC *One-vs-Rest* per kelas |
| 6 | `05_radar_chart.png` | Radar chart perbandingan multi-metrik |
| 7 | `06_feature_importance.png` | Peringkat Top-20 feature importance |
| 8 | `07_cv_boxplot.png` | Distribusi skor 5-Fold CV per model |
| 9 | `08_time_vs_accuracy.png` | Trade-off waktu pelatihan vs. akurasi |
| 10 | `09_metrics_bar.png` | Perbandingan batang seluruh metrik evaluasi |
| 11 | `10_per_class_f1.png` | Perbandingan F1-score per kelas (`Dropout`, `Enrolled`, `Graduate`) |
| 12 | `11_reliability_diagrams.png` | Diagram kalibrasi probabilitas (10-bin reliability plot) |

---

## Dokumentasi Terkait

- [`web/README.md`](./web/README.md) | Panduan lengkap aplikasi web interaktif BoostEd (bab, arsitektur, build, deployment).
- [`scripts/README.md`](./scripts/README.md) | Dokumentasi `export_web_data.py` dan `generate_flowchart.py`.
- [`data/README.md`](./data/README.md) | Metadata dan kamus lengkap 36 fitur dataset UCI #697.
- [`PRODUCT.md`](./PRODUCT.md) | Spesifikasi produk dan prinsip desain dual-audience.
- [`DESIGN_GUARDRAILS.md`](./DESIGN_GUARDRAILS.md) | Ringkasan 1 halaman seluruh aturan anti-regresi & standar kontributor BoostEd.
- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) | Sistem desain BoostEd (token OKLCH, tipografi 2-font, Exception Registry `EX-01`–`EX-07`, kontrak aksesibilitas & cetak A4).
- [`DESIGN_ROADMAP.md`](./DESIGN_ROADMAP.md) | Evolution Ledger (Pass 1–6+), scorecard 12 dimensi, dan anti-regression locks.
- [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md) | Daftar cek QA permanen sebelum rilis.

---

## Referensi Dataset

> Realinho, V., Vieira Martins, M., Machado, J., & Baptista, L. (2021).  
> **Predict Students' Dropout and Academic Success.**  
> UCI Machine Learning Repository. https://doi.org/10.24432/C5MC89 (CC BY 4.0)
