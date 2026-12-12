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
from sklearn.compose import TransformedTargetRegressor
from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor
from sklearn.naive_bayes import GaussianNB
from sklearn.cluster import KMeans, DBSCAN, AgglomerativeClustering
from sklearn.mixture import GaussianMixture
from sklearn.decomposition import PCA
from sklearn.neighbors import NearestNeighbors
from sklearn.metrics import pairwise_distances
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
# Shared estimator instances above are mutated per request; snapshot their
# default params so each train starts clean before applying hyperparameters.
MODEL_DEFAULTS = {key: model.get_params() for key, model in {**CLASSIFIERS, **REGRESSORS}.items()}
CLUSTERING_ALGORITHMS = ["kmeans", "dbscan", "agglomerative", "gaussian-mixture"]

ALGORITHM_INFO = {
    "linear-regression": {"title": "Linear Regression", "type": "regression", "category": "Supervised", "description": "Predicts a continuous target value using a linear relationship."},
    "logistic-regression": {"title": "Logistic Regression", "type": "classification", "category": "Supervised", "description": "Binary classification using the logistic function."},
    "softmax-regression": {"title": "Softmax Regression", "type": "classification", "category": "Supervised", "description": "Multiclass classification using the softmax function."},
    "kmeans": {"title": "K-Means Clustering", "type": "clustering", "category": "Unsupervised", "description": "Partitions data into k clusters by minimizing within-cluster variance."},
    "dbscan": {"title": "DBSCAN", "type": "clustering", "category": "Unsupervised", "description": "Density-based clustering: finds dense regions and marks sparse points as noise."},
    "agglomerative": {"title": "Agglomerative Clustering", "type": "clustering", "category": "Unsupervised", "description": "Hierarchical clustering that merges the closest clusters step by step."},
    "gaussian-mixture": {"title": "Gaussian Mixture Model", "type": "clustering", "category": "Unsupervised", "description": "Probabilistic clusters modelled as a mixture of Gaussian distributions."},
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

def save_model(model, model_id, encoders, scaler=None, feature_names=None, target_encoder=None, extra=None):
    path = os.path.join(MODELS_ROOT, f"{model_id}.joblib")
    payload = {
        "model": model,
        "encoders": encoders,
        "scaler": scaler,
        "feature_names": feature_names,
        "target_encoder": target_encoder,
    }
    if extra:
        payload.update(extra)
    joblib.dump(payload, path)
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

def _jsonable(value):
    if isinstance(value, np.ndarray):
        return [_jsonable(v) for v in value.tolist()]
    if isinstance(value, (np.integer,)):
        return int(value)
    if isinstance(value, (np.floating,)):
        return float(value)
    if isinstance(value, dict):
        return {k: _jsonable(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [_jsonable(v) for v in value]
    return value

def fit_projection(X_train_scaled, feature_names):
    """2D projection for visualization only: raw axes when 2 features, else PCA fitted on train."""
    n_features = X_train_scaled.shape[1]
    if n_features <= 2:
        return {
            "method": "raw",
            "pca": None,
            "xLabel": feature_names[0] if feature_names else "Feature 1",
            "yLabel": feature_names[1] if n_features > 1 else (feature_names[0] if feature_names else "Feature 1"),
            "explainedVarianceRatio": [],
        }
    pca = PCA(n_components=2, random_state=42)
    pca.fit(X_train_scaled)
    evr = [float(v) for v in pca.explained_variance_ratio_]
    return {
        "method": "pca",
        "pca": pca,
        "xLabel": f"PC1 ({evr[0] * 100:.1f}% variance)",
        "yLabel": f"PC2 ({evr[1] * 100:.1f}% variance)",
        "explainedVarianceRatio": evr,
    }

def project_points(projection, X_scaled):
    arr = np.asarray(X_scaled, dtype=float)
    if arr.ndim == 1:
        arr = arr.reshape(1, -1)
    if projection["method"] == "raw":
        x = arr[:, 0]
        y = arr[:, 1] if arr.shape[1] > 1 else arr[:, 0]
        return x, y
    coords = projection["pca"].transform(arr)
    return coords[:, 0], coords[:, 1]

def inverse_project(projection, coords_2d):
    arr = np.asarray(coords_2d, dtype=float)
    if projection["method"] == "raw":
        return arr
    return projection["pca"].inverse_transform(arr)

def _rounded_matrix(arr):
    return [[round(float(v), 5) for v in row] for row in np.asarray(arr, dtype=float)]

def feature_space_payload(X_train_s, X_test_s, feature_names):
    """Standardized feature matrices so the frontend can plot any original feature pair.

    Values are in the train-fitted scaler space — the same space the model was
    fitted on — so arbitrary feature-pair scatter plots stay honest without
    refitting anything.
    """
    return {
        "features": list(feature_names),
        "trainStandardized": _rounded_matrix(X_train_s),
        "testStandardized": _rounded_matrix(X_test_s),
        "note": "Standardized with the train-fitted scaler; model predictions always use the full original feature space.",
    }

def gmm_projected_covariances(model, projection):
    """Per-component 2x2 covariance in the 2D visualization projection space."""
    n_features = int(np.asarray(model.means_).shape[1])
    covs = np.asarray(model.covariances_, dtype=float)
    result = []
    for i in range(len(model.means_)):
        if model.covariance_type == "full":
            sigma = covs[i]
        elif model.covariance_type == "tied":
            sigma = covs
        elif model.covariance_type == "diag":
            sigma = np.diag(covs[i])
        else:  # spherical
            sigma = float(covs[i]) * np.eye(n_features)
        if projection["method"] == "pca":
            p = np.asarray(projection["pca"].components_, dtype=float)
            sigma2 = p @ sigma @ p.T
        else:
            idx = [0, 1] if n_features > 1 else [0, 0]
            sigma2 = sigma[np.ix_(idx, idx)]
        result.append([[float(v) for v in row] for row in sigma2])
    return result

def tree_payload(model, feature_names, class_labels=None):
    tree = model.tree_
    nodes = []
    for i in range(tree.node_count):
        left = int(tree.children_left[i])
        right = int(tree.children_right[i])
        feat = int(tree.feature[i])
        threshold = float(tree.threshold[i]) if feat >= 0 else None
        node = {
            "id": int(i),
            "left": left,
            "right": right,
            "featureIndex": feat,
            "feature": feature_names[feat] if 0 <= feat < len(feature_names) else None,
            "threshold": threshold,
            "classIndex": None,
            "classLabel": None,
            "classProbability": None,
            "distribution": None,
            "value": None,
        }
        if class_labels is not None:
            values = np.asarray(tree.value[i][0], dtype=float)
            total = float(values.sum())
            distribution = [float(v / total) if total > 0 else 0.0 for v in values]
            top = int(np.argmax(values)) if len(values) else 0
            node["classIndex"] = top
            node["classLabel"] = str(class_labels[top]) if top < len(class_labels) else str(top)
            node["classProbability"] = float(distribution[top]) if distribution else 0.0
            node["distribution"] = distribution
        else:
            node["value"] = float(np.asarray(tree.value[i]).ravel()[0])
        nodes.append(node)
    return {"nodes": nodes, "depth": int(tree.max_depth), "nLeaves": int(tree.n_leaves)}

def decision_paths_and_leaves(model, X_scaled):
    paths = []
    try:
        path_matrix = model.decision_path(X_scaled)
        indptr = path_matrix.indptr
        indices = path_matrix.indices
        for row in range(path_matrix.shape[0]):
            paths.append([int(v) for v in indices[indptr[row]:indptr[row + 1]]])
    except Exception:
        paths = [[] for _ in range(len(X_scaled))]
    try:
        leaves = [int(v) for v in model.apply(X_scaled)]
    except Exception:
        leaves = [-1] * len(X_scaled)
    return paths, leaves

def mlp_hidden_activations(model, X_scaled):
    layer_sizes = [int(model.coefs_[0].shape[0])] + [int(c.shape[1]) for c in model.coefs_]
    hidden_layers = []
    current = np.asarray(X_scaled, dtype=float)
    for layer_index, (weights, bias) in enumerate(zip(model.coefs_, model.intercepts_)):
        z = current @ weights + bias
        if layer_index < len(model.coefs_) - 1:
            activation = getattr(model, "activation", "relu")
            if activation == "relu":
                z = np.maximum(z, 0)
            elif activation == "tanh":
                z = np.tanh(z)
            elif activation == "logistic":
                z = 1.0 / (1.0 + np.exp(-z))
            hidden_layers.append(z)
            current = z
    activations_by_test = []
    for row in range(current.shape[0] if hidden_layers else len(X_scaled)):
        activations_by_test.append([[float(v) for v in layer[row]] for layer in hidden_layers])
    return layer_sizes, activations_by_test

def build_classification_viz(algorithm, model, X_train_s, X_test_s, y_train, y_test, y_pred, feature_names, scaler, decode_label):
    classes_encoded = list(model.classes_)
    classes_decoded = [decode_label(v) for v in classes_encoded]
    position = {int(v): i for i, v in enumerate(classes_encoded)}
    y_train_arr = np.asarray(y_train)
    y_test_arr = np.asarray(y_test)
    y_pred_arr = np.asarray(y_pred)

    projection = fit_projection(np.asarray(X_train_s), feature_names)
    train_x, train_y = project_points(projection, X_train_s)
    test_x, test_y = project_points(projection, X_test_s)
    train_points = [
        {"x": float(train_x[i]), "y": float(train_y[i]), "classIndex": position.get(int(y_train_arr[i]), -1), "actual": decode_label(y_train_arr[i])}
        for i in range(len(train_x))
    ]

    probabilities = None
    if hasattr(model, "predict_proba"):
        try:
            probabilities = np.asarray(model.predict_proba(X_test_s), dtype=float)
        except Exception:
            probabilities = None
    scores = None
    if hasattr(model, "decision_function"):
        try:
            raw_scores = np.asarray(model.decision_function(X_test_s), dtype=float)
            if raw_scores.ndim == 1:
                scores = [[float(v)] for v in raw_scores]
            else:
                scores = [[float(v) for v in row] for row in raw_scores]
        except Exception:
            scores = None

    test_points = []
    for i in range(len(y_test_arr)):
        test_points.append({
            "x": float(test_x[i]),
            "y": float(test_y[i]),
            "actual": decode_label(y_test_arr[i]),
            "predicted": decode_label(y_pred_arr[i]),
            "actualIdx": position.get(int(y_test_arr[i]), -1),
            "predictedIdx": position.get(int(y_pred_arr[i]), -1),
            "correct": bool(int(y_test_arr[i]) == int(y_pred_arr[i])),
            "probabilities": [float(v) for v in probabilities[i]] if probabilities is not None else None,
            "scores": scores[i] if scores is not None else None,
        })

    # Decision-region grid over the 2D projection, mapped back to model space.
    all_x = np.concatenate([train_x, test_x])
    all_y = np.concatenate([train_y, test_y])
    def _bounds(values):
        lo = float(np.min(values)); hi = float(np.max(values))
        if lo == hi:
            lo -= 0.5; hi += 0.5
        pad = (hi - lo) * 0.05
        return lo - pad, hi + pad
    x_min, x_max = _bounds(all_x)
    y_min, y_max = _bounds(all_y)
    nx = ny = 36
    grid_centers_x = np.linspace(x_min, x_max, nx)
    grid_centers_y = np.linspace(y_min, y_max, ny)
    grid_2d = np.array([[gx, gy] for gy in grid_centers_y for gx in grid_centers_x], dtype=float)
    grid_scaled = inverse_project(projection, grid_2d)
    grid_pred = model.predict(grid_scaled)
    winners = [position.get(int(v), -1) for v in grid_pred]
    confidence = None
    if probabilities is not None and hasattr(model, "predict_proba"):
        try:
            grid_proba = np.asarray(model.predict_proba(grid_scaled), dtype=float)
            confidence = [float(v) for v in np.max(grid_proba, axis=1)]
        except Exception:
            confidence = None
    grid_scores = None
    if algorithm == "svm" and len(classes_encoded) == 2 and hasattr(model, "decision_function"):
        try:
            grid_scores = [float(v) for v in np.asarray(model.decision_function(grid_scaled), dtype=float).ravel()]
        except Exception:
            grid_scores = None

    details = {}
    if algorithm in ("logistic-regression", "softmax-regression"):
        coef = np.asarray(model.coef_, dtype=float)
        intercept = np.asarray(model.intercept_, dtype=float).ravel()
        rows = []
        if coef.ndim == 1:
            rows.append({"label": str(classes_decoded[-1]), "weights": [float(v) for v in coef], "intercept": float(intercept[0]) if len(intercept) else 0.0})
        else:
            for i in range(coef.shape[0]):
                rows.append({"label": str(classes_decoded[i]), "weights": [float(v) for v in coef[i]], "intercept": float(intercept[i]) if i < len(intercept) else 0.0})
        details["coefficients"] = {"features": feature_names, "rows": rows, "note": "Weights apply to standardized features."}
    elif algorithm == "knn":
        distances, indices = model.kneighbors(X_test_s)
        details["neighbors"] = [
            {
                "indices": [int(v) for v in indices[i]],
                "distances": [float(v) for v in distances[i]],
                "labels": [decode_label(y_train_arr[int(v)]) for v in indices[i]],
            }
            for i in range(len(indices))
        ]
        details["nNeighbors"] = int(getattr(model, "n_neighbors", len(indices[0]) if len(indices) else 0))
    elif algorithm == "decision-tree":
        paths, leaves = decision_paths_and_leaves(model, X_test_s)
        details["tree"] = tree_payload(model, feature_names, classes_decoded)
        details["paths"] = paths
        details["leaves"] = leaves
    elif algorithm == "random-forest":
        votes = np.zeros((len(y_test_arr), len(classes_encoded)), dtype=int)
        tree_accuracies = []
        tree_predictions_by_test = [[] for _ in range(len(y_test_arr))]
        for estimator in model.estimators_:
            est_pred = estimator.predict(X_test_s)
            tree_accuracies.append(float(accuracy_score(y_test_arr, est_pred)))
            for i, value in enumerate(est_pred):
                class_idx = position.get(int(value), 0)
                votes[i, class_idx] += 1
                tree_predictions_by_test[i].append(int(class_idx))
        details["votesByTest"] = [[int(v) for v in row] for row in votes]
        details["treePredictionsByTest"] = tree_predictions_by_test
        details["treeAccuracies"] = tree_accuracies
        details["nTrees"] = int(len(model.estimators_))
    elif algorithm == "gradient-boosting":
        staged_accuracy = []
        staged_predictions_by_test = [[] for _ in range(len(y_test_arr))]
        for stage_pred in model.staged_predict(X_test_s):
            staged_accuracy.append(float(accuracy_score(y_test_arr, stage_pred)))
            for i, value in enumerate(stage_pred):
                staged_predictions_by_test[i].append(int(position.get(int(value), 0)))
        details["stagedAccuracy"] = staged_accuracy
        details["stagedPredictionsByTest"] = staged_predictions_by_test
        details["nStages"] = int(len(staged_accuracy))
    elif algorithm == "naive-bayes":
        scale = np.asarray(scaler.scale_, dtype=float)
        center = np.asarray(scaler.mean_, dtype=float)
        if hasattr(model, "class_log_prior_"):
            priors = np.exp(np.asarray(model.class_log_prior_, dtype=float))
        elif hasattr(model, "class_prior_"):
            priors = np.asarray(model.class_prior_, dtype=float)
        else:
            counts = np.asarray(model.class_count_, dtype=float)
            priors = counts / counts.sum()
        details["priors"] = [float(v) for v in priors]
        details["means"] = [[float(v) for v in row] for row in (np.asarray(model.theta_, dtype=float) * scale + center)]
        details["vars"] = [[float(v) for v in row] for row in (np.asarray(model.var_, dtype=float) * (scale ** 2))]
        details["features"] = feature_names
        # Per-sample posterior evidence: joint log-likelihood per class and the
        # per-feature Gaussian log-likelihoods (in standardized space, where
        # theta_/var_ live) that sum to it.
        try:
            theta_s = np.asarray(model.theta_, dtype=float)
            var_s = np.asarray(model.var_, dtype=float)
            x_test_arr = np.asarray(X_test_s, dtype=float)
            feature_ll = []
            for i in range(x_test_arr.shape[0]):
                per_class = []
                for c in range(theta_s.shape[0]):
                    per_class.append([
                        float(-0.5 * np.log(2.0 * np.pi * var_s[c, j]) - ((x_test_arr[i, j] - theta_s[c, j]) ** 2) / (2.0 * var_s[c, j]))
                        for j in range(theta_s.shape[1])
                    ])
                feature_ll.append(per_class)
            details["featureLogLikelihoodByTest"] = feature_ll
            if hasattr(model, "_joint_log_likelihood"):
                details["jointLogLikelihoodByTest"] = [[float(v) for v in row] for row in np.asarray(model._joint_log_likelihood(x_test_arr), dtype=float)]
            else:
                log_prior = np.log(np.asarray(priors, dtype=float) + 1e-300)
                details["jointLogLikelihoodByTest"] = [
                    [float(log_prior[c] + sum(feature_ll[i][c])) for c in range(theta_s.shape[0])]
                    for i in range(x_test_arr.shape[0])
                ]
        except Exception:
            pass
    elif algorithm == "svm":
        support_scaled = np.asarray(model.support_vectors_, dtype=float)
        support_pred = model.predict(support_scaled)
        sup_x, sup_y = project_points(projection, support_scaled)
        support_vectors = [
            {"x": float(sup_x[i]), "y": float(sup_y[i]), "classIndex": position.get(int(support_pred[i]), -1)}
            for i in range(len(sup_x))
        ]
        counts = [0] * len(classes_encoded)
        for value in support_pred:
            counts[position.get(int(value), 0)] += 1
        details["supportVectors"] = support_vectors
        details["supportCounts"] = counts
        details["nSupport"] = int(len(support_vectors))
    elif algorithm == "neural-network":
        layer_sizes, activations = mlp_hidden_activations(model, X_test_s)
        details["layerSizes"] = layer_sizes
        details["hiddenActivationsByTest"] = activations
        details["activation"] = str(getattr(model, "activation", "relu"))

    return {
        "type": "classification",
        "algorithm": algorithm,
        "classes": classes_decoded,
        "featureNames": list(feature_names),
        "featureSpace": feature_space_payload(X_train_s, X_test_s, feature_names),
        "projection": {
            "method": projection["method"],
            "xLabel": projection["xLabel"],
            "yLabel": projection["yLabel"],
            "explainedVarianceRatio": projection["explainedVarianceRatio"],
        },
        "grid": {
            "nx": nx, "ny": ny, "xMin": x_min, "xMax": x_max, "yMin": y_min, "yMax": y_max,
            "winners": winners, "confidence": confidence, "scoresBinary": grid_scores,
        },
        "trainPoints": train_points,
        "testPoints": test_points,
        "details": details,
        "xFeature": projection["xLabel"],
        "yFeature": projection["yLabel"],
    }

def build_regression_viz(algorithm, model, X_train_s, X_test_s, y_train, y_test, y_pred, feature_names, target_column):
    y_train_arr = np.asarray(y_train, dtype=float)
    y_test_arr = np.asarray(y_test, dtype=float)
    y_pred_arr = np.asarray(y_pred, dtype=float)

    # Feature-space projection (visualization only): raw when <=2 features,
    # else PCA fitted on train. Predictions themselves use all features.
    projection = fit_projection(np.asarray(X_train_s), feature_names)
    train_x, train_y = project_points(projection, X_train_s)
    test_x, test_y = project_points(projection, X_test_s)
    try:
        y_train_pred = np.asarray(model.predict(X_train_s), dtype=float)
    except Exception:
        y_train_pred = y_train_arr.copy()
    train_points = [
        {
            "x": float(train_x[i]), "y": float(train_y[i]),
            "actual": float(y_train_arr[i]), "predicted": float(y_train_pred[i]),
            "residual": float(y_train_arr[i] - y_train_pred[i]),
        }
        for i in range(len(train_x))
    ]
    test_points = [
        {
            "x": float(test_x[i]), "y": float(test_y[i]),
            "actual": float(y_test_arr[i]), "predicted": float(y_pred_arr[i]),
            "residual": float(y_test_arr[i] - y_pred_arr[i]),
        }
        for i in range(len(y_test_arr))
    ]

    # Prediction-surface grid over the 2D projection, mapped back to the full
    # standardized feature space through the inverse projection.
    all_x = np.concatenate([train_x, test_x])
    all_y = np.concatenate([train_y, test_y])
    def _bounds(values):
        lo = float(np.min(values)); hi = float(np.max(values))
        if lo == hi:
            lo -= 0.5; hi += 0.5
        pad = (hi - lo) * 0.05
        return lo - pad, hi + pad
    x_min, x_max = _bounds(all_x)
    y_min, y_max = _bounds(all_y)
    nx = ny = 36
    grid_2d = np.array(
        [[gx, gy] for gy in np.linspace(y_min, y_max, ny) for gx in np.linspace(x_min, x_max, nx)],
        dtype=float,
    )
    grid_scaled = inverse_project(projection, grid_2d)
    try:
        grid_predictions = [round(float(v), 5) for v in np.asarray(model.predict(grid_scaled), dtype=float).ravel()]
    except Exception:
        grid_predictions = None

    details = {}
    if algorithm == "linear-regression":
        details["coefficients"] = {
            "features": feature_names,
            "weights": [float(v) for v in np.asarray(model.coef_, dtype=float).ravel()],
            "intercept": float(np.asarray(model.intercept_, dtype=float).ravel()[0]),
            "note": "Weights apply to standardized features.",
        }
    elif algorithm == "decision-tree-reg":
        paths, leaves = decision_paths_and_leaves(model, X_test_s)
        details["tree"] = tree_payload(model, feature_names, None)
        details["paths"] = paths
        details["leaves"] = leaves
    elif algorithm == "random-forest-reg":
        per_tree = []
        for estimator in model.estimators_:
            per_tree.append([float(v) for v in np.asarray(estimator.predict(X_test_s), dtype=float)])
        by_test = [[float(per_tree[t][i]) for t in range(len(per_tree))] for i in range(len(y_test_arr))]
        details["treePredictionsByTest"] = by_test
        details["nTrees"] = int(len(per_tree))
    elif algorithm == "gradient-boosting-reg":
        staged = []
        staged_rmse = []
        for stage_pred in model.staged_predict(X_test_s):
            arr = np.asarray(stage_pred, dtype=float)
            staged.append(arr)
            staged_rmse.append(float(np.sqrt(mean_squared_error(y_test_arr, arr))))
        details["stagedRmse"] = staged_rmse
        details["stagedPredictionsByTest"] = [
            [float(stage[i]) for stage in staged] for i in range(len(y_test_arr))
        ]
        details["nStages"] = int(len(staged))
    elif algorithm == "knn-reg":
        distances, indices = model.kneighbors(X_test_s)
        details["neighbors"] = [
            {
                "indices": [int(v) for v in indices[i]],
                "distances": [float(v) for v in distances[i]],
                "labels": [float(y_train_arr[int(v)]) for v in indices[i]],
            }
            for i in range(len(indices))
        ]
        details["nNeighbors"] = int(getattr(model, "n_neighbors", len(indices[0]) if len(indices) else 0))
    elif algorithm == "svm-reg":
        # SVR's C/epsilon live in target units, so fit on standardized y and
        # report epsilon back in original units for the tube overlay.
        regressor = getattr(model, "regressor_", model)
        y_scale = float(np.std(y_train_arr)) or 1.0
        details["epsilon"] = float(regressor.epsilon) * y_scale
        details["nSupport"] = int(len(regressor.support_vectors_))
        details["supportIndices"] = [int(v) for v in np.asarray(regressor.support_).ravel()[:80]]
        try:
            sup_x, sup_y = project_points(projection, np.asarray(regressor.support_vectors_, dtype=float))
            details["supportVectors"] = [
                {"x": float(sup_x[i]), "y": float(sup_y[i])} for i in range(len(sup_x))
            ]
        except Exception:
            details["supportVectors"] = []
    elif algorithm == "neural-network-reg":
        layer_sizes, activations = mlp_hidden_activations(model, X_test_s)
        details["layerSizes"] = layer_sizes
        details["hiddenActivationsByTest"] = activations
        details["activation"] = str(getattr(model, "activation", "relu"))

    return {
        "type": "regression",
        "algorithm": algorithm,
        "targetColumn": target_column,
        "featureNames": list(feature_names),
        "featureSpace": feature_space_payload(X_train_s, X_test_s, feature_names),
        "projection": {
            "method": projection["method"],
            "xLabel": projection["xLabel"],
            "yLabel": projection["yLabel"],
            "explainedVarianceRatio": projection["explainedVarianceRatio"],
        },
        "grid": {
            "nx": nx, "ny": ny, "xMin": x_min, "xMax": x_max, "yMin": y_min, "yMax": y_max,
            "predictions": grid_predictions,
            "note": "Predicted target at each grid location in the 2D projection (inverse-mapped to the full feature space).",
        },
        "trainPoints": train_points,
        "testPoints": test_points,
        "details": details,
        "xFeature": projection["xLabel"],
        "yFeature": target_column or "",
    }

def handle_clustering_fit(algorithm, df, hyperparameters, test_size, dataset_name):
    X, _, encoders, _ = prepare_features(df, None)
    feature_names = X.columns.tolist()
    if len(X) < 4:
        raise ValueError("Clustering needs at least 4 samples.")
    clamped_test = min(max(float(test_size or 0.2), 0.05), 0.5)
    indices = np.arange(len(X))
    X_train, X_test, idx_train, idx_test = train_test_split(X, indices, test_size=clamped_test, random_state=42)
    scaler = StandardScaler()
    X_train_s = scaler.fit_transform(X_train)
    X_test_s = scaler.transform(X_test)
    X_train_arr = np.asarray(X_train_s, dtype=float)
    X_test_arr = np.asarray(X_test_s, dtype=float)

    n_clusters = int(hyperparameters.get("n_clusters", 5))
    n_clusters = min(max(n_clusters, 2), 10)
    model = None
    labels_train = None
    if algorithm == "kmeans":
        model = KMeans(n_clusters=n_clusters, random_state=42, n_init=10)
        labels_train = model.fit_predict(X_train_s)
    elif algorithm == "dbscan":
        eps = float(hyperparameters.get("eps", 0.7))
        min_samples = int(hyperparameters.get("min_samples", 5))
        model = DBSCAN(eps=eps, min_samples=min_samples)
        labels_train = model.fit_predict(X_train_s)
    elif algorithm == "agglomerative":
        linkage_name = str(hyperparameters.get("linkage", "ward"))
        model = AgglomerativeClustering(n_clusters=n_clusters, linkage=linkage_name)
        labels_train = model.fit_predict(X_train_s)
    elif algorithm == "gaussian-mixture":
        model = GaussianMixture(n_components=n_clusters, covariance_type=str(hyperparameters.get("covariance_type", "full")), random_state=42, n_init=2)
        model.fit(X_train_s)
        labels_train = model.predict(X_train_s)
    else:
        raise ValueError(f"Unknown clustering algorithm '{algorithm}'.")

    labels_train = np.asarray(labels_train)
    test_points_extra = {}
    centroids_scaled = None
    centroid_ids = []
    extra_save = {"clusterAlgorithm": algorithm}

    if algorithm == "kmeans":
        labels_test = model.predict(X_test_s)
        dist_matrix = pairwise_distances(X_test_arr, np.asarray(model.cluster_centers_, dtype=float))
        test_points_extra["distances"] = [[float(v) for v in row] for row in dist_matrix]
        centroids_scaled = np.asarray(model.cluster_centers_, dtype=float)
        centroid_ids = list(range(centroids_scaled.shape[0]))
    elif algorithm == "gaussian-mixture":
        labels_test = model.predict(X_test_s)
        proba = np.asarray(model.predict_proba(X_test_s), dtype=float)
        test_points_extra["probabilities"] = [[float(v) for v in row] for row in proba]
        centroids_scaled = np.asarray(model.means_, dtype=float)
        centroid_ids = list(range(centroids_scaled.shape[0]))
    elif algorithm == "dbscan":
        core_positions = np.asarray(model.core_sample_indices_, dtype=int)
        if len(core_positions):
            neighbours = NearestNeighbors(n_neighbors=1).fit(X_train_arr[core_positions])
            dists, inds = neighbours.kneighbors(X_test_arr)
            labels_test = labels_train[core_positions[inds.ravel()]]
            test_points_extra["nearestCoreDistance"] = [float(v) for v in dists.ravel()]
            test_points_extra["nearestCoreTrainIndex"] = [int(idx_train[core_positions[int(v)]]) for v in inds.ravel()]
        else:
            labels_test = np.full(len(X_test_arr), -1, dtype=int)
            test_points_extra["nearestCoreDistance"] = [None] * len(X_test_arr)
            test_points_extra["nearestCoreTrainIndex"] = [-1] * len(X_test_arr)
        extra_save["coreSamplesScaled"] = X_train_arr[core_positions] if len(core_positions) else np.zeros((0, X_train_arr.shape[1]))
        extra_save["coreLabels"] = labels_train[core_positions] if len(core_positions) else np.array([], dtype=int)
        unique_labels = sorted({int(v) for v in labels_train if int(v) != -1})
        centroid_ids = unique_labels
        if unique_labels:
            centroids_scaled = np.array([X_train_arr[labels_train == c].mean(axis=0) for c in unique_labels], dtype=float)
        else:
            centroids_scaled = np.zeros((0, X_train_arr.shape[1]), dtype=float)
    else:  # agglomerative: assign by nearest computed centroid
        unique_labels = sorted({int(v) for v in labels_train})
        centroid_ids = unique_labels
        centroids_scaled = np.array([X_train_arr[labels_train == c].mean(axis=0) for c in unique_labels], dtype=float)
        dist_matrix = pairwise_distances(X_test_arr, centroids_scaled)
        labels_test = np.array([unique_labels[int(v)] for v in np.argmin(dist_matrix, axis=1)], dtype=int) if unique_labels else np.full(len(X_test_arr), -1)
        test_points_extra["distances"] = [[float(v) for v in row] for row in dist_matrix]

    if centroids_scaled is not None and len(centroids_scaled):
        extra_save["centroidsScaled"] = np.asarray(centroids_scaled, dtype=float)
        extra_save["centroidIds"] = [int(v) for v in centroid_ids]

    labels_test = np.asarray(labels_test, dtype=int)
    all_labels = np.empty(len(X), dtype=int)
    all_labels[np.asarray(idx_train, dtype=int)] = labels_train
    all_labels[np.asarray(idx_test, dtype=int)] = labels_test

    roles = {}
    core_set = set()
    if algorithm == "dbscan":
        core_set = {int(v) for v in np.asarray(model.core_sample_indices_, dtype=int).ravel()}
    for pos, original_index in enumerate(np.asarray(idx_train, dtype=int)):
        if algorithm == "dbscan":
            if pos in core_set:
                roles[int(original_index)] = "core"
            elif int(labels_train[pos]) == -1:
                roles[int(original_index)] = "noise"
            else:
                roles[int(original_index)] = "border"
        else:
            roles[int(original_index)] = "train"
    for original_index in np.asarray(idx_test, dtype=int):
        roles[int(original_index)] = "test"

    projection = fit_projection(X_train_arr, feature_names)
    train_x, train_y = project_points(projection, X_train_arr)
    test_x, test_y = project_points(projection, X_test_arr)
    train_points = [
        {
            "x": float(train_x[i]), "y": float(train_y[i]),
            "cluster": int(labels_train[i]),
            "role": roles.get(int(idx_train[i]), "train"),
            "index": int(idx_train[i]),
        }
        for i in range(len(train_x))
    ]
    test_points = []
    train_by_original = {int(idx_train[i]): train_points[i] for i in range(len(train_points))}
    for i in range(len(test_x)):
        point = {"x": float(test_x[i]), "y": float(test_y[i]), "cluster": int(labels_test[i]), "index": int(idx_test[i])}
        if "probabilities" in test_points_extra:
            point["probabilities"] = test_points_extra["probabilities"][i]
        if "distances" in test_points_extra:
            point["distances"] = test_points_extra["distances"][i]
        if "nearestCoreDistance" in test_points_extra:
            point["nearestCoreDistance"] = test_points_extra["nearestCoreDistance"][i]
            point["nearestCoreTrainIndex"] = test_points_extra["nearestCoreTrainIndex"][i]
            core_point = train_by_original.get(int(test_points_extra["nearestCoreTrainIndex"][i]))
            if core_point is not None:
                point["nearestCoreX"] = float(core_point["x"])
                point["nearestCoreY"] = float(core_point["y"])
        test_points.append(point)

    centroids_2d = []
    centroids_original = []
    if centroids_scaled is not None and len(centroids_scaled):
        cen_x, cen_y = project_points(projection, centroids_scaled)
        centers_orig = scaler.inverse_transform(np.asarray(centroids_scaled, dtype=float))
        x_idx = 0
        y_idx = 1 if len(feature_names) > 1 else 0
        for j, cluster_id in enumerate(centroid_ids):
            centroids_2d.append({"cluster": int(cluster_id), "x": float(cen_x[j]), "y": float(cen_y[j])})
            centroids_original.append({
                "cluster": int(cluster_id),
                "x": float(centers_orig[j][x_idx]),
                "y": float(centers_orig[j][y_idx]),
                "values": [float(v) for v in np.asarray(centers_orig[j], dtype=float)],
            })

    metrics = {}
    unique_train = sorted({int(v) for v in labels_train if int(v) != -1})
    metrics["clusters"] = int(len(unique_train))
    if algorithm == "kmeans":
        metrics["inertia"] = float(model.inertia_)
    if algorithm == "gaussian-mixture":
        metrics["bic"] = float(model.bic(X_train_s))
    if algorithm == "dbscan":
        metrics["noiseRatio"] = float(np.mean(labels_train == -1)) if len(labels_train) else 0.0
    silhouette = None
    try:
        if algorithm == "dbscan":
            mask = labels_train != -1
            if len(set(labels_train[mask].tolist())) > 1 and int(mask.sum()) > len(set(labels_train[mask].tolist())):
                silhouette = float(silhouette_score(X_train_arr[mask], labels_train[mask]))
        elif 1 < len(set(labels_train.tolist())) < len(labels_train):
            silhouette = float(silhouette_score(X_train_arr, labels_train))
    except Exception:
        silhouette = None
    if silhouette is not None:
        metrics["silhouette"] = silhouette

    details = {
        "nClusters": int(len(unique_train)),
        "weights": [float(v) for v in np.asarray(model.weights_, dtype=float)] if algorithm == "gaussian-mixture" else None,
        "dendrogram": None,
        "roleCounts": {},
    }
    for role in roles.values():
        details["roleCounts"][role] = details["roleCounts"].get(role, 0) + 1
    if algorithm == "dbscan":
        details["eps"] = float(model.eps)
        details["minSamples"] = int(model.min_samples)
    # Honest out-of-sample semantics: only KMeans and GaussianMixture expose a
    # native predict() for unseen samples. DBSCAN and AgglomerativeClustering
    # do not — the assignments above come from explicit heuristics and must be
    # labelled as such in the UI.
    out_of_sample = {
        "kmeans": {
            "native": True,
            "method": "Native KMeans.predict() — nearest fitted centroid (cluster_centers_) in the full standardized feature space.",
        },
        "gaussian-mixture": {
            "native": True,
            "method": "Native GaussianMixture.predict() / predict_proba() from the fitted mixture components.",
        },
        "dbscan": {
            "native": False,
            "method": "Heuristic (not DBSCAN.predict — DBSCAN has no predict for unseen samples): each test sample inherits the cluster of its nearest core sample (model.core_sample_indices_) in standardized space.",
        },
        "agglomerative": {
            "native": False,
            "method": "Heuristic (not AgglomerativeClustering.predict — it has no predict for unseen samples): each test sample joins the cluster whose training centroid (mean of fitted train members) is nearest in standardized space. The dendrogram shows only the fitted training hierarchy.",
        },
    }
    details["outOfSample"] = out_of_sample.get(algorithm, {"native": False, "method": ""})
    if algorithm == "gaussian-mixture":
        try:
            details["covariancesProjected"] = gmm_projected_covariances(model, projection)
        except Exception:
            details["covariancesProjected"] = None
    if algorithm == "agglomerative":
        try:
            from scipy.cluster.hierarchy import linkage as scipy_linkage
            method = str(hyperparameters.get("linkage", "ward"))
            if method not in ("ward", "complete", "single", "average"):
                method = "ward"
            merges = scipy_linkage(X_train_arr, method=method)
            details["dendrogram"] = [[int(row[0]), int(row[1]), float(row[2]), int(row[3])] for row in merges]
            details["linkage"] = method
        except Exception:
            details["dendrogram"] = None

    model_id = str(uuid.uuid4())
    save_model(model, model_id, encoders, scaler=scaler, feature_names=feature_names, extra=extra_save)
    return {
        "success": True,
        "modelId": model_id,
        "algorithm": algorithm,
        "taskType": "clustering",
        "dataset": dataset_name,
        "metrics": metrics,
        "clusterLabels": [int(v) for v in all_labels],
        "centroids": centroids_original,
        "visualization": {
            "type": "clustering",
            "algorithm": algorithm,
            "featureNames": feature_names,
            "featureSpace": feature_space_payload(X_train_arr, X_test_arr, feature_names),
            "projection": {
                "method": projection["method"],
                "xLabel": projection["xLabel"],
                "yLabel": projection["yLabel"],
                "explainedVarianceRatio": projection["explainedVarianceRatio"],
            },
            "trainPoints": train_points,
            "testPoints": test_points,
            "centroids": centroids_2d,
            "details": details,
            "xFeature": projection["xLabel"],
            "yFeature": projection["yLabel"],
        },
        "featureNames": feature_names,
        "trainSize": int(len(X_train_arr)),
        "testSize": int(len(X_test_arr)),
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

    if algorithm in CLUSTERING_ALGORITHMS:
        return handle_clustering_fit(algorithm, df, hyperparameters, test_size, dataset_name)

    if target_column not in df.columns:
        raise ValueError(f"Target column '{target_column}' not found in dataset.")

    # The target must fit the problem: classification labels are object
    # (text/categorical) columns; regression targets are numeric (int/float).
    target_series = df[target_column]
    if algorithm in REGRESSION_ALGORITHMS:
        if not pd.api.types.is_numeric_dtype(target_series) or pd.api.types.is_bool_dtype(target_series):
            raise ValueError(
                f"Regression target '{target_column}' must be numeric (int/float), "
                f"but it is {target_series.dtype}. Choose a numeric column as the target."
            )
    else:
        if pd.api.types.is_numeric_dtype(target_series) and not isinstance(target_series.dtype, pd.CategoricalDtype):
            raise ValueError(
                f"Classification target '{target_column}' must be an object (text/categorical) column, "
                f"but it is {target_series.dtype}. Choose a text label column, or use Regression for numeric targets."
            )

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
    model.set_params(**MODEL_DEFAULTS[algorithm])

    for key, value in hyperparameters.items():
        if key == "hidden_layer_sizes" and isinstance(value, list):
            value = tuple(int(v) for v in value if int(v) > 0)
        if hasattr(model, key):
            model.set_params(**{key: value})

    split_kwargs = {"test_size": test_size, "random_state": 42}
    if not is_regression:
        _, class_counts = np.unique(y, return_counts=True)
        if len(class_counts) > 1 and class_counts.min() >= 2:
            split_kwargs["stratify"] = y
    X_train, X_test, y_train, y_test = train_test_split(X, y, **split_kwargs)

    scaler = StandardScaler()
    X_train_s = scaler.fit_transform(X_train)
    X_test_s = scaler.transform(X_test)

    if algorithm == "svm-reg":
        # Default C=1/epsilon=0.1 are calibrated for O(1) targets; standardize
        # y so SVR behaves sensibly on targets like house prices (~1e5).
        model = TransformedTargetRegressor(regressor=model, transformer=StandardScaler())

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

    # Algorithm-specific visualization payload built from the fitted estimator
    # (decision-region grid / parity points + per-algorithm details).
    if is_regression:
        result["visualization"] = build_regression_viz(
            algorithm, model, X_train_s, X_test_s, y_train, y_test, y_pred, feature_names, target_column
        )
    else:
        result["visualization"] = build_classification_viz(
            algorithm, model, X_train_s, X_test_s, y_train, y_test, y_pred, feature_names, scaler, decode_label
        )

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

    assignment_method = None
    if hasattr(model, "predict"):
        preds = model.predict(X)
        assignment_method = "Native model.predict()."
    else:
        # Clustering models without predict(): assign by nearest core point
        # (DBSCAN) or nearest centroid (Agglomerative) in standardized space.
        arr = np.asarray(X, dtype=float)
        cluster_algorithm = data.get("clusterAlgorithm")
        if cluster_algorithm == "dbscan" and data.get("coreSamplesScaled") is not None and len(data.get("coreSamplesScaled")):
            core = np.asarray(data["coreSamplesScaled"], dtype=float)
            core_labels = np.asarray(data["coreLabels"])
            if len(core):
                nn = NearestNeighbors(n_neighbors=1).fit(core)
                _, inds = nn.kneighbors(arr)
                preds = core_labels[inds.ravel()]
                assignment_method = "Heuristic: cluster of the nearest DBSCAN core sample (DBSCAN has no predict() for unseen samples)."
            else:
                preds = np.full(len(arr), -1, dtype=int)
        elif data.get("centroidsScaled") is not None and len(data.get("centroidsScaled")):
            centroids = np.asarray(data["centroidsScaled"], dtype=float)
            centroid_ids = data.get("centroidIds") or list(range(len(centroids)))
            dist_matrix = pairwise_distances(arr, centroids)
            preds = np.array([centroid_ids[int(v)] for v in np.argmin(dist_matrix, axis=1)])
            assignment_method = "Heuristic: nearest training centroid (this clustering model has no predict() for unseen samples)."
        else:
            raise ValueError("This model does not support prediction for new samples.")
    result = {"modelId": model_id, "predictions": [float(v) if isinstance(v, (int, float, np.integer, np.floating)) else int(v) for v in preds], "assignmentMethod": assignment_method}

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
