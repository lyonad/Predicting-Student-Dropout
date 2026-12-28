"""
visualizer.py – Semua visualisasi proyek.

Plot yang dihasilkan:
  1.  class_distribution.png       – Distribusi kelas target
  2.  feature_correlation.png      – Correlation heatmap (top 20 fitur)
  3.  confusion_matrices.png       – Confusion matrix ke-3 model (side-by-side)
  4.  roc_curves.png               – ROC curves per kelas per model
  5.  metrics_radar.png            – Radar chart perbandingan metrik utama
  6.  feature_importance.png       – Top-20 feature importance ke-3 model
  7.  cv_boxplot.png               – CV score boxplot
  8.  train_time_vs_accuracy.png   – Scatter training time vs accuracy
  9.  metrics_bar.png              – Bar chart semua metrik
  10. per_class_f1.png             – F1-score per kelas per model
"""

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import seaborn as sns
from sklearn.metrics import roc_curve, auc
from sklearn.preprocessing import label_binarize
from math import pi

from src.config import (
    CLASS_NAMES,
    FIGURES_DIR,
    ALL_FEATURES,
)
from src.feature_engineering import get_feature_names_engineered
from src.evaluator import build_comparison_table

# ── Global style ──────────────────────────────────────────────────────────────
plt.rcParams.update({
    "figure.dpi": 150,
    "font.family": "DejaVu Sans",
    "axes.spines.top": False,
    "axes.spines.right": False,
    "axes.grid": True,
    "grid.alpha": 0.3,
    "axes.titlesize": 13,
    "axes.labelsize": 11,
})

MODEL_COLORS = {
    "XGBoost":  "#E87040",
    "LightGBM": "#2DA44E",
    "CatBoost": "#6E40C9",
}
CLASS_COLORS = ["#E87040", "#2DA44E", "#6E40C9"]


def _save(fig, name: str):
    path = FIGURES_DIR / name
    fig.savefig(path, bbox_inches="tight")
    plt.close(fig)
    print(f"  [Viz] Disimpan → {path.name}")


# ─────────────────────────────────────────────────────────────────────────────
# 1. Class Distribution
# ─────────────────────────────────────────────────────────────────────────────
def plot_class_distribution(y_train: np.ndarray, y_test: np.ndarray):
    fig, axes = plt.subplots(1, 2, figsize=(10, 4))
    for ax, y, title in zip(axes, [y_train, y_test], ["Training Set", "Test Set"]):
        counts = np.bincount(y)
        bars = ax.bar(CLASS_NAMES, counts, color=CLASS_COLORS, edgecolor="white", linewidth=1.2)
        for bar, cnt in zip(bars, counts):
            ax.text(
                bar.get_x() + bar.get_width() / 2,
                bar.get_height() + 5,
                f"{cnt}\n({cnt/len(y)*100:.1f}%)",
                ha="center", va="bottom", fontsize=10,
            )
        ax.set_title(f"Class Distribution – {title}", fontweight="bold")
        ax.set_ylabel("Count")
        ax.set_ylim(0, max(counts) * 1.2)

    fig.suptitle("Student Status Class Distribution", fontsize=14, fontweight="bold")
    fig.tight_layout()
    _save(fig, "01_class_distribution.png")


# ─────────────────────────────────────────────────────────────────────────────
# 2. Feature Correlation Heatmap
# ─────────────────────────────────────────────────────────────────────────────
def plot_feature_correlation(df: pd.DataFrame):
    # Pilih kolom numerik, top 20 berdasarkan korelasi dengan target
    df_num = df[ALL_FEATURES + ["Target"]].copy()
    corr = df_num.corr()
    target_corr = corr["Target"].drop("Target").abs().sort_values(ascending=False)
    top_features = target_corr.head(20).index.tolist()

    sub_corr = df_num[top_features].corr()

    fig, ax = plt.subplots(figsize=(14, 11))
    mask = np.triu(np.ones_like(sub_corr, dtype=bool), k=1)
    sns.heatmap(
        sub_corr,
        mask=mask,
        annot=True,
        fmt=".2f",
        cmap="coolwarm",
        center=0,
        square=True,
        linewidths=0.4,
        ax=ax,
        annot_kws={"size": 7},
        cbar_kws={"shrink": 0.8},
    )
    ax.set_title("Feature Correlation Heatmap (Top 20 Features by Target Correlation)",
                 fontsize=13, fontweight="bold", pad=12)
    fig.tight_layout()
    _save(fig, "02_feature_correlation.png")


