import React from "react";
import { createRoot } from "react-dom/client";
import PredictionStudio from "./PredictionStudio.jsx";
import "./styles.css";

// Bridge from the host (vanilla) ML Playground page to the React studio.
// The host page sets window.MLStudio.setVisualization(...) after training
// and setDatasetView(...) before training; if this bundle fails to load the
// host keeps its legacy canvas rendering untouched.
let seq = 0;
function dispatch(detail) {
  seq += 1;
  window.dispatchEvent(new CustomEvent("ml-studio-update", { detail: { ...detail, seq } }));
}

window.MLStudio = {
  setVisualization({ visualization, metrics, algorithmTitle, datasetName, modelId, taskType }) {
    dispatch({
      kind: "viz",
      visualization,
      metrics: metrics || {},
      algorithmTitle: algorithmTitle || "",
      datasetName: datasetName || "",
      modelId: modelId || "",
      taskType: taskType || (visualization && visualization.type) || "",
    });
  },
  setDatasetView({ dataset, task }) {
    dispatch({ kind: "dataset", dataset, task: task || "" });
  },
  clear() {
    dispatch({ kind: "empty" });
  },
  isActive() {
    return Boolean(window.__ML_STUDIO_ACTIVE__);
  },
};

const rootEl = document.getElementById("prediction-studio-root");
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <PredictionStudio />
    </React.StrictMode>
  );
  window.__ML_STUDIO_ACTIVE__ = true;
}
