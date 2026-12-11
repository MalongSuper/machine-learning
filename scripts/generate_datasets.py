"""Generate the 7 built-in ML Playground datasets (200 samples each).

Classification: Iris, Wine, Breast Cancer        (sklearn built-ins)
Regression:     Height & Weight, House Prices, Diabetes (sklearn built-in / synthetic)
Clustering:     Customer Segmentation            (synthetic)

Iris (150) and Wine (178) are below 200 rows, so they are topped up to
exactly 200 with small Gaussian-jittered copies of existing rows
(deterministic, seed=42). Breast Cancer (569) and Diabetes (442) are
subsampled to 200 rows. Height/Weight, House Prices and Customer
Segmentation are generated synthetically with realistic relationships.
"""
import os

import numpy as np
import pandas as pd
from sklearn.datasets import load_breast_cancer, load_diabetes, load_iris, load_wine

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "datasets")
rng = np.random.default_rng(42)


def top_up(df, target_col, n=200, jitter=0.02, clip_min=0.01):
    """Append jittered copies of existing rows until df has n rows."""
    if len(df) >= n:
        return df.head(n).reset_index(drop=True)
    extra_idx = rng.choice(len(df), size=n - len(df), replace=True)
    extra = df.iloc[extra_idx].copy().reset_index(drop=True)
    numeric = [c for c in extra.columns if c != target_col]
    for col in numeric:
        scale = float(df[col].std()) * jitter
        extra[col] = np.clip(extra[col].to_numpy(dtype=float) + rng.normal(0, scale, len(extra)), clip_min, None)
    return pd.concat([df, extra], ignore_index=True).sample(frac=1.0, random_state=42).reset_index(drop=True)


def stratified_sample(df, target_col, n=200):
    parts = []
    counts = df[target_col].value_counts(normalize=True)
    remaining = n
    classes = list(counts.index)
    for i, cls in enumerate(classes):
        take = remaining if i == len(classes) - 1 else int(round(counts[cls] * n))
        take = min(take, int((df[target_col] == cls).sum()))
        parts.append(df[df[target_col] == cls].sample(n=take, random_state=42))
        remaining -= take
    return pd.concat(parts).sample(frac=1.0, random_state=42).reset_index(drop=True)


def save(df, name):
    path = os.path.join(OUT, name)
    df.to_csv(path, index=False)
    print(f"{name}: {len(df)} rows x {len(df.columns)} cols -> {list(df.columns)}")


os.makedirs(OUT, exist_ok=True)

# --- Classification: Iris -----------------------------------------------------
iris = load_iris(as_frame=True)
iris_df = iris.frame.copy()
iris_df.columns = ["SepalLength_cm", "SepalWidth_cm", "PetalLength_cm", "PetalWidth_cm", "Species"]
iris_df["Species"] = iris_df["Species"].map(lambda v: iris.target_names[int(v)])
save(top_up(iris_df, "Species"), "iris.csv")

# --- Classification: Wine -----------------------------------------------------
wine = load_wine(as_frame=True)
wine_df = wine.frame.drop(columns=["target"]).copy()
wine_df.columns = [str(c).strip().replace(" ", "_") for c in wine.feature_names]
wine_df.insert(0, "Class", [f"Cultivar {int(v) + 1}" for v in wine.target])
save(top_up(wine_df, "Class"), "wine.csv")

# --- Classification: Breast Cancer -------------------------------------------
bc = load_breast_cancer(as_frame=True)
bc_df = bc.frame.drop(columns=["target"]).copy()
bc_df.columns = [str(c).strip().replace(" ", "_") for c in bc.feature_names]
bc_df.insert(0, "Diagnosis", ["malignant" if v == 0 else "benign" for v in bc.target])
bc_df = bc_df.rename(columns={"mean_radius": "MeanRadius"})
save(stratified_sample(bc_df, "Diagnosis"), "breast_cancer.csv")

# --- Regression: Diabetes ------------------------------------------------------
dia = load_diabetes(as_frame=True)
dia_df = dia.frame.copy()
dia_df = dia_df.rename(columns={"target": "DiseaseProgression"})
save(dia_df.sample(n=200, random_state=42).reset_index(drop=True), "diabetes.csv")

# --- Regression: Height & Weight (synthetic, BMI-based) ------------------------
n = 200
sex = rng.choice(["M", "F"], size=n)
height = np.where(sex == "M", rng.normal(175, 7, n), rng.normal(162, 6, n)).clip(145, 200)
age = rng.integers(18, 71, n)
bmi = rng.normal(24, 4, n).clip(17, 38)
weight = bmi * (height / 100.0) ** 2
hw = pd.DataFrame({
    "Height_cm": np.round(height, 1),
    "Age": age,
    "Sex": sex,
    "Weight_kg": np.round(weight, 1),
})
save(hw, "height_weight.csv")

# --- Regression: House Prices (synthetic) --------------------------------------
sqft = rng.normal(1800, 450, n).clip(700, 4000)
bedrooms = np.clip(np.round(sqft / 500 + rng.normal(0, 0.6, n)), 1, 6).astype(int)
bathrooms = np.clip(np.round(bedrooms / 2 + rng.normal(0, 0.4, n)), 1, 4).astype(int)
house_age = rng.integers(0, 41, n)
price = 90000 + 160 * sqft + 12000 * bedrooms + 9000 * bathrooms - 800 * house_age + rng.normal(0, 15000, n)
price = np.maximum(price, 100000)
hp = pd.DataFrame({
    "SquareFootage": np.round(sqft).astype(int),
    "Bedrooms": bedrooms,
    "Bathrooms": bathrooms,
    "Age": house_age,
    "Price": np.round(price / 1000) * 1000,
})
save(hp, "house_prices.csv")

# --- Clustering: Customer Segmentation (synthetic, 5 segments) -----------------
centers = [
    # Age, AnnualIncome_kUSD, SpendingScore, MembershipYears  (segment label only for generation)
    (25, 35, 80, 1),    # young, low income, high spender
    (45, 55, 45, 6),    # middle-aged, middle income
    (65, 40, 30, 12),   # older, settled, low spender
    (35, 110, 65, 4),   # young professional, high income
    (55, 90, 20, 15),   # affluent, low spender
]
rows = []
per_segment = n // len(centers)
for age_c, inc_c, spend_c, mem_c in centers:
    for _ in range(per_segment):
        rows.append([
            int(np.clip(rng.normal(age_c, 6), 18, 90)),
            round(float(np.clip(rng.normal(inc_c, 12), 10, 200)), 1),
            int(np.clip(rng.normal(spend_c, 10), 1, 100)),
            int(np.clip(rng.normal(mem_c, 2), 0, 30)),
        ])
cs = pd.DataFrame(rows, columns=["Age", "AnnualIncome_kUSD", "SpendingScore", "MembershipYears"])
save(cs.sample(frac=1.0, random_state=42).reset_index(drop=True), "customer_segmentation.csv")

print("Done.")