# ─────────────────────────────────────────────────────────────────────────────
# 3. Confusion Matrices
# ─────────────────────────────────────────────────────────────────────────────
def plot_confusion_matrices(all_metrics: list[dict]):
    fig, axes = plt.subplots(1, 3, figsize=(16, 5))

    for ax, metrics in zip(axes, all_metrics):
        cm = metrics["_confusion_matrix"]
        cm_norm = cm.astype(float) / cm.sum(axis=1, keepdims=True)

        sns.heatmap(
            cm_norm,
            annot=cm,
            fmt="d",
            cmap="Blues",
            xticklabels=CLASS_NAMES,
            yticklabels=CLASS_NAMES,
            ax=ax,
            linewidths=0.5,
            cbar=False,
            annot_kws={"size": 13, "weight": "bold"},
        )
        ax.set_title(metrics["model"], fontsize=13, fontweight="bold",
                     color=MODEL_COLORS[metrics["model"]])
        ax.set_xlabel("Predicted Label")
        ax.set_ylabel("True Label")

    fig.suptitle("Confusion Matrices – Test Set", fontsize=15, fontweight="bold")
    fig.tight_layout()
    _save(fig, "03_confusion_matrices.png")


# ─────────────────────────────────────────────────────────────────────────────
# 4. ROC Curves
# ─────────────────────────────────────────────────────────────────────────────
def plot_roc_curves(all_metrics: list[dict], y_test: np.ndarray):
    y_bin = label_binarize(y_test, classes=[0, 1, 2])
    n_classes = y_bin.shape[1]

    fig, axes = plt.subplots(1, 3, figsize=(16, 5), sharey=True)

    for ax, metrics in zip(axes, all_metrics):
        y_proba = metrics["_y_proba"]
        model_color = MODEL_COLORS[metrics["model"]]

        for i, (cls_name, cls_color) in enumerate(zip(CLASS_NAMES, CLASS_COLORS)):
            fpr, tpr, _ = roc_curve(y_bin[:, i], y_proba[:, i])
            roc_auc = auc(fpr, tpr)
            ax.plot(fpr, tpr, color=cls_color, lw=2,
                    label=f"{cls_name} (AUC={roc_auc:.3f})")

        ax.plot([0, 1], [0, 1], "k--", lw=1, alpha=0.5)
        ax.set_xlim([0.0, 1.0])
        ax.set_ylim([0.0, 1.05])
        ax.set_xlabel("False Positive Rate")
        ax.set_ylabel("True Positive Rate")
        ax.set_title(metrics["model"], fontsize=13, fontweight="bold",
                     color=model_color)
        ax.legend(loc="lower right", fontsize=9)

    fig.suptitle("ROC Curves (One-vs-Rest) – Test Set", fontsize=15, fontweight="bold")
    fig.tight_layout()
    _save(fig, "04_roc_curves.png")


# ─────────────────────────────────────────────────────────────────────────────
# 5. Radar Chart Perbandingan Metrik
# ─────────────────────────────────────────────────────────────────────────────
def plot_radar_chart(all_metrics: list[dict]):
    radar_metrics = [
        ("Accuracy", "accuracy"),
        ("F1 Macro", "f1_macro"),
        ("F1 Weighted", "f1_weighted"),
        ("ROC-AUC", "roc_auc_ovr_macro"),
        ("Kappa", "cohen_kappa"),
        ("MCC", "mcc"),
    ]
    labels = [r[0] for r in radar_metrics]
    keys = [r[1] for r in radar_metrics]
    N = len(labels)

    angles = [n / float(N) * 2 * pi for n in range(N)]
    angles += angles[:1]

    fig, ax = plt.subplots(figsize=(7, 7), subplot_kw=dict(polar=True))

    for metrics in all_metrics:
        values = [metrics[k] for k in keys]
        values += values[:1]
        color = MODEL_COLORS[metrics["model"]]
        ax.plot(angles, values, "o-", linewidth=2, color=color, label=metrics["model"])
        ax.fill(angles, values, alpha=0.12, color=color)

    ax.set_xticks(angles[:-1])
    ax.set_xticklabels(labels, size=11)
    ax.set_ylim(0, 1)
    ax.set_yticks([0.2, 0.4, 0.6, 0.8, 1.0])
    ax.set_yticklabels(["0.2", "0.4", "0.6", "0.8", "1.0"], size=8)
    ax.set_title("Model Performance Radar Chart", fontsize=14,
                 fontweight="bold", pad=20)
    ax.legend(loc="upper right", bbox_to_anchor=(1.3, 1.1), fontsize=11)

    fig.tight_layout()
    _save(fig, "05_radar_chart.png")


