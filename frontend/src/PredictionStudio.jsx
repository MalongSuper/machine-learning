import { useEffect, useMemo, useRef, useState } from "react";
import VizCanvas from "./components/VizCanvas.jsx";
import SampleInspector from "./components/SampleInspector.jsx";
import AlgorithmDetails from "./components/AlgorithmDetails.jsx";
import { colorFor, fmt, pct } from "./lib.js";

function numericColumns(dataset) {
  if (!dataset || !dataset.rows || !dataset.rows.length) return [];
  const rows = dataset.rows;
  return (dataset.columns || []).filter((col) => {
    let n = 0;
    for (const r of rows) {
      const v = r[col];
      if (v !== undefined && String(v).trim() !== "" && Number.isFinite(Number(v))) n += 1;
    }
    return n / rows.length >= 0.8;
  });
}

function payloadSignature(payload) {
  if (!payload) return "none";
  if (payload.kind === "viz") {
    return `viz:${payload.modelId || ""}:${payload.visualization ? payload.visualization.algorithm : ""}:${payload.visualization && payload.visualization.testPoints ? payload.visualization.testPoints.length : 0}`;
  }
  const d = payload.dataset || {};
  return `dataset:${d.name || ""}:${d.targetColumn || ""}:${(d.rows || []).length}:${payload.task || ""}`;
}

