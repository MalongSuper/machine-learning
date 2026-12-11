import sys
import os
import json
import uuid
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import (
    mean_squared_error, mean_absolute_error, r2_score,
    accuracy_score, precision_score, recall_score, f1_score,
    silhouette_score
)
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor, GradientBoostingClassifier, GradientBoostingRegressor
from sklearn.svm import SVC, SVR
from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor
from sklearn.naive_bayes import GaussianNB
from sklearn.cluster import KMeans
from sklearn.neural_network import MLPClassifier, MLPRegressor

ROOT = os.path.dirname(os.path.abspath(__file__))
DATASETS_ROOT = os.path.join(ROOT, "datasets")
MODELS_ROOT = os.path.join(ROOT, "models")

os.makedirs(MODELS_ROOT, exist_ok=True)

CLASSIFIERS = {
    "logistic-regression": LogisticRegression(max_iter=1000),
    "softmax-regression": LogisticRegression(max_iter=1000),
    "decision-tree": DecisionTreeClassifier(),
    "random-forest": RandomForestClassifier(n_estimators=100),
    "gradient-boosting": GradientBoostingClassifier(),
    "knn": KNeighborsClassifier(),
    "naive-bayes": GaussianNB(),
    "svm": SVC(probability=True),
    "neural-network": MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=500),
}

REGRESSORS = {
    "linear-regression": LinearRegression(),
    "decision-tree-reg": DecisionTreeRegressor(),
    "random-forest-reg": RandomForestRegressor(n_estimators=100),
    "gradient-boosting-reg": GradientBoostingRegressor(),
    "knn-reg": KNeighborsRegressor(),
    "svm-reg": SVR(),
    "neural-network-reg": MLPRegressor(hidden_layer_sizes=(64, 32), max_iter=500),
}

REGRESSION_ALGORITHMS = ["linear-regression", "decision-tree-reg", "random-forest-reg", "gradient-boosting-reg", "knn-reg", "svm-reg", "neural-network-reg"]
CLASSIFICATION_ALGORITHMS = ["logistic-regression", "softmax-regression", "decision-tree", "random-forest", "gradient-boosting", "knn", "naive-bayes", "svm", "neural-network"]
CLUSTERING_ALGORITHMS = ["kmeans"]

ALGORITHM_INFO = {
    "linear-regression": {"title": "Linear Regression", "type": "regression", "category": "Supervised", "description": "Predicts a continuous target value using a linear relationship."},
    "logistic-regression": {"title": "Logistic Regression", "type": "classification", "category": "Supervised", "description": "Binary classification using the logistic function."},
    "softmax-regression": {"title": "Softmax Regression", "type": "classification", "category": "Supervised", "description": "Multiclass classification using the softmax function."},
    "kmeans": {"title": "K-Means Clustering", "type": "clustering", "category": "Unsupervised", "description": "Partitions data into k clusters by minimizing within-cluster variance."},
    "decision-tree": {"title": "Decision Tree", "type": "classification", "category": "Supervised", "description": "Tree-based classifier that splits on feature thresholds."},
    "random-forest": {"title": "Random Forest", "type": "classification", "category": "Supervised", "description": "Ensemble of decision trees trained with bagging."},
    "gradient-boosting": {"title": "Gradient Boosting", "type": "classification", "category": "Supervised", "description": "Boosted ensemble of shallow decision trees."},
    "knn": {"title": "K-Nearest Neighbors (KNN)", "type": "classification", "category": "Supervised", "description": "Classifies by majority vote of nearest neighbors."},
    "naive-bayes": {"title": "Naive Bayes", "type": "classification", "category": "Supervised", "description": "Probabilistic classifier based on Bayes' theorem with independence assumptions."},
    "svm": {"title": "Support Vector Machine (SVM)", "type": "classification", "category": "Supervised", "description": "Finds the maximum-margin hyperplane separating classes."},
    "neural-network": {"title": "Neural Network (MLP)", "type": "classification", "category": "Supervised", "description": "Multi-layer perceptron with backpropagation training."},
    "decision-tree-reg": {"title": "Decision Tree", "type": "regression", "category": "Supervised", "description": "Tree-based regressor that splits on feature thresholds."},
    "random-forest-reg": {"title": "Random Forest", "type": "regression", "category": "Supervised", "description": "Ensemble of decision-tree regressors trained with bagging."},
    "gradient-boosting-reg": {"title": "Gradient Boosting", "type": "regression", "category": "Supervised", "description": "Boosted ensemble of shallow decision-tree regressors."},
    "knn-reg": {"title": "K-Nearest Neighbors (KNN)", "type": "regression", "category": "Supervised", "description": "Predicts by averaging the nearest neighbors."},
    "svm-reg": {"title": "Support Vector Regression (SVR)", "type": "regression", "category": "Supervised", "description": "Maximum-margin regression with a tube tolerance."},
    "neural-network-reg": {"title": "Neural Network (MLP)", "type": "regression", "category": "Supervised", "description": "Multi-layer perceptron regressor with backpropagation training."},
}