# ─────────────────────────────────────────────────────────────────────────────
# 6. Feature Importance
# ─────────────────────────────────────────────────────────────────────────────
def plot_feature_importance(trained_models: dict, top_n: int = 20):
    feature_names = get_feature_names_engineered()
    fig, axes = plt.subplots(1, 3, figsize=(18, 8))

    for ax, (model_name, model) in zip(axes, trained_models.items()):
        try:
            importances = model.get_feature_importances()
        except Exception:
            ax.set_title(f"{model_name}\n(N/A)")
            continue

        # Normalise
        importances = importances / importances.sum()

        n = min(top_n, len(feature_names), len(importances))
        indices = np.argsort(importances)[-n:]

        ax.barh(
            [feature_names[i] for i in indices],
            importances[indices],
            color=MODEL_COLORS[model_name],
            edgecolor="white",
        )
        ax.set_title(f"{model_name}\nTop {n} Feature Importance",
                     fontweight="bold", color=MODEL_COLORS[model_name])
        ax.set_xlabel("Normalized Importance")
        ax.tick_params(axis="y", labelsize=8)

    fig.suptitle("Feature Importance Comparison", fontsize=15, fontweight="bold")
    fig.tight_layout()
    _save(fig, "06_feature_importance.png")


# ─────────────────────────────────────────────────────────────────────────────
# 7. CV Boxplot
# ─────────────────────────────────────────────────────────────────────────────
def plot_cv_boxplot(cv_results: dict):
    data = []
    labels = []
    colors = []

    for model_name, cv_data in cv_results.items():
        data.append(cv_data["folds"])
        labels.append(model_name)
        colors.append(MODEL_COLORS[model_name])

    fig, ax = plt.subplots(figsize=(8, 5))
    bp = ax.boxplot(
        data,
        patch_artist=True,
        medianprops=dict(color="white", linewidth=2),
        whiskerprops=dict(linewidth=1.5),
        capprops=dict(linewidth=1.5),
        flierprops=dict(marker="o", markersize=5),
    )

    for patch, color in zip(bp["boxes"], colors):
        patch.set_facecolor(color)
        patch.set_alpha(0.8)

    ax.set_xticklabels(labels, fontsize=12)
    ax.set_ylabel("Weighted F1-Score")
    ax.set_title(
        f"Cross-Validation Score Distribution ({len(cv_results[labels[0]]['folds'])}-Fold)",
        fontweight="bold", fontsize=13,
    )

    # Annotate mean
    for i, (label, cv_data) in enumerate(cv_results.items(), start=1):
        mean_val = cv_data["mean"]
        ax.text(i, mean_val + 0.002, f"μ={mean_val:.4f}", ha="center", fontsize=9,
                color=MODEL_COLORS[label], fontweight="bold")

    fig.tight_layout()
    _save(fig, "07_cv_boxplot.png")


# ─────────────────────────────────────────────────────────────────────────────
# 8. Training Time vs Accuracy Scatter
# ─────────────────────────────────────────────────────────────────────────────
def plot_time_vs_accuracy(all_metrics: list[dict]):
    fig, ax = plt.subplots(figsize=(7, 5))

    for metrics in all_metrics:
        name = metrics["model"]
        color = MODEL_COLORS[name]
        ax.scatter(
            metrics["train_time_sec"],
            metrics["accuracy"],
            s=220,
            color=color,
            zorder=5,
            edgecolors="white",
            linewidths=1.5,
            label=name,
        )
        ax.annotate(
            name,
            (metrics["train_time_sec"], metrics["accuracy"]),
            textcoords="offset points",
            xytext=(8, 4),
            fontsize=11,
            color=color,
            fontweight="bold",
        )

    ax.set_xlabel("Training Time (seconds)", fontsize=12)
    ax.set_ylabel("Test Accuracy", fontsize=12)
    ax.set_title("Training Time vs Accuracy", fontsize=13, fontweight="bold")
    ax.legend(fontsize=10)
    fig.tight_layout()
    _save(fig, "08_time_vs_accuracy.png")


