"""
feature_engineering.py – Rekayasa fitur dan scaling pipeline.

Boosting tree-based models (XGBoost, LightGBM, CatBoost) secara teknis
tidak membutuhkan scaling, namun modul ini menyediakan:
  1. Feature engineering tambahan (rasio kinerja, interaksi)
  2. StandardScaler opsional (dimatikan secara default untuk tree models)
"""

import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.base import BaseEstimator, TransformerMixin

from src.config import (
    ALL_FEATURES,
    ACADEMIC_PERFORMANCE_FEATURES,
)


class FeatureEngineer(BaseEstimator, TransformerMixin):
    """
    Transformer scikit-learn yang menambahkan fitur turunan:
    - Approval rate semester 1 dan 2
    - Grade improvement (sem2 - sem1)
    - Total units approved
    - Pass rate overall
    """

    ENROLLED_1 = "Curricular units 1st sem (enrolled)"
    APPROVED_1 = "Curricular units 1st sem (approved)"
    GRADE_1 = "Curricular units 1st sem (grade)"
    ENROLLED_2 = "Curricular units 2nd sem (enrolled)"
    APPROVED_2 = "Curricular units 2nd sem (approved)"
    GRADE_2 = "Curricular units 2nd sem (grade)"

    def fit(self, X, y=None):
        # Simpan indeks fitur yang dibutuhkan
        self.idx_enrolled1_ = ALL_FEATURES.index(self.ENROLLED_1)
        self.idx_approved1_ = ALL_FEATURES.index(self.APPROVED_1)
        self.idx_grade1_ = ALL_FEATURES.index(self.GRADE_1)
        self.idx_enrolled2_ = ALL_FEATURES.index(self.ENROLLED_2)
        self.idx_approved2_ = ALL_FEATURES.index(self.APPROVED_2)
        self.idx_grade2_ = ALL_FEATURES.index(self.GRADE_2)
        return self

    def transform(self, X, y=None):
        X = np.array(X, dtype=np.float32)

        enrolled1 = X[:, self.idx_enrolled1_]
        approved1 = X[:, self.idx_approved1_]
        grade1 = X[:, self.idx_grade1_]
        enrolled2 = X[:, self.idx_enrolled2_]
        approved2 = X[:, self.idx_approved2_]
        grade2 = X[:, self.idx_grade2_]

        # Approval rate (hindari div/0)
        approval_rate_1 = np.where(enrolled1 > 0, approved1 / enrolled1, 0.0)
        approval_rate_2 = np.where(enrolled2 > 0, approved2 / enrolled2, 0.0)

        # Grade improvement
        grade_improvement = grade2 - grade1

        # Total approved
        total_approved = approved1 + approved2

        # Overall pass rate
        total_enrolled = enrolled1 + enrolled2
        overall_pass_rate = np.where(
            total_enrolled > 0, (approved1 + approved2) / total_enrolled, 0.0
        )

        # Concat fitur baru
        new_features = np.column_stack(
            [
                approval_rate_1,
                approval_rate_2,
                grade_improvement,
                total_approved,
                overall_pass_rate,
            ]
        )

        return np.concatenate([X, new_features], axis=1)

    def get_feature_names_out(self, input_features=None):
        original = list(ALL_FEATURES)
        derived = [
            "approval_rate_sem1",
            "approval_rate_sem2",
            "grade_improvement",
            "total_approved",
            "overall_pass_rate",
        ]
        return original + derived


def get_feature_names_engineered() -> list[str]:
    """Mengembalikan daftar nama fitur setelah feature engineering."""
    original = list(ALL_FEATURES)
    derived = [
        "approval_rate_sem1",
        "approval_rate_sem2",
        "grade_improvement",
        "total_approved",
        "overall_pass_rate",
    ]
    return original + derived


def build_pipeline(apply_scaling: bool = False) -> Pipeline:
    """
    Membuat scikit-learn Pipeline:
      1. FeatureEngineer  – tambahkan fitur turunan
      2. StandardScaler   – (opsional, False untuk tree models)
    """
    steps = [("feature_engineer", FeatureEngineer())]
    if apply_scaling:
        steps.append(("scaler", StandardScaler()))
    return Pipeline(steps)
