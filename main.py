# -*- coding: utf-8 -*-
"""
main.py -- Entry point utama proyek perbandingan boosting.

Alur:
  1. Load & split dataset
  2. Feature engineering (pipeline fit-transform)
  3. Hyperparameter tuning dengan Optuna
  4. Cross-validation pada best params
  5. Final training pada seluruh train set
  6. Evaluasi komprehensif pada test set
  7. Visualisasi
  8. Simpan laporan & model
"""

import time
import warnings
import argparse
import numpy as np

warnings.filterwarnings("ignore")

from src.config import N_OPTUNA_TRIALS
from src.data_loader import load_data
from src.feature_engineering import build_pipeline
from src.trainer import tune_all_models, run_cv_all_models, train_final_models
from src.evaluator import evaluate_all_models, save_reports
from src.visualizer import generate_all_plots


def parse_args():
    parser = argparse.ArgumentParser(
        description="Perbandingan XGBoost vs LightGBM vs CatBoost – Student Dropout"
    )
    parser.add_argument(
        "--trials",
        type=int,
        default=N_OPTUNA_TRIALS,
        help=f"Jumlah Optuna trials per model (default: {N_OPTUNA_TRIALS})",
    )
    parser.add_argument(
        "--skip-tuning",
        action="store_true",
        help="Lewati Optuna tuning, gunakan hyperparameter default",
    )
    parser.add_argument(
        "--no-plots",
        action="store_true",
        help="Lewati pembuatan visualisasi",
    )
    return parser.parse_args()


def main():
    args = parse_args()
    t_start = time.perf_counter()

    print("=" * 65)
    print("  Student Dropout & Academic Success – Boosting Comparison")
    print("  XGBoost vs LightGBM vs CatBoost")
    print("=" * 65)

    # ── 1. Load Data ──────────────────────────────────────────────────────────
    print("\n[Step 1/6] Loading dataset...")
    X_train_raw, X_test_raw, y_train, y_test, feature_names, df = load_data()

    # ── 2. Feature Engineering ────────────────────────────────────────────────
    print("\n[Step 2/6] Feature engineering...")
    pipeline = build_pipeline(apply_scaling=False)
    X_train = pipeline.fit_transform(X_train_raw)
    X_test = pipeline.transform(X_test_raw)
    print(
        f"  Fitur sebelum: {X_train_raw.shape[1]} -> "
        f"setelah: {X_train.shape[1]} (+5 fitur turunan)"
    )

    # ── 3. Hyperparameter Tuning ──────────────────────────────────────────────
    if args.skip_tuning:
        print("\n[Step 3/6] Melewati tuning – menggunakan hyperparameter default...")
        # Gunakan default params (dict kosong → model pakai default di models.py)
        best_params_dict = {"XGBoost": {}, "LightGBM": {}, "CatBoost": {}}
        studies_dict = {}
    else:
        print(f"\n[Step 3/6] Optuna hyperparameter tuning ({args.trials} trials/model)...")
        best_params_dict, studies_dict = tune_all_models(X_train, y_train, n_trials=args.trials)

    # ── 4. Cross-Validation ───────────────────────────────────────────────────
    print("\n[Step 4/6] Stratified 5-Fold Cross-Validation...")
    cv_results = run_cv_all_models(X_train, y_train, best_params_dict)

    # ── 5. Final Training ─────────────────────────────────────────────────────
    print("\n[Step 5/6] Final training pada seluruh training set...")
    trained_models = train_final_models(X_train, y_train, best_params_dict)

    # ── 6. Evaluasi ───────────────────────────────────────────────────────────
    print("\n[Step 6/6] Evaluasi komprehensif pada test set...")
    all_metrics = evaluate_all_models(trained_models, X_test, y_test)

    # ── Save Reports ──────────────────────────────────────────────────────────
    save_reports(all_metrics, cv_results, best_params_dict)

    # ── Save Models ───────────────────────────────────────────────────────────
    print("\n[Save] Menyimpan trained models...")
    for model in trained_models.values():
        model.save()

    # ── 7. Visualisasi ────────────────────────────────────────────────────────
    if not args.no_plots:
        generate_all_plots(
            all_metrics=all_metrics,
            cv_results=cv_results,
            trained_models=trained_models,
            y_train=y_train,
            y_test=y_test,
            df=df,
        )

    # ── Done ──────────────────────────────────────────────────────────────────
    t_total = time.perf_counter() - t_start
    print(f"\n[DONE] Selesai! Total waktu eksekusi: {t_total/60:.1f} menit ({t_total:.0f} detik)")
    print("   Output tersimpan di folder: outputs/")


if __name__ == "__main__":
    main()
