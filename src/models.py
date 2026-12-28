"""
models.py – Wrapper class untuk XGBoost, LightGBM, dan CatBoost.

Setiap wrapper:
  - Menyimpan nama model, best params, dan trained estimator
  - Menyediakan antarmuka fit / predict / predict_proba yang seragam
  - Mendukung native early stopping format masing-masing library
"""

import time
import numpy as np
import joblib
from pathlib import Path
from typing import Optional

import xgboost as xgb
import lightgbm as lgb
from catboost import CatBoostClassifier

from src.config import (
    RANDOM_SEED,
    EARLY_STOPPING_ROUNDS,
    MODELS_DIR,
    N_CLASSES,
)


# ─────────────────────────────────────────────────────────────────────────────
# Base wrapper
# ─────────────────────────────────────────────────────────────────────────────
class BaseBoostingModel:
    name: str = "BaseModel"

    def __init__(self, params: Optional[dict] = None):
        self.params = params or {}
        self.model = None
        self.train_time_sec: float = 0.0
        self.best_params: dict = {}

    def fit(self, X_train, y_train, X_val=None, y_val=None):
        raise NotImplementedError

    def predict(self, X) -> np.ndarray:
        return self.model.predict(X)

    def predict_proba(self, X) -> np.ndarray:
        return self.model.predict_proba(X)

    def save(self):
        path = MODELS_DIR / f"{self.name.lower().replace(' ', '_')}.pkl"
        joblib.dump(self.model, path)
        print(f"[{self.name}] Model disimpan ke {path}")
        return path

    @classmethod
    def load(cls, path: Path):
        instance = cls()
        instance.model = joblib.load(path)
        return instance


# ─────────────────────────────────────────────────────────────────────────────
# XGBoost
# ─────────────────────────────────────────────────────────────────────────────
DEFAULT_XGBOOST_PARAMS = {
    "n_estimators": 500,
    "max_depth": 6,
    "learning_rate": 0.05,
    "subsample": 0.8,
    "colsample_bytree": 0.8,
    "eval_metric": "mlogloss",
    "random_state": RANDOM_SEED,
    "n_jobs": -1,
    "verbosity": 0,
}


class XGBoostModel(BaseBoostingModel):
    name = "XGBoost"

    def __init__(self, params: Optional[dict] = None):
        super().__init__(params or DEFAULT_XGBOOST_PARAMS.copy())

    def fit(self, X_train, y_train, X_val=None, y_val=None):
        params = {k: v for k, v in self.params.items() if k != "use_label_encoder"}
        if X_val is not None and "early_stopping_rounds" not in params:
            params["early_stopping_rounds"] = EARLY_STOPPING_ROUNDS
        self.model = xgb.XGBClassifier(**params)

        t0 = time.perf_counter()
        if X_val is not None:
            self.model.fit(
                X_train,
                y_train,
                eval_set=[(X_val, y_val)],
                verbose=False,
            )
        else:
            self.model.fit(X_train, y_train, verbose=False)
        self.train_time_sec = time.perf_counter() - t0
        return self

    def predict(self, X) -> np.ndarray:
        return self.model.predict(X)

    def predict_proba(self, X) -> np.ndarray:
        return self.model.predict_proba(X)

    def get_feature_importances(self) -> np.ndarray:
        return self.model.feature_importances_


# ─────────────────────────────────────────────────────────────────────────────
# LightGBM
# ─────────────────────────────────────────────────────────────────────────────
DEFAULT_LIGHTGBM_PARAMS = {
    "n_estimators": 500,
    "max_depth": -1,
    "num_leaves": 63,
    "learning_rate": 0.05,
    "subsample": 0.8,
    "colsample_bytree": 0.8,
    "min_child_samples": 20,
    "random_state": RANDOM_SEED,
    "n_jobs": -1,
    "verbose": -1,
}


class LightGBMModel(BaseBoostingModel):
    name = "LightGBM"

    def __init__(self, params: Optional[dict] = None):
        super().__init__(params or DEFAULT_LIGHTGBM_PARAMS.copy())

    def fit(self, X_train, y_train, X_val=None, y_val=None):
        self.model = lgb.LGBMClassifier(**self.params)

        t0 = time.perf_counter()
        if X_val is not None:
            callbacks = [lgb.early_stopping(EARLY_STOPPING_ROUNDS, verbose=False),
                         lgb.log_evaluation(period=-1)]
            self.model.fit(
                X_train,
                y_train,
                eval_set=[(X_val, y_val)],
                callbacks=callbacks,
            )
        else:
            self.model.fit(X_train, y_train)
        self.train_time_sec = time.perf_counter() - t0
        return self

    def predict(self, X) -> np.ndarray:
        return self.model.predict(X)

    def predict_proba(self, X) -> np.ndarray:
        return self.model.predict_proba(X)

    def get_feature_importances(self) -> np.ndarray:
        return self.model.feature_importances_


# ─────────────────────────────────────────────────────────────────────────────
# CatBoost
# ─────────────────────────────────────────────────────────────────────────────
DEFAULT_CATBOOST_PARAMS = {
    "iterations": 500,
    "depth": 6,
    "learning_rate": 0.05,
    "l2_leaf_reg": 3.0,
    "random_seed": RANDOM_SEED,
    "verbose": 0,
    "loss_function": "MultiClass",
}


class CatBoostModel(BaseBoostingModel):
    name = "CatBoost"

    def __init__(self, params: Optional[dict] = None):
        super().__init__(params or DEFAULT_CATBOOST_PARAMS.copy())

    def fit(self, X_train, y_train, X_val=None, y_val=None):
        self.model = CatBoostClassifier(**self.params)

        t0 = time.perf_counter()
        if X_val is not None:
            eval_set = (X_val, y_val)
            self.model.fit(
                X_train,
                y_train,
                eval_set=eval_set,
                early_stopping_rounds=EARLY_STOPPING_ROUNDS,
                verbose=False,
            )
        else:
            self.model.fit(X_train, y_train, verbose=False)
        self.train_time_sec = time.perf_counter() - t0
        return self

    def predict(self, X) -> np.ndarray:
        preds = self.model.predict(X)
        # CatBoost mengembalikan shape (n, 1) kadang – flatten
        return preds.ravel().astype(int)

    def predict_proba(self, X) -> np.ndarray:
        return self.model.predict_proba(X)

    def get_feature_importances(self) -> np.ndarray:
        return self.model.get_feature_importance()

    def save(self):
        path = MODELS_DIR / "catboost.cbm"
        self.model.save_model(str(path))
        print(f"[{self.name}] Model disimpan ke {path}")
        return path

    @classmethod
    def load(cls, path: Path):
        instance = cls()
        model = CatBoostClassifier()
        model.load_model(str(path))
        instance.model = model
        return instance


# ─────────────────────────────────────────────────────────────────────────────
# Factory
# ─────────────────────────────────────────────────────────────────────────────
MODEL_REGISTRY = {
    "XGBoost": XGBoostModel,
    "LightGBM": LightGBMModel,
    "CatBoost": CatBoostModel,
}


def get_all_models() -> list[BaseBoostingModel]:
    """Mengembalikan list instance default semua model."""
    return [cls() for cls in MODEL_REGISTRY.values()]
