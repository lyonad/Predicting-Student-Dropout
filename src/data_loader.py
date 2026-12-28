"""
data_loader.py – Load, bersihkan, dan split dataset.
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split

from src.config import (
    DATA_PATH,
    TARGET_COLUMN,
    CLASS_MAPPING,
    ALL_FEATURES,
    RANDOM_SEED,
    TEST_SIZE,
)


def load_raw_data() -> pd.DataFrame:
    """
    Membaca file CSV raw (separator ';') dan memperbaiki nama kolom.
    Mengembalikan DataFrame mentah.
    """
    df = pd.read_csv(DATA_PATH, sep=";")

    # Fix nama kolom yang mengandung tab character (bug dataset asli)
    df.columns = [col.strip().replace("\t", "") for col in df.columns]

    return df


def preprocess(df: pd.DataFrame) -> pd.DataFrame:
    """
    Preprocessing minimal:
    - Pilih fitur yang digunakan
    - Encode target ke integer
    """
    df = df.copy()

    # Encode target
    df[TARGET_COLUMN] = df[TARGET_COLUMN].str.strip().map(CLASS_MAPPING)

    # Pastikan semua fitur ALL_FEATURES ada di kolom
    missing = [f for f in ALL_FEATURES if f not in df.columns]
    if missing:
        raise ValueError(f"Kolom berikut tidak ditemukan di dataset: {missing}")

    return df


def get_splits(df: pd.DataFrame):
    """
    Mengembalikan (X_train, X_test, y_train, y_test) sebagai numpy arrays.
    Split 80/20 stratified.
    """
    X = df[ALL_FEATURES].values.astype(np.float32)
    y = df[TARGET_COLUMN].values.astype(np.int32)

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=TEST_SIZE,
        random_state=RANDOM_SEED,
        stratify=y,
    )

    return X_train, X_test, y_train, y_test


def load_data():
    """
    Fungsi utama: load → preprocess → split.

    Returns
    -------
    X_train, X_test : np.ndarray
    y_train, y_test : np.ndarray
    feature_names   : list[str]
    df              : pd.DataFrame (full preprocessed, berguna untuk EDA)
    """
    df_raw = load_raw_data()
    df = preprocess(df_raw)
    X_train, X_test, y_train, y_test = get_splits(df)

    print(f"[Data] Dataset dimuat: {df.shape[0]} baris × {df.shape[1]} kolom")
    print(f"[Data] Train set : {X_train.shape[0]} sampel")
    print(f"[Data] Test set  : {X_test.shape[0]} sampel")
    print(f"[Data] Distribusi target (train): {np.bincount(y_train)}")
    print(f"[Data] Distribusi target (test) : {np.bincount(y_test)}")

    return X_train, X_test, y_train, y_test, ALL_FEATURES, df
