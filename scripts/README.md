# Utility Scripts

Direktori ini berisi skrip utilitas pendukung untuk sinkronisasi data aplikasi web **Beacon** dan pembuatan aset metodologi penelitian:

- `export_web_data.py`: Ekstraktor data offline terverifikasi untuk aplikasi web `web/`. Memuat dataset mentah (`data/data.csv`), split 80/20 stratified (`seed = 42`), model terlatih (`outputs/models/*`), seluruh laporan evaluasi (`outputs/reports/*`), serta daftar pustaka naskah (`manuscript/05_References.md`), memvalidasi paritas metrik secara eksak terhadap laporan CSV/JSON, lalu mengekspor data TypeScript statis ke:
  - `web/src/data/extractedData.ts`
  - `web/src/data/referencesData.ts`
- `generate_flowchart.py`: Menghasilkan diagram alur metodologi penelitian (*research steps flowchart*) resolusi tinggi (300 DPI) ke `outputs/figures/00_research_steps.png`, lalu otomatis membersihkan gambar mentah sementara setelah pemotongan rasio selesai.

## Cara Menjalankan

Jalankan dari **root repositori** (dengan dependensi pada `requirements.txt` terpasang):

```bash
# Regenerasi data terverifikasi & daftar pustaka untuk aplikasi web Beacon
python scripts/export_web_data.py

# Menghasilkan diagram alur penelitian (outputs/figures/00_research_steps.png)
python scripts/generate_flowchart.py
```