# Built-in catalog: filename -> task, display title, default target column.
DATASET_CATALOG = {
    "iris.csv": {"title": "Iris", "task": "classification", "targetColumn": "Species", "description": "Flower measurements classified by species (200 samples)."},
    "wine.csv": {"title": "Wine", "task": "classification", "targetColumn": "Class", "description": "Wine chemistry classified by cultivar (200 samples)."},
    "breast_cancer.csv": {"title": "Breast Cancer", "task": "classification", "targetColumn": "Diagnosis", "description": "Tumor features classified as benign or malignant (200 samples)."},
    "height_weight.csv": {"title": "Height & Weight", "task": "regression", "targetColumn": "Weight_kg", "description": "Predict body weight from height, age and sex (200 samples)."},
    "house_prices.csv": {"title": "House Prices", "task": "regression", "targetColumn": "Price", "description": "Predict house price from size, rooms and age (200 samples)."},
    "diabetes.csv": {"title": "Diabetes", "task": "regression", "targetColumn": "DiseaseProgression", "description": "Predict one-year disease progression from diagnostic measures (200 samples)."},
    "customer_segmentation.csv": {"title": "Customer Segmentation", "task": "clustering", "targetColumn": None, "description": "Group customers by age, income and spending behaviour (200 samples)."},
}

def log(msg):
    print(msg, file=sys.stderr)

def load_dataset(name, csv_data=None):
    if csv_data:
        from io import StringIO
        return pd.read_csv(StringIO(csv_data))
    safe_name = os.path.basename(name or "")
    path = os.path.join(DATASETS_ROOT, safe_name)
    if not os.path.exists(path):
        raise ValueError(f"Dataset '{safe_name}' not found.")
    return pd.read_csv(path)

def prepare_features(df, target_column):
    if target_column and target_column in df.columns:
        X = df.drop(columns=[target_column])
        y = df[target_column]
    else:
        X = df
        y = None
    non_numeric = X.select_dtypes(exclude=[np.number]).columns.tolist()
    encoders = {}
    for col in non_numeric:
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col].astype(str))
        encoders[col] = le
    target_encoder = None
    if y is not None and not pd.api.types.is_numeric_dtype(y):
        target_encoder = LabelEncoder()
        y = target_encoder.fit_transform(y.astype(str))
    return X, y, encoders, target_encoder

def save_model(model, model_id, encoders, scaler=None, feature_names=None, target_encoder=None):
    path = os.path.join(MODELS_ROOT, f"{model_id}.joblib")
    joblib.dump({
        "model": model,
        "encoders": encoders,
        "scaler": scaler,
        "feature_names": feature_names,
        "target_encoder": target_encoder,
    }, path)
    return path

def load_model(model_id):
    path = os.path.join(MODELS_ROOT, f"{model_id}.joblib")
    if not os.path.exists(path):
        raise ValueError(f"Model '{model_id}' not found.")
    return joblib.load(path)

def compute_regression_metrics(y_true, y_pred):
    mse = mean_squared_error(y_true, y_pred)
    rmse = float(np.sqrt(mse))
    mae = mean_absolute_error(y_true, y_pred)
    r2 = r2_score(y_true, y_pred)
    return {"mse": float(mse), "rmse": rmse, "mae": float(mae), "r2": float(r2)}

def compute_classification_metrics(y_true, y_pred, labels):
    acc = accuracy_score(y_true, y_pred)
    try:
        precision = precision_score(y_true, y_pred, average="weighted", zero_division=0)
        recall = recall_score(y_true, y_pred, average="weighted", zero_division=0)
        f1 = f1_score(y_true, y_pred, average="weighted", zero_division=0)
    except Exception:
        precision = recall = f1 = 0.0
    return {
        "accuracy": float(acc),
        "precision": float(precision),
        "recall": float(recall),
        "f1": float(f1),
    }