export default function PredictionStudio() {
  const [payload, setPayload] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [mode, setMode] = useState("projection");
  const [featX, setFeatX] = useState(0);
  const [featY, setFeatY] = useState(1);
  const [regView, setRegView] = useState("feature");
  const [showTrain, setShowTrain] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [zoomSignal, setZoomSignal] = useState(null);
  const lastSigRef = useRef("");

  useEffect(() => {
    const handler = (e) => {
      const detail = e.detail || {};
      const sig = payloadSignature(detail);
      if (sig !== lastSigRef.current) {
        lastSigRef.current = sig;
        // Fresh visualization/dataset: reselect a sensible default sample
        // (first misclassified for classification, mirroring the old UI).
        let initial = -1;
        const viz = detail.visualization;
        if (viz && Array.isArray(viz.testPoints) && viz.testPoints.length) {
          if (viz.type === "classification") {
            const wrong = viz.testPoints.findIndex((p) => !p.correct);
            initial = wrong >= 0 ? wrong : 0;
          } else {
            initial = 0;
          }
        }
        setSelectedIndex(initial);
        setMode("projection");
        setRegView("feature");
        setFeatX(0);
        setFeatY(1);
        setZoomSignal((s) => ({ action: "reset", tick: (s ? s.tick : 0) + 1 }));
      }
      setPayload(detail);
    };
    window.addEventListener("ml-studio-update", handler);
    return () => window.removeEventListener("ml-studio-update", handler);
  }, []);

  const viz = payload && payload.kind === "viz" ? payload.visualization : null;
  const dataset = payload && payload.kind === "dataset" ? payload.dataset : null;
  const algorithmTitle = (payload && payload.algorithmTitle) || (viz ? viz.algorithm : "") || "";
  const metrics = (payload && payload.metrics) || {};

  const datasetNumeric = useMemo(() => numericColumns(dataset), [dataset]);
  const featureNames = (viz && viz.featureSpace && viz.featureSpace.features) || (viz && viz.featureNames) || [];
  const isPair = mode === "pair" && !!viz;
  const isRegression = viz && viz.type === "regression";
  const showAxesSelectors = !!viz && featureNames.length >= 2 && !(isRegression && regView !== "feature");
  const showGridToggle = !!viz && !isPair && regView === "feature" && viz.type !== "clustering";
  const showTrainToggle = !!viz && !(isRegression && regView !== "feature");

  const seriesKey = useMemo(() => {
    const sig = payloadSignature(payload);
    if (!viz) return `${sig}|dataset|${featX}|${featY}`;
    if (isRegression) return `${sig}|${regView}|${mode}|${featX}|${featY}`;
    return `${sig}|${mode}|${featX}|${featY}`;
  }, [payload, viz, isRegression, regView, mode, featX, featY]);

  // ---- Title / caption / legend -------------------------------------------------
  let title = "Dataset visualization";
  let caption = "Load a dataset to see it plotted here.";
  let legend = [];
  const proj = viz && viz.projection;
  const projNote = proj && proj.method === "pca"
    ? "Axes are principal components fitted on the training split (visualization only — model predictions always use the original features; any surface is inverse-mapped through the PCA)."
    : "Axes are the original standardized features.";
  const pairNote = "Axes are two original features you selected (standardized with the train-fitted scaler). Points are exact in this pair, but the decision surface / grid is hidden here: the fitted model lives in the full feature space, so a boundary in this view would only be a slice with the remaining features held at their mean.";
  const evr = proj && proj.explainedVarianceRatio && proj.explainedVarianceRatio.length >= 2
    ? ` PC1 explains ${pct(proj.explainedVarianceRatio[0])}, PC2 ${pct(proj.explainedVarianceRatio[1])} of variance.`
    : "";

  if (viz && viz.type === "classification") {
    title = `Classification decision regions — ${algorithmTitle}`;
    const wrong = viz.testPoints.filter((p) => !p.correct).length;
    caption = isPair
      ? `${pairNote} Ringed points are test samples (red ✕ = misclassified, ${wrong} of ${viz.testPoints.length}); small dots are training samples coloured by true class. Predictions were made in the full ${featureNames.length}-feature space — switch back to the fitted projection to see the decision regions.`
      : `Background shading is the fitted ${algorithmTitle} model's predicted class at every location; deeper shading = higher confidence where probabilities exist. Small dots are training samples coloured by true class; ringed points are test samples (red ✕ = misclassified, ${wrong} of ${viz.testPoints.length}). ${projNote}${evr} Click a test point to see how the model decided.`;
    legend = (viz.classes || []).map((label, i) => ({ color: colorFor(i), label: String(label) }));
    if (viz.algorithm === "svm") legend.push({ color: "#111827", label: "Support vector" });
    if (viz.algorithm === "knn") legend.push({ color: "#ea580c", label: "Nearest neighbour of selected sample" });
    legend.push({ x: true, label: "Misclassified test sample" });
  } else if (viz && viz.type === "regression") {
    const target = viz.targetColumn || "target";
    const details = viz.details || {};
    if (regView === "parity") {
      title = `Actual vs Predicted — ${algorithmTitle}`;
      caption = `Each point is a test sample: horizontal = actual ${target}, vertical = ${algorithmTitle} prediction. Dashed grey segments connect each prediction to the perfect-prediction line (residuals).`
        + (viz.algorithm === "svm-reg" ? ` The shaded band is the ε-insensitive tube (±${fmt(Number(details.epsilon))}).` : "")
        + (viz.algorithm === "random-forest-reg" ? " Vertical whiskers show the range of individual tree predictions behind each averaged forecast." : "")
        + (metrics.rmse !== undefined ? ` RMSE ${fmt(Number(metrics.rmse))}, R² ${metrics.r2 !== undefined ? Number(metrics.r2).toFixed(3) : "—"}.` : "")
        + " Click a point to inspect its prediction.";
      legend = [{ color: "#2563eb", label: "Test sample (predicted)" }];
      if (viz.algorithm === "svm-reg") legend.push({ color: "#9333ea", label: "ε-insensitive tube" });
      if (viz.algorithm === "random-forest-reg") legend.push({ color: "#93c5fd", label: "Individual tree predictions" });
    } else if (regView === "residual") {
      title = `Residuals — ${algorithmTitle}`;
      caption = `Horizontal = predicted ${target}, vertical = residual (actual − predicted). Points above zero are under-predictions, below zero over-predictions.`
        + (viz.algorithm === "svm-reg" ? ` The shaded band is the ±ε tube (±${fmt(Number(details.epsilon))}); residuals inside it are tolerated by SVR.` : "")
        + " Click a point to inspect its prediction.";
      legend = [{ color: "#2563eb", label: "Selected test sample" }, { color: "#7dd3fc", label: "Test sample" }];
      if (viz.algorithm === "svm-reg") legend.push({ color: "#9333ea", label: "ε-insensitive tube" });
    } else {
      title = `Regression predictions (feature surface) — ${algorithmTitle}`;
      caption = isPair
        ? `${pairNote} Test points (blue, ringed) are coloured by position only — inspect any sample for its actual/predicted/residual values. Switch back to the fitted projection to see the prediction surface.`
        : `Background shading is the fitted ${algorithmTitle} model's predicted ${target} over the 2D projection (inverse-mapped to the full feature space); light → dark = low → high prediction. Grey dots are training samples, blue ringed points are test samples. ${projNote}${evr} Click a test point to inspect its prediction.`;
      legend = [{ color: "#2563eb", label: "Test sample" }, { color: "#94a3b8", label: "Training sample" }];
      if (viz.algorithm === "svm-reg") legend.push({ color: "#9333ea", label: "Support vector" });
      if (viz.algorithm === "knn-reg") legend.push({ color: "#ea580c", label: "Neighbour of selected sample" });
    }
  } else if (viz && viz.type === "clustering") {
    title = `Clustering assignment — ${algorithmTitle}`;
    const oos = (viz.details || {}).outOfSample || {};
    caption = viz.algorithm === "dbscan"
      ? `Small points are training samples (core/border coloured by cluster, ✕ = noise). Ringed points are unseen test samples — DBSCAN has no predict() for new samples, so each inherits its nearest core sample's cluster (dashed link for the selected sample). ${isPair ? pairNote : `${projNote}${evr}`}`
      : `Small points are training samples coloured by cluster; ✕ marks centroids${viz.algorithm === "gaussian-mixture" ? " (component means) with dashed 2σ ellipses" : ""}. Ringed points are unseen test samples assigned by ${oos.native ? `the fitted ${algorithmTitle} model` : "the explicit heuristic described below"} (dashed link = nearest centroid for the selected sample). ${isPair ? pairNote : `${projNote}${evr}`} Click a test point for its assignment evidence below.`;
    const ids = [...new Set((viz.trainPoints || []).concat(viz.testPoints || []).map((p) => Number(p.cluster)))].sort((a, b) => a - b);
    legend = ids.map((id) => (id === -1
      ? { color: "#475569", label: "Noise" }
      : { color: colorFor(Math.max(0, id)), label: `Cluster ${id}` }));
    if (viz.algorithm !== "dbscan") legend.push({ x: true, label: "Centroid", dark: true });
    if (viz.algorithm === "dbscan") legend.push({ x: true, label: "Noise (train)" });
  } else if (dataset) {
    title = "Dataset visualization";
    const fxLabel = datasetNumeric[featX] || (dataset.columns || [])[0] || "";
    caption = dataset.task === "regression"
      ? `${fxLabel} vs ${dataset.targetColumn || "target"} for every sample in "${dataset.name || "dataset"}". Train a model to see its predictions on the test split here.`
      : dataset.task === "clustering"
        ? `${fxLabel} and the second numeric column for every sample in "${dataset.name || "dataset"}". Train a clustering model to colour training samples and assign test samples.`
        : `${fxLabel} vs ${datasetNumeric[featY] || fxLabel} for every sample in "${dataset.name || "dataset"}", coloured by ${dataset.targetColumn || "target"}. Train a model to overlay its decision regions and test predictions here.`;
    if (dataset.task === "classification" && dataset.targetColumn) {
      const classes = [];
      for (const r of dataset.rows || []) {
        const label = String(r[dataset.targetColumn]);
        if (!classes.includes(label)) classes.push(label);
      }
      legend = classes.map((label, i) => ({ color: colorFor(i), label }));
    } else {
      legend = [{ color: dataset.task === "regression" ? "#2563eb" : "#64748b", label: "Sample" }];
    }
  }

  const bumpZoom = (action) => setZoomSignal((s) => ({ action, tick: (s ? s.tick : 0) + 1 }));

  return (
    <div className="ps-root">
      <div className="ps-header">
        <div>
          <h3 className="ps-title">{title}</h3>
          <p className="ps-caption">{caption}</p>
        </div>
        {viz && proj && proj.method === "pca" && !isPair ? (
          <div className="ps-evr-chips">
            <span className="ps-chip">PC1 {pct(proj.explainedVarianceRatio[0])}</span>
            <span className="ps-chip">PC2 {pct(proj.explainedVarianceRatio[1])}</span>
          </div>
        ) : null}
      </div>

      <div className="ps-controls" role="group" aria-label="Visualization controls">
        {isRegression ? (
          <span className="ps-control-group" role="group" aria-label="Regression view">
            {[["feature", "Feature space"], ["parity", "Actual vs Predicted"], ["residual", "Residuals"]].map(([value, label]) => (
              <button
                key={value} type="button"
                className={`ps-tab${regView === value ? " active" : ""}`}
                aria-pressed={regView === value}
                onClick={() => setRegView(value)}
              >{label}</button>
            ))}
          </span>
        ) : null}

        {showAxesSelectors ? (
          <span className="ps-control-group">
            <label className="ps-control-label">
              Axes{" "}
              <select
                className="ps-select"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                aria-label="Axes mode"
              >
                <option value="projection">{proj && proj.method === "pca" ? "Fitted PCA projection" : "Fitted projection (raw features)"}</option>
                <option value="pair">Two original features…</option>
              </select>
            </label>
            {isPair ? (
              <>
                <label className="ps-control-label">
                  X{" "}
                  <select className="ps-select" value={featX} onChange={(e) => setFeatX(Number(e.target.value))} aria-label="X feature">
                    {featureNames.map((f, i) => <option key={i} value={i}>{f}</option>)}
                  </select>
                </label>
                <label className="ps-control-label">
                  Y{" "}
                  <select className="ps-select" value={featY} onChange={(e) => setFeatY(Number(e.target.value))} aria-label="Y feature">
                    {featureNames.map((f, i) => <option key={i} value={i}>{f}</option>)}
                  </select>
                </label>
              </>
            ) : null}
          </span>
        ) : null}

        {!viz && dataset && datasetNumeric.length >= 2 ? (
          <span className="ps-control-group">
            <label className="ps-control-label">
              X{" "}
              <select className="ps-select" value={featX} onChange={(e) => setFeatX(Number(e.target.value))} aria-label="Dataset X column">
                {datasetNumeric.map((c, i) => <option key={i} value={i}>{c}</option>)}
              </select>
            </label>
            <label className="ps-control-label">
              Y{" "}
              <select className="ps-select" value={featY} onChange={(e) => setFeatY(Number(e.target.value))} aria-label="Dataset Y column">
                {datasetNumeric.map((c, i) => <option key={i} value={i}>{c}</option>)}
              </select>
            </label>
          </span>
        ) : null}

        {showTrainToggle ? (
          <label className="ps-control-label ps-check">
            <input type="checkbox" checked={showTrain} onChange={(e) => setShowTrain(e.target.checked)} />
            Training samples
          </label>
        ) : null}
        {showGridToggle ? (
          <label className="ps-control-label ps-check">
            <input type="checkbox" checked={showGrid} disabled={isPair} onChange={(e) => setShowGrid(e.target.checked)} />
            Decision surface
          </label>
        ) : null}

        <span className="ps-control-group ps-zoom-group">
          <span className="ps-control-label">Zoom</span>
          <button type="button" className="ps-nav-btn" onClick={() => bumpZoom("out")} aria-label="Zoom out">−</button>
          <button type="button" className="ps-nav-btn" onClick={() => bumpZoom("reset")}>Reset</button>
          <button type="button" className="ps-nav-btn" onClick={() => bumpZoom("in")} aria-label="Zoom in">+</button>
        </span>
      </div>
      <p className="ps-hint ps-controls-hint">Drag to pan · scroll over the plot to zoom · click a ringed test point to inspect it.</p>

      <div className="ps-layout">
        <div className="ps-main-canvas">
          <VizCanvas
            viz={viz}
            dataset={dataset}
            mode={mode}
            featX={featX}
            featY={featY}
            regView={regView}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
            showTrain={showTrain}
            showGrid={showGrid}
            zoomSignal={zoomSignal}
            seriesKey={seriesKey}
          />
          {legend.length ? (
            <div className="ps-legend">
              {legend.map((item, i) => (
                <span className="ps-legend-item" key={i}>
                  {item.x ? (
                    <span className="ps-legend-x" style={{ color: item.dark ? "#111827" : "#dc2626" }}>✕</span>
                  ) : (
                    <span className="ps-legend-dot" style={{ background: item.color }} />
                  )}
                  {item.label}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        {viz ? (
          <SampleInspector viz={viz} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
        ) : null}
      </div>

      {viz ? (
        <AlgorithmDetails
          viz={viz}
          selectedIndex={selectedIndex}
          metrics={metrics}
          algorithmTitle={algorithmTitle}
        />
      ) : null}
    </div>
  );
}
