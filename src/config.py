"""
config.py – Konfigurasi global proyek.
Semua konstanta, path, dan hyperparameter search spaces dipusatkan di sini.
"""

from pathlib import Path

# ─────────────────────────────────────────────
# PATHS
# ─────────────────────────────────────────────
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = BASE_DIR / "data" / "data.csv"
OUTPUT_DIR = BASE_DIR / "outputs"
MODELS_DIR = OUTPUT_DIR / "models"
FIGURES_DIR = OUTPUT_DIR / "figures"
REPORTS_DIR = OUTPUT_DIR / "reports"

# Buat direktori output jika belum ada
for _dir in [MODELS_DIR, FIGURES_DIR, REPORTS_DIR]:
    _dir.mkdir(parents=True, exist_ok=True)

# ─────────────────────────────────────────────
# EXPERIMENT SETTINGS
# ─────────────────────────────────────────────
RANDOM_SEED = 42
TEST_SIZE = 0.20         # 80/20 split (sesuai paper asli)
N_FOLDS = 5              # Stratified K-Fold
N_OPTUNA_TRIALS = 50     # Jumlah trial Optuna per model
OPTUNA_TIMEOUT = None    # Detik (None = tidak ada batas waktu)
EARLY_STOPPING_ROUNDS = 50

# ─────────────────────────────────────────────
# TARGET ENCODING
# ─────────────────────────────────────────────
TARGET_COLUMN = "Target"
CLASS_NAMES = ["Dropout", "Enrolled", "Graduate"]
CLASS_MAPPING = {"Dropout": 0, "Enrolled": 1, "Graduate": 2}
N_CLASSES = 3

# ─────────────────────────────────────────────
# FEATURE GROUPS (berdasarkan kategori)
# ─────────────────────────────────────────────
DEMOGRAPHIC_FEATURES = [
    "Marital status",
    "Nacionality",
    "Displaced",
    "Educational special needs",
    "Gender",
    "Age at enrollment",
    "International",
]
ACADEMIC_PATH_FEATURES = [
    "Application mode",
    "Application order",
    "Course",
    "Daytime/evening attendance",
    "Previous qualification",
    "Previous qualification (grade)",
    "Admission grade",
]
SOCIOECONOMIC_FEATURES = [
    "Mother's qualification",
    "Father's qualification",
    "Mother's occupation",
    "Father's occupation",
    "Debtor",
    "Tuition fees up to date",
    "Scholarship holder",
]
ACADEMIC_PERFORMANCE_FEATURES = [
    "Curricular units 1st sem (credited)",
    "Curricular units 1st sem (enrolled)",
    "Curricular units 1st sem (evaluations)",
    "Curricular units 1st sem (approved)",
    "Curricular units 1st sem (grade)",
    "Curricular units 1st sem (without evaluations)",
    "Curricular units 2nd sem (credited)",
    "Curricular units 2nd sem (enrolled)",
    "Curricular units 2nd sem (evaluations)",
    "Curricular units 2nd sem (approved)",
    "Curricular units 2nd sem (grade)",
    "Curricular units 2nd sem (without evaluations)",
]
MACROECONOMIC_FEATURES = [
    "Unemployment rate",
    "Inflation rate",
    "GDP",
]

ALL_FEATURES = (
    DEMOGRAPHIC_FEATURES
    + ACADEMIC_PATH_FEATURES
    + SOCIOECONOMIC_FEATURES
    + ACADEMIC_PERFORMANCE_FEATURES
    + MACROECONOMIC_FEATURES
)

# ─────────────────────────────────────────────
# HYPERPARAMETER SEARCH SPACES (Optuna)
# ─────────────────────────────────────────────

def get_xgboost_search_space(trial):
    return {
        "n_estimators": trial.suggest_int("n_estimators", 200, 1000),
        "max_depth": trial.suggest_int("max_depth", 3, 10),
        "learning_rate": trial.suggest_float("learning_rate", 1e-3, 0.3, log=True),
        "subsample": trial.suggest_float("subsample", 0.5, 1.0),
        "colsample_bytree": trial.suggest_float("colsample_bytree", 0.5, 1.0),
        "min_child_weight": trial.suggest_int("min_child_weight", 1, 10),
        "gamma": trial.suggest_float("gamma", 0.0, 5.0),
        "reg_alpha": trial.suggest_float("reg_alpha", 1e-8, 10.0, log=True),
        "reg_lambda": trial.suggest_float("reg_lambda", 1e-8, 10.0, log=True),
        "eval_metric": "mlogloss",
        "random_state": RANDOM_SEED,
        "n_jobs": -1,
    }


def get_lightgbm_search_space(trial):
    return {
        "n_estimators": trial.suggest_int("n_estimators", 200, 1000),
        "max_depth": trial.suggest_int("max_depth", 3, 12),
        "learning_rate": trial.suggest_float("learning_rate", 1e-3, 0.3, log=True),
        "num_leaves": trial.suggest_int("num_leaves", 20, 300),
        "subsample": trial.suggest_float("subsample", 0.5, 1.0),
        "colsample_bytree": trial.suggest_float("colsample_bytree", 0.5, 1.0),
        "min_child_samples": trial.suggest_int("min_child_samples", 5, 100),
        "reg_alpha": trial.suggest_float("reg_alpha", 1e-8, 10.0, log=True),
        "reg_lambda": trial.suggest_float("reg_lambda", 1e-8, 10.0, log=True),
        "random_state": RANDOM_SEED,
        "n_jobs": -1,
        "verbose": -1,
    }


def get_catboost_search_space(trial):
    return {
        "iterations": trial.suggest_int("iterations", 200, 1000),
        "depth": trial.suggest_int("depth", 3, 10),
        "learning_rate": trial.suggest_float("learning_rate", 1e-3, 0.3, log=True),
        "l2_leaf_reg": trial.suggest_float("l2_leaf_reg", 1e-8, 10.0, log=True),
        "border_count": trial.suggest_int("border_count", 32, 255),
        "bagging_temperature": trial.suggest_float("bagging_temperature", 0.0, 1.0),
        "random_strength": trial.suggest_float("random_strength", 1e-9, 10.0, log=True),
        "random_seed": RANDOM_SEED,
        "verbose": 0,
        "loss_function": "MultiClass",
    }
