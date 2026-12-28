# Student Dropout & Academic Success – Boosting Comparison

> Proyek perbandingan profesional antara **XGBoost**, **LightGBM**, dan **CatBoost**
> pada dataset [UCI Predict Students' Dropout and Academic Success](https://archive.ics.uci.edu/dataset/697/predict+students+dropout+and+academic+success), dilengkapi aplikasi web interaktif **Beacon** (`web/`).

---

## 📄 Publikasi Resmi

Artikel ilmiah dari proyek ini telah resmi terbit (*Open Access*, CC BY 4.0) pada **Journal of Information Systems and Informatics (JISI)** (SINTA 2):

> **Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction**  
> **Lyon Ambrosio Djuanda** & **Riza Arifudin** — *Universitas Negeri Semarang*  
> *Journal of Information Systems and Informatics*, Vol. 8, No. 6, pp. 7323–7354, December 2026  
> **DOI:** [https://doi.org/10.63158/journalisi.v8i6.1963](https://doi.org/10.63158/journalisi.v8i6.1963) · **Artikel:** [JournalISI](https://journal-isi.org/index.php/isi/article/view/1963) · **PDF:** [Download VoR](https://journal-isi.org/index.php/isi/article/download/1963/1116)

> **Catatan *Extended Companion*:** Seluruh metrik inti holdout (akurasi 78,53% / 77,85% / 77,51%, Macro F1 71,79%, ROC-AUC 0,8950, confusion matrix, 5-fold CV, dan uji McNemar 2×2) identik 100% dengan PDF terbitan resmi. Repositori lokal (`outputs/reports/`, `manuscript/Full_Manuscript.md`, dan aplikasi web `web/`) juga menyertakan diagnostik lanjutan berupa studi ablasi 36 vs. 41 fitur, 95% bootstrap equivalence CI (±2,5%), kalibrasi Brier 10-bin, benchmark timing 10-run, serta pembanding kohort identik Vo et al. (2026).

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

## 📂 Struktur Proyek

```
.
├── data/
│   ├── data.csv               # Dataset (4.424 mahasiswa, 36 fitur)
│   └── README.md              # Deskripsi dataset lengkap
├── src/
│   ├── config.py              # Konfigurasi global & hyperparameter search spaces
│   ├── data_loader.py         # Load, clean, dan split dataset
│   ├── feature_engineering.py # Feature engineering pipeline (5 fitur turunan)
│   ├── models.py              # Wrapper XGBoost, LightGBM, CatBoost
│   ├── trainer.py             # Optuna tuning + Stratified K-Fold CV
│   ├── evaluator.py           # Evaluasi 10+ metrik
│   └── visualizer.py          # 10 plot profesional
├── scripts/
│   ├── export_web_data.py     # Ekstraktor data terverifikasi untuk aplikasi web Beacon
│   ├── generate_flowchart.py  # Generator diagram alur penelitian metodologi
│   └── README.md              # Dokumentasi skrip utilitas pendukung
├── web/                       # Aplikasi web interaktif Beacon (Next.js 16 + D3 + Tailwind v4)
├── outputs/
│   ├── models/                # Saved models (XGB, LGBM, CB)
│   ├── figures/               # Semua visualisasi & plot resolusi tinggi
│   └── reports/               # Laporan evaluasi, metrik, ablasi, bootstrap CI, & kalibrasi
├── archives/                  # Arsip snapshot / zip distribusi (diabaikan git)
├── manuscript/                # Naskah ilmiah, cover letter revisi, & laporan publikasi UNNES
├── DESIGN_SYSTEM.md           # Arsitektur desain, token, aksesibilitas & aturan cetak Beacon
├── DESIGN_ROADMAP.md          # Evolution Ledger, keputusan Design Council & Maturity Matrix
├── DESIGN_QA_CHECKLIST.md     # Daftar cek QA permanen (WCAG, print PDF, pointer & build)
├── main.py                    # Entry point utama pipeline ML
├── requirements.txt           # Dependensi Python
├── .editorconfig              # Standarisasi format editor / IDE
└── .gitignore                 # Filter file sampah, cache, dan file lokal
```

---

## 🚀 Cara Menjalankan

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Jalankan Pipeline Lengkap (dengan Optuna tuning)

```bash
python main.py
```

### Opsi CLI

| Flag | Deskripsi |
|:---|:---|
| `--trials N` | Jumlah Optuna trials per model (default: 50) |
| `--skip-tuning` | Lewati Optuna, gunakan hyperparameter default |
| `--no-plots` | Lewati pembuatan visualisasi |

**Contoh – cepat tanpa tuning:**
```bash
python main.py --skip-tuning
```

**Contoh – tuning intensif (100 trials):**
```bash
python main.py --trials 100
```

### Menjalankan Aplikasi Web Interaktif Beacon (`web/`)

```bash
cd web
npm install
npm run dev      # http://localhost:3000
```

Lihat [`web/README.md`](./web/README.md) untuk daftar lengkap bab interaktif, regenerasi data (`python scripts/export_web_data.py`), dan konfigurasi `NEXT_PUBLIC_SITE_URL`.

---

## 📊 Dataset

| Atribut | Detail |
|:---|:---|
| Sumber | UCI Machine Learning Repository |
| Jumlah Instansi | 4.424 mahasiswa |
| Jumlah Fitur | 36 (+ 5 fitur turunan dari feature engineering) |
| Target | `Dropout`, `Enrolled`, `Graduate` |
| Missing Values | Tidak ada |
| Split | 80% Train / 20% Test (stratified) |

### Kategori Fitur

- **Demografi** – status pernikahan, jenis kelamin, usia, kewarganegaraan
- **Path Akademik** – mode aplikasi, kualifikasi sebelumnya, nilai masuk
- **Sosio-Ekonomi** – kualifikasi & pekerjaan orang tua, beasiswa, hutang
- **Kinerja Akademik** – unit semester 1 & 2 (enrolled, approved, grade)
- **Makroekonomi** – unemployment rate, inflation rate, GDP
- **Fitur Turunan** – approval rate, grade improvement, overall pass rate

---

## 🤖 Model

### XGBoost
- Gradient boosting berbasis decision tree dengan regularisasi L1/L2
- Mendukung parallel tree construction dengan algoritma histogram (`tree_method='hist'`)
- Paper: [XGBoost: A Scalable Tree Boosting System](https://arxiv.org/abs/1603.02754)

### LightGBM
- Gradient boosting berbasis histogram dengan Exclusive Feature Bundling (EFB)
- Leaf-wise tree growth → lebih cepat dan efisien pada dataset tabular
- Paper: [LightGBM: A Highly Efficient Gradient Boosting Decision Tree](https://papers.nips.cc/paper/2017/hash/6449f44a102fde848669bdd9eb6b76fa-Abstract.html)

### CatBoost
- Boosting dengan ordered boosting dan native categorical feature handling
- Robust terhadap overfitting
- Paper: [CatBoost: unbiased boosting with categorical features](https://arxiv.org/abs/1706.09516)

---

## 📈 Pipeline

```
Raw CSV
  ↓  data_loader.py      – Load + clean + encode target + 80/20 split
  ↓  feature_engineering – Tambah 5 fitur turunan
  ↓  trainer.py          – Optuna (50 trials/model) → best params
  ↓  trainer.py          – Stratified 5-Fold CV
  ↓  trainer.py          – Final training dengan best params
  ↓  evaluator.py        – 10+ metrik evaluasi
  ↓  visualizer.py       – 10 plot profesional
  ↓  outputs/            – Model, CSV, PNG tersimpan
```

---

## 📉 Output Visualisasi

| # | Nama File | Deskripsi |
|:--|:---|:---|
| 1 | `01_class_distribution.png` | Distribusi kelas train & test |
| 2 | `02_feature_correlation.png` | Heatmap korelasi fitur |
| 3 | `03_confusion_matrices.png` | Confusion matrix ke-3 model |
| 4 | `04_roc_curves.png` | ROC curves per kelas |
| 5 | `05_radar_chart.png` | Radar chart perbandingan metrik |
| 6 | `06_feature_importance.png` | Top-20 feature importance |
| 7 | `07_cv_boxplot.png` | CV score boxplot |
| 8 | `08_time_vs_accuracy.png` | Scatter training time vs accuracy |
| 9 | `09_metrics_bar.png` | Bar chart semua metrik |
| 10 | `10_per_class_f1.png` | F1-score per kelas |

---

## 🗂️ Output Reports

| File | Isi |
|:---|:---|
| `model_comparison.csv` | Tabel ringkasan semua metrik |
| `cv_results.csv` | Skor per fold per model |
| `best_hyperparameters.csv` | Best params hasil Optuna |

---

## ⚙️ Metrik Evaluasi

| Metrik | Keterangan |
|:---|:---|
| **Accuracy** | Proporsi prediksi benar |
| **Precision (Macro & Weighted)** | Presisi rata-rata |
| **Recall (Macro & Weighted)** | Recall rata-rata |
| **F1-Score (Macro & Weighted)** | Harmonic mean precision & recall |
| **Cohen's Kappa** | Persetujuan antar prediksi vs random |
| **MCC** | Matthews Correlation Coefficient |
| **ROC-AUC (OvR Macro)** | Area under ROC curve (multiclass) |
| **Training Time** | Waktu pelatihan (detik) |
| **Inference Time** | Waktu inferensi (ms/sampel) |

---

## 📦 Dependencies

```
xgboost>=2.0.0
lightgbm>=4.0.0
catboost>=1.2.0
scikit-learn>=1.3.0
optuna>=3.4.0
pandas>=2.0.0
numpy>=1.24.0
matplotlib>=3.7.0
seaborn>=0.12.0
joblib>=1.3.0
```

---

## 📄 Referensi Dataset

> Realinho, V., Vieira Martins, M., Machado, J., & Baptista, L. (2021).
> **Predict Students' Dropout and Academic Success.**
> UCI Machine Learning Repository.
> https://doi.org/10.24432/C5MC89
