"""
evaluator.py – Evaluasi komprehensif semua model.

Metrik yang dihitung:
  - Accuracy
  - Precision, Recall, F1 (macro & weighted)
  - Cohen's Kappa
  - Matthews Correlation Coefficient (MCC)
  - ROC-AUC (OvR, macro)
  - Confusion Matrix
  - Inference time (per sampel, dalam ms)
"""

import time
import numpy as np
import pandas as pd
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    cohen_kappa_score,
    matthews_corrcoef,
    roc_auc_score,
    confusion_matrix,
    classification_report,
)

from src.config import CLASS_NAMES, REPORTS_DIR


def evaluate_model(model, X_test: np.ndarray, y_test: np.ndarray) -> dict:
    """
    Mengevaluasi satu model dan mengembalikan dict metrik lengkap.
    """
    # Prediksi & waktu inferensi
    t0 = time.perf_counter()
    y_pred = model.predict(X_test)
    inference_time_total = time.perf_counter() - t0
    inference_time_ms_per_sample = (inference_time_total / len(X_test)) * 1000

    y_proba = model.predict_proba(X_test)

    metrics = {
        "model": model.name,
        "accuracy": accuracy_score(y_test, y_pred),
        "precision_macro": precision_score(y_test, y_pred, average="macro", zero_division=0),
        "recall_macro": recall_score(y_test, y_pred, average="macro", zero_division=0),
        "f1_macro": f1_score(y_test, y_pred, average="macro", zero_division=0),
        "precision_weighted": precision_score(y_test, y_pred, average="weighted", zero_division=0),
        "recall_weighted": recall_score(y_test, y_pred, average="weighted", zero_division=0),
        "f1_weighted": f1_score(y_test, y_pred, average="weighted", zero_division=0),
        "cohen_kappa": cohen_kappa_score(y_test, y_pred),
        "mcc": matthews_corrcoef(y_test, y_pred),
        "roc_auc_ovr_macro": roc_auc_score(
            y_test, y_proba, multi_class="ovr", average="macro"
        ),
        "train_time_sec": model.train_time_sec,
        "inference_time_ms_per_sample": inference_time_ms_per_sample,
        # Internal: simpan untuk visualisasi
        "_y_pred": y_pred,
        "_y_proba": y_proba,
        "_confusion_matrix": confusion_matrix(y_test, y_pred),
    }

    return metrics


def evaluate_all_models(trained_models: dict, X_test: np.ndarray, y_test: np.ndarray) -> list[dict]:
    """
    Evaluasi semua model dan cetak ringkasan.
    Mengembalikan list of metrics dicts.
    """
    all_metrics = []

    for model_name, model in trained_models.items():
        print(f"  [Eval] Mengevaluasi {model_name}...")
        metrics = evaluate_model(model, X_test, y_test)
        all_metrics.append(metrics)

        print(f"\n  ── {model_name} ──────────────────────────")
        print(f"     Accuracy          : {metrics['accuracy']:.4f}")
        print(f"     F1 (macro)        : {metrics['f1_macro']:.4f}")
        print(f"     F1 (weighted)     : {metrics['f1_weighted']:.4f}")
        print(f"     ROC-AUC (macro)   : {metrics['roc_auc_ovr_macro']:.4f}")
        print(f"     Cohen's Kappa     : {metrics['cohen_kappa']:.4f}")
        print(f"     MCC               : {metrics['mcc']:.4f}")
        print(f"     Train time        : {metrics['train_time_sec']:.2f} s")
        print(f"     Inference (ms/smp): {metrics['inference_time_ms_per_sample']:.4f}")

        # Classification report per kelas
        print(f"\n  Classification Report – {model_name}:")
        print(
            classification_report(
                y_test,
                metrics["_y_pred"],
                target_names=CLASS_NAMES,
                digits=4,
            )
        )

    return all_metrics


def build_comparison_table(all_metrics: list[dict]) -> pd.DataFrame:
    """
    Membuat DataFrame ringkasan perbandingan semua model.
    """
    rows = []
    for m in all_metrics:
        rows.append(
            {
                "Model": m["model"],
                "Accuracy": round(m["accuracy"], 4),
                "F1 Macro": round(m["f1_macro"], 4),
                "F1 Weighted": round(m["f1_weighted"], 4),
                "Precision (W)": round(m["precision_weighted"], 4),
                "Recall (W)": round(m["recall_weighted"], 4),
                "ROC-AUC": round(m["roc_auc_ovr_macro"], 4),
                "Kappa": round(m["cohen_kappa"], 4),
                "MCC": round(m["mcc"], 4),
                "Train Time (s)": round(m["train_time_sec"], 2),
                "Infer (ms/smp)": round(m["inference_time_ms_per_sample"], 4),
            }
        )
    df = pd.DataFrame(rows).set_index("Model")
    return df


def save_reports(
    all_metrics: list[dict],
    cv_results: dict,
    best_params_dict: dict,
) -> None:
    """Simpan semua laporan ke CSV."""
    # 1) Comparison table
    comp_df = build_comparison_table(all_metrics)
    comp_path = REPORTS_DIR / "model_comparison.csv"
    comp_df.to_csv(comp_path)
    print(f"\n[Report] Tabel perbandingan disimpan → {comp_path}")

    # 2) CV results
    cv_rows = []
    for model_name, cv_data in cv_results.items():
        for fold_i, score in enumerate(cv_data["folds"]):
            cv_rows.append(
                {"Model": model_name, "Fold": fold_i + 1, "F1_Weighted": round(score, 4)}
            )
    cv_df = pd.DataFrame(cv_rows)
    cv_path = REPORTS_DIR / "cv_results.csv"
    cv_df.to_csv(cv_path, index=False)
    print(f"[Report] Hasil CV disimpan → {cv_path}")

    # 3) Best hyperparameters
    params_rows = []
    for model_name, params in best_params_dict.items():
        for param_name, param_val in params.items():
            params_rows.append(
                {"Model": model_name, "Parameter": param_name, "Value": param_val}
            )
    params_df = pd.DataFrame(params_rows)
    params_path = REPORTS_DIR / "best_hyperparameters.csv"
    params_df.to_csv(params_path, index=False)
    print(f"[Report] Best hyperparameters disimpan → {params_path}")

    # Print ringkasan akhir
    print("\n" + "=" * 65)
    print("  RINGKASAN PERBANDINGAN MODEL")
    print("=" * 65)
    print(comp_df.to_string())
    print("=" * 65)