# ─────────────────────────────────────────────────────────────────────────────
# 9. Metrics Bar Chart
# ─────────────────────────────────────────────────────────────────────────────
def plot_metrics_bar(all_metrics: list[dict]):
    metric_keys = ["accuracy", "f1_macro", "f1_weighted", "roc_auc_ovr_macro",
                   "cohen_kappa", "mcc"]
    metric_labels = ["Accuracy", "F1 Macro", "F1 Weighted", "ROC-AUC", "Kappa", "MCC"]

    n_metrics = len(metric_keys)
    n_models = len(all_metrics)
    x = np.arange(n_metrics)
    width = 0.25

    fig, ax = plt.subplots(figsize=(13, 6))

    for i, metrics in enumerate(all_metrics):
        values = [metrics[k] for k in metric_keys]
        offset = (i - n_models / 2 + 0.5) * width
        bars = ax.bar(
            x + offset, values, width * 0.9,
            label=metrics["model"],
            color=MODEL_COLORS[metrics["model"]],
            edgecolor="white",
        )
        for bar, val in zip(bars, values):
            ax.text(
                bar.get_x() + bar.get_width() / 2,
                bar.get_height() + 0.003,
                f"{val:.3f}",
                ha="center", va="bottom", fontsize=7.5,
            )

    ax.set_xticks(x)
    ax.set_xticklabels(metric_labels, fontsize=11)
    ax.set_ylim(0, 1.12)
    ax.set_ylabel("Score")
    ax.set_title("Model Comparison – All Metrics", fontsize=13, fontweight="bold")
    ax.legend(fontsize=11)
    fig.tight_layout()
    _save(fig, "09_metrics_bar.png")


# ─────────────────────────────────────────────────────────────────────────────
# 10. Per-Class F1 Score
# ─────────────────────────────────────────────────────────────────────────────
def plot_per_class_f1(all_metrics: list[dict], y_test: np.ndarray):
    from sklearn.metrics import f1_score

    fig, ax = plt.subplots(figsize=(9, 5))
    n_classes = len(CLASS_NAMES)
    n_models = len(all_metrics)
    x = np.arange(n_classes)
    width = 0.25

    for i, metrics in enumerate(all_metrics):
        y_pred = metrics["_y_pred"]
        per_class = f1_score(y_test, y_pred, average=None, zero_division=0)
        offset = (i - n_models / 2 + 0.5) * width
        bars = ax.bar(
            x + offset, per_class, width * 0.9,
            label=metrics["model"],
            color=MODEL_COLORS[metrics["model"]],
            edgecolor="white",
        )
        for bar, val in zip(bars, per_class):
            ax.text(
                bar.get_x() + bar.get_width() / 2,
                bar.get_height() + 0.005,
                f"{val:.3f}",
                ha="center", va="bottom", fontsize=9,
            )

    ax.set_xticks(x)
    ax.set_xticklabels(CLASS_NAMES, fontsize=12)
    ax.set_ylim(0, 1.12)
    ax.set_ylabel("F1-Score")
    ax.set_title("Per-Class F1-Score Comparison", fontsize=13, fontweight="bold")
    ax.legend(fontsize=11)
    fig.tight_layout()
    _save(fig, "10_per_class_f1.png")


# ─────────────────────────────────────────────────────────────────────────────
# Master function
# ─────────────────────────────────────────────────────────────────────────────
def generate_all_plots(
    all_metrics: list[dict],
    cv_results: dict,
    trained_models: dict,
    y_train: np.ndarray,
    y_test: np.ndarray,
    df: pd.DataFrame,
):
    print("\n[Visualizer] Membuat semua plot...")

    plot_class_distribution(y_train, y_test)
    plot_feature_correlation(df)
    plot_confusion_matrices(all_metrics)
    plot_roc_curves(all_metrics, y_test)
    plot_radar_chart(all_metrics)
    plot_feature_importance(trained_models)
    plot_cv_boxplot(cv_results)
    plot_time_vs_accuracy(all_metrics)
    plot_metrics_bar(all_metrics)
    plot_per_class_f1(all_metrics, y_test)

    print(f"[Visualizer] Semua plot disimpan di: {FIGURES_DIR}")