def handle_train(params):
    algorithm = params.get("algorithm")
    dataset_name = params.get("dataset")
    target_column = params.get("targetColumn")
    test_size = float(params.get("testSize", 0.2))
    hyperparameters = params.get("hyperparameters", {}) or {}

    if not algorithm:
        raise ValueError("algorithm is required")
    csv_data = params.get("csvData")
    if not dataset_name and not csv_data:
        raise ValueError("dataset is required")

    # Reject mismatched model/task pairs for built-in catalog datasets.
    catalog_entry = DATASET_CATALOG.get(os.path.basename(dataset_name or ""))
    algo_info = ALGORITHM_INFO.get(algorithm)
    if catalog_entry and algo_info and algo_info["type"] != catalog_entry["task"]:
        raise ValueError(
            f"'{catalog_entry['title']}' is a {catalog_entry['task']} dataset, "
            f"but '{algo_info['title']}' is a {algo_info['type']} model. Pick matching types."
        )

    df = load_dataset(dataset_name, csv_data)

    if algorithm == "kmeans":
        X, _, encoders, _ = prepare_features(df, None)
        feature_names = X.columns.tolist()
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        n_clusters = int(hyperparameters.get("n_clusters", 3))
        model = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
        model.fit(X_scaled)
        labels = model.labels_
        try:
            sil = silhouette_score(X_scaled, labels)
        except Exception:
            sil = None
        inertia = float(model.inertia_)
        model_id = str(uuid.uuid4())
        save_model(model, model_id, encoders, scaler=scaler, feature_names=feature_names)
        centers_orig = scaler.inverse_transform(model.cluster_centers_)
        x_feature = feature_names[0] if feature_names else "x"
        y_feature = feature_names[1] if len(feature_names) > 1 else x_feature
        x_idx = feature_names.index(x_feature)
        y_idx = feature_names.index(y_feature)
        centroids = [
            {"cluster": int(i), "x": float(centers_orig[i][x_idx]), "y": float(centers_orig[i][y_idx])}
            for i in range(len(centers_orig))
        ]
        return {
            "success": True,
            "modelId": model_id,
            "algorithm": algorithm,
            "taskType": "clustering",
            "dataset": dataset_name,
            "metrics": {
                "inertia": inertia,
                "silhouette": sil if sil is not None else None,
                "clusters": n_clusters,
            },
            "clusterLabels": [int(l) for l in labels],
            "centroids": centroids,
            "visualization": {"type": "clustering", "xFeature": x_feature, "yFeature": y_feature, "centroids": centroids},
            "featureNames": feature_names,
            "trainSize": len(X),
            "testSize": 0,
        }

    if target_column not in df.columns:
        raise ValueError(f"Target column '{target_column}' not found in dataset.")

    X, y, encoders, target_encoder = prepare_features(df, target_column)
    feature_names = X.columns.tolist()

    def decode_label(value):
        if target_encoder is not None:
            return str(target_encoder.inverse_transform([int(value)])[0])
        return int(value)

    is_regression = algorithm in REGRESSION_ALGORITHMS
    model_map = REGRESSORS if is_regression else CLASSIFIERS

    if algorithm not in model_map:
        raise ValueError(f"Unknown algorithm '{algorithm}'.")

    model = model_map[algorithm]

    for key, value in hyperparameters.items():
        if hasattr(model, key):
            setattr(model, key, value)

    split_kwargs = {"test_size": test_size, "random_state": 42}
    if not is_regression:
        _, class_counts = np.unique(y, return_counts=True)
        if len(class_counts) > 1 and class_counts.min() >= 2:
            split_kwargs["stratify"] = y
    X_train, X_test, y_train, y_test = train_test_split(X, y, **split_kwargs)

    scaler = StandardScaler()
    X_train_s = scaler.fit_transform(X_train)
    X_test_s = scaler.transform(X_test)

    model.fit(X_train_s, y_train)
    y_pred = model.predict(X_test_s)

    model_id = str(uuid.uuid4())
    save_model(model, model_id, encoders, scaler=scaler, feature_names=feature_names, target_encoder=target_encoder)

    result = {
        "success": True,
        "modelId": model_id,
        "algorithm": algorithm,
        "taskType": "regression" if is_regression else "classification",
        "dataset": dataset_name,
        "targetColumn": target_column,
        "featureNames": feature_names,
        "trainSize": len(X_train),
        "testSize": len(X_test),
    }

    if is_regression:
        result["metrics"] = compute_regression_metrics(y_test, y_pred)
        result["predictions"] = [float(v) for v in y_pred[:20]]
        result["actuals"] = [float(v) for v in y_test[:20]]
        if hasattr(model, "feature_importances_"):
            result["featureImportance"] = [{"feature": f, "importance": float(v)} for f, v in zip(feature_names, model.feature_importances_)]
        elif hasattr(model, "coef_"):
            result["featureImportance"] = [{"feature": f, "importance": float(abs(v))} for f, v in zip(feature_names, model.coef_)]
    else:
        labels = sorted(set([int(v) for v in y_test]) | set([int(v) for v in y_pred]))
        result["metrics"] = compute_classification_metrics(y_test, y_pred, labels)
        result["predictions"] = [decode_label(v) for v in y_pred[:20]]
        result["actuals"] = [decode_label(v) for v in y_test[:20]]
        result["labels"] = [decode_label(v) for v in labels]
        if hasattr(model, "feature_importances_"):
            result["featureImportance"] = [{"feature": f, "importance": float(v)} for f, v in zip(feature_names, model.feature_importances_)]
        elif hasattr(model, "coef_"):
            result["featureImportance"] = [{"feature": f, "importance": float(abs(v))} for f, v in zip(feature_names, model.coef_.ravel())]

    # Visualization payload: real test points (first two features, original units)
    # so the frontend can plot the actual dataset / model behaviour.
    if feature_names:
        x_feature = feature_names[0]
        y_feature = feature_names[1] if len(feature_names) > 1 else feature_names[0]
        x_values = X_test[x_feature].to_numpy(dtype=float)
        y_values = X_test[y_feature].to_numpy(dtype=float)
        y_test_arr = np.asarray(y_test)
        y_pred_arr = np.asarray(y_pred)
        test_points = []
        for i in range(len(X_test)):
            if is_regression:
                actual_v = float(y_test_arr[i]); predicted_v = float(y_pred_arr[i])
            else:
                actual_v = decode_label(y_test_arr[i]); predicted_v = decode_label(y_pred_arr[i])
            test_points.append({
                "x": float(x_values[i]),
                "y": float(y_values[i]),
                "actual": actual_v,
                "predicted": predicted_v,
            })
        result["visualization"] = {
            "type": "regression" if is_regression else "classification",
            "xFeature": x_feature,
            "yFeature": y_feature,
            "testPoints": test_points,
        }

    return result

