"""
trainer.py – Stratified K-Fold cross-validation dan Optuna hyperparameter tuning.
"""

import warnings
import numpy as np
import optuna
from sklearn.model_selection import StratifiedKFold
from sklearn.metrics import f1_score

from src.config import (
    N_FOLDS,
    N_OPTUNA_TRIALS,
    OPTUNA_TIMEOUT,
    RANDOM_SEED,
    get_xgboost_search_space,
    get_lightgbm_search_space,
    get_catboost_search_space,
)
from src.models import (
    XGBoostModel,
    LightGBMModel,
    CatBoostModel,
    BaseBoostingModel,
)

# Matikan log Optuna yang berlebihan
optuna.logging.set_verbosity(optuna.logging.WARNING)
warnings.filterwarnings("ignore")

# Mapping: nama model → search space getter
SEARCH_SPACE_REGISTRY = {
    "XGBoost": get_xgboost_search_space,
    "LightGBM": get_lightgbm_search_space,
    "CatBoost": get_catboost_search_space,
}

MODEL_CLASS_REGISTRY = {
    "XGBoost": XGBoostModel,
    "LightGBM": LightGBMModel,
    "CatBoost": CatBoostModel,
}


# ─────────────────────────────────────────────────────────────────────────────
# Cross-Validation
# ─────────────────────────────────────────────────────────────────────────────
def cross_validate_model(
    model_cls,
    params: dict,
    X: np.ndarray,
    y: np.ndarray,
    n_folds: int = N_FOLDS,
    use_val: bool = True,
) -> tuple[float, list[float]]:
    """
    Menjalankan Stratified K-Fold CV dan mengembalikan (mean_f1, fold_scores).
    metric: weighted F1-score.
    """
    skf = StratifiedKFold(n_splits=n_folds, shuffle=True, random_state=RANDOM_SEED)
    fold_scores = []

    for fold_i, (train_idx, val_idx) in enumerate(skf.split(X, y)):
        X_tr, X_val = X[train_idx], X[val_idx]
        y_tr, y_val = y[train_idx], y[val_idx]

        model = model_cls(params=params)
        if use_val:
            model.fit(X_tr, y_tr, X_val=X_val, y_val=y_val)
        else:
            model.fit(X_tr, y_tr)

        preds = model.predict(X_val)
        score = f1_score(y_val, preds, average="weighted")
        fold_scores.append(score)

    return float(np.mean(fold_scores)), fold_scores


def run_cv_all_models(
    X_train: np.ndarray,
    y_train: np.ndarray,
    best_params_dict: dict,
) -> dict:
    """
    Jalankan CV pada ketiga model dengan best params.
    Mengembalikan dict: {model_name: {"mean": float, "folds": list[float]}}
    """
    cv_results = {}
    for model_name, model_cls in MODEL_CLASS_REGISTRY.items():
        params = best_params_dict.get(model_name, {})
        print(f"  [CV] {model_name} – {N_FOLDS}-Fold CV...")
        mean_f1, fold_scores = cross_validate_model(
            model_cls, params, X_train, y_train
        )
        cv_results[model_name] = {"mean": mean_f1, "folds": fold_scores}
        print(
            f"  [CV] {model_name} → Mean F1: {mean_f1:.4f}  "
            f"(folds: {[f'{s:.4f}' for s in fold_scores]})"
        )
    return cv_results


# ─────────────────────────────────────────────────────────────────────────────
# Optuna Hyperparameter Tuning
# ─────────────────────────────────────────────────────────────────────────────
def _make_objective(model_cls, get_search_space, X, y, n_folds):
    """Membuat fungsi objective Optuna untuk model tertentu."""

    def objective(trial):
        params = get_search_space(trial)
        mean_f1, _ = cross_validate_model(
            model_cls, params, X, y, n_folds=n_folds, use_val=True
        )
        return mean_f1

    return objective


def tune_model(
    model_name: str,
    X_train: np.ndarray,
    y_train: np.ndarray,
    n_trials: int = N_OPTUNA_TRIALS,
) -> dict:
    """
    Menjalankan Optuna tuning untuk satu model.
    Mengembalikan best_params (dict).
    """
    model_cls = MODEL_CLASS_REGISTRY[model_name]
    get_search_space = SEARCH_SPACE_REGISTRY[model_name]

    study = optuna.create_study(
        direction="maximize",
        sampler=optuna.samplers.TPESampler(seed=RANDOM_SEED),
        pruner=optuna.pruners.MedianPruner(n_startup_trials=10, n_warmup_steps=5),
    )

    objective = _make_objective(model_cls, get_search_space, X_train, y_train, N_FOLDS)
    study.optimize(objective, n_trials=n_trials, timeout=OPTUNA_TIMEOUT, show_progress_bar=False)

    best_params = study.best_params
    best_score = study.best_value
    print(
        f"  [Optuna] {model_name} selesai → Best weighted F1: {best_score:.4f} "
        f"({len(study.trials)} trials)"
    )
    return best_params, study


def tune_all_models(
    X_train: np.ndarray,
    y_train: np.ndarray,
    n_trials: int = N_OPTUNA_TRIALS,
) -> tuple[dict, dict]:
    """
    Tune semua model secara berurutan.
    Mengembalikan (best_params_dict, studies_dict).
    """
    best_params_dict = {}
    studies_dict = {}

    for model_name in MODEL_CLASS_REGISTRY:
        print(f"\n[Tuning] {model_name} – {n_trials} trials...")
        best_params, study = tune_model(model_name, X_train, y_train, n_trials)
        best_params_dict[model_name] = best_params
        studies_dict[model_name] = study

    return best_params_dict, studies_dict


# ─────────────────────────────────────────────────────────────────────────────
# Final Training
# ─────────────────────────────────────────────────────────────────────────────
def train_final_models(
    X_train: np.ndarray,
    y_train: np.ndarray,
    best_params_dict: dict,
) -> dict:
    """
    Latih model final pada seluruh training set dengan best params tanpa menyentuh holdout test set.
    Mengembalikan dict: {model_name: trained_model_instance}
    """
    trained_models = {}

    for model_name, model_cls in MODEL_CLASS_REGISTRY.items():
        params = best_params_dict.get(model_name, {})
        print(f"  [Train] Melatih {model_name} final...")
        model = model_cls(params=params)
        model.fit(X_train, y_train)
        trained_models[model_name] = model
        print(
            f"  [Train] {model_name} selesai dalam {model.train_time_sec:.2f} detik"
        )

    return trained_models