def handle_predict(params):
    model_id = params.get("modelId")
    features = params.get("features")
    if not model_id:
        raise ValueError("modelId is required")
    if features is None:
        raise ValueError("features is required")

    data = load_model(model_id)
    model = data["model"]
    encoders = data.get("encoders", {})
    scaler = data.get("scaler")
    feature_names = data.get("feature_names", [])
    target_encoder = data.get("target_encoder")

    if isinstance(features, dict):
        X = pd.DataFrame([features])
    elif isinstance(features, list):
        X = pd.DataFrame(features)
    else:
        raise ValueError("features must be an object or array of objects")

    for col in X.columns:
        if col in encoders:
            X[col] = encoders[col].transform(X[col].astype(str))

    X = X.reindex(columns=feature_names, fill_value=0)

    if scaler:
        X = scaler.transform(X)

    preds = model.predict(X)
    result = {"modelId": model_id, "predictions": [float(v) if isinstance(v, (int, float, np.integer, np.floating)) else int(v) for v in preds]}

    if hasattr(model, "predict_proba"):
        try:
            proba = model.predict_proba(X)
            result["probabilities"] = [[float(p) for p in row] for row in proba]
            result["classes"] = [int(c) for c in model.classes_]
        except Exception:
            pass

    if target_encoder is not None:
        result["decodedPredictions"] = [target_encoder.inverse_transform([int(v)])[0] for v in preds]

    return result

def handle_list_algorithms():
    return {"algorithms": ALGORITHM_INFO}

def handle_list_datasets():
    files = []
    if os.path.exists(DATASETS_ROOT):
        for name in sorted(os.listdir(DATASETS_ROOT)):
            if not name.lower().endswith(".csv"):
                continue
            path = os.path.join(DATASETS_ROOT, name)
            meta = dict(DATASET_CATALOG.get(name, {}))
            entry = {
                "name": name,
                "size": os.path.getsize(path),
                "title": meta.get("title", name),
                "task": meta.get("task"),
                "targetColumn": meta.get("targetColumn"),
                "description": meta.get("description", ""),
            }
            try:
                with open(path, encoding="utf-8") as fh:
                    header = fh.readline().strip()
                    entry["rows"] = sum(1 for _ in fh)
                    entry["columns"] = [c.strip() for c in header.split(",")] if header else []
            except OSError:
                entry["rows"] = None
                entry["columns"] = []
            files.append(entry)
    catalog = [dict({"name": name}, **meta) for name, meta in DATASET_CATALOG.items()]
    return {"datasets": files, "catalog": catalog}

def main():
    raw = sys.stdin.read()
    try:
        params = json.loads(raw) if raw.strip() else {}
    except json.JSONDecodeError as e:
        print(json.dumps({"success": False, "error": f"Invalid JSON input: {e}"}))
        return

    command = params.get("command", "train")

    try:
        if command == "train":
            result = handle_train(params)
        elif command == "predict":
            result = handle_predict(params)
        elif command == "list_algorithms":
            result = handle_list_algorithms()
        elif command == "list_datasets":
            result = handle_list_datasets()
        else:
            result = {"success": False, "error": f"Unknown command '{command}'."}
    except Exception as e:
        result = {"success": False, "error": str(e)}

    print(json.dumps(result))

if __name__ == "__main__":
    main()
