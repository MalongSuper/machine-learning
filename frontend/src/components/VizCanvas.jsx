import { useEffect, useMemo, useRef, useState } from "react";
import { COLORS, colorFor, fmt, paddedBounds, clamp } from "../lib.js";

const MARGIN = { left: 64, right: 16, top: 14, bottom: 44 };

function featurePairPoints(viz, featX, featY) {
  const fs = viz.featureSpace;
  if (!fs) return { train: [], test: [] };
  const fx = clamp(featX, 0, Math.max(0, fs.features.length - 1));
  const fy = clamp(featY, 0, Math.max(0, fs.features.length - 1));
  return {
    train: fs.trainStandardized.map((row) => ({ x: Number(row[fx]), y: Number(row[fy]) })),
    test: fs.testStandardized.map((row) => ({ x: Number(row[fx]), y: Number(row[fy]) })),
  };
}

function buildScene({ viz, dataset, mode, featX, featY, regView, selectedIndex }) {
  if (!viz && dataset) {
    // Pre-training dataset scatter (rows are string-valued records).
    const cols = dataset.columns || [];
    const rows = dataset.rows || [];
    const isNum = (col) => {
      if (!rows.length) return false;
      let n = 0;
      for (const r of rows) {
        const v = r[col];
        if (v !== undefined && String(v).trim() !== "" && Number.isFinite(Number(v))) n += 1;
      }
      return n / rows.length >= 0.8;
    };
    const numeric = cols.filter(isNum);
    const fx = numeric[clamp(featX, 0, Math.max(0, numeric.length - 1))] || cols[0] || "";
    let fy = numeric[clamp(featY, 0, Math.max(0, numeric.length - 1))] || fx;
    if (dataset.task === "regression" && dataset.targetColumn) fy = dataset.targetColumn;
    if (fx === fy && numeric.length > 1 && dataset.task !== "regression") {
      fy = numeric.find((c) => c !== fx) || fy;
    }
    const classes = [];
    if (dataset.task === "classification" && dataset.targetColumn) {
      for (const r of rows) {
        const label = String(r[dataset.targetColumn]);
        if (!classes.includes(label)) classes.push(label);
      }
    }
    const points = rows
      .map((r) => ({ x: Number(r[fx]), y: Number(r[fy]), label: dataset.targetColumn ? String(r[dataset.targetColumn]) : "" }))
      .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
    return {
      kind: "dataset",
      xLabel: fx, yLabel: fy,
      boundsX: paddedBounds(points.map((p) => p.x)),
      boundsY: paddedBounds(points.map((p) => p.y)),
      points: points.map((p) => ({
        ...p,
        color: dataset.task === "classification" && classes.length
          ? colorFor(classes.indexOf(p.label))
          : dataset.task === "regression" ? "#2563eb" : "#64748b",
      })),
      classes,
      hitPoints: [],
    };
  }

  if (!viz) return { kind: "empty", xLabel: "", yLabel: "", boundsX: [0, 1], boundsY: [0, 1], hitPoints: [] };

  const pair = mode === "pair";
  const fsFeatures = (viz.featureSpace && viz.featureSpace.features) || viz.featureNames || [];
  const pairXLabel = pair ? `${fsFeatures[clamp(featX, 0, fsFeatures.length - 1)] || "feature"} (standardized)` : "";
  const pairYLabel = pair ? `${fsFeatures[clamp(featY, 0, fsFeatures.length - 1)] || "feature"} (standardized)` : "";
  const projLabelX = viz.projection ? viz.projection.xLabel : viz.xFeature || "";
  const projLabelY = viz.projection ? viz.projection.yLabel : viz.yFeature || "";

  if (viz.type === "classification") {
    let train = [];
    let test = [];
    if (pair) {
      const pp = featurePairPoints(viz, featX, featY);
      train = pp.train.map((p, i) => ({ x: p.x, y: p.y, colorIdx: (viz.trainPoints[i] || {}).classIndex || 0, alpha: 0.5, r: 2.6 }));
      test = viz.testPoints.map((tp, i) => ({
        x: pp.test[i] ? pp.test[i].x : tp.x, y: pp.test[i] ? pp.test[i].y : tp.y,
        index: i, colorIdx: tp.actualIdx, correct: tp.correct,
        tooltip: `#${i + 1} · actual ${tp.actual} → predicted ${tp.predicted}${tp.probabilities ? ` · ${fmt(Math.max(...tp.probabilities) * 100)}%` : ""}`,
      }));
    } else {
      train = viz.trainPoints.map((p) => ({ x: p.x, y: p.y, colorIdx: p.classIndex, alpha: 0.45, r: 2.6 }));
      test = viz.testPoints.map((tp, i) => ({
        x: tp.x, y: tp.y, index: i, colorIdx: tp.actualIdx, correct: tp.correct,
        tooltip: `#${i + 1} · actual ${tp.actual} → predicted ${tp.predicted}${tp.probabilities ? ` · ${fmt(Math.max(...tp.probabilities) * 100)}%` : ""}`,
      }));
    }
    return {
      kind: "classification", pair,
      xLabel: pair ? pairXLabel : projLabelX, yLabel: pair ? pairYLabel : projLabelY,
      boundsX: paddedBounds(train.concat(test).map((p) => p.x)),
      boundsY: paddedBounds(train.concat(test).map((p) => p.y)),
      grid: pair ? null : viz.grid,
      train, test,
      support: pair ? [] : ((viz.details || {}).supportVectors || []),
      knnLines: (!pair && viz.algorithm === "knn" && selectedIndex >= 0 && viz.details && viz.details.neighbors && viz.details.neighbors[selectedIndex] && viz.testPoints[selectedIndex])
        ? viz.details.neighbors[selectedIndex].indices.map((ti) => viz.trainPoints[ti]).filter(Boolean).map((p) => ({ x: p.x, y: p.y }))
        : [],
      selectedXY: test[selectedIndex] ? { x: test[selectedIndex].x, y: test[selectedIndex].y } : null,
      hitPoints: test,
    };
  }

  if (viz.type === "regression") {
    const details = viz.details || {};
    if (regView === "parity" || regView === "residual") {
      const target = viz.targetColumn || "target";
      const isParity = regView === "parity";
      const test = viz.testPoints.map((tp, i) => ({
        x: isParity ? tp.actual : tp.predicted,
        y: isParity ? tp.predicted : tp.residual,
        index: i,
        tooltip: `#${i + 1} · actual ${fmt(tp.actual)} · predicted ${fmt(tp.predicted)} · residual ${fmt(tp.residual)}`,
      }));
      let boundsX; let boundsY;
      if (isParity) {
        const eps = viz.algorithm === "svm-reg" ? Math.abs(Number(details.epsilon) || 0) : 0;
        const vals = viz.testPoints.flatMap((p) => [p.actual, p.predicted]);
        boundsX = paddedBounds(vals.concat([Math.min(...vals) - eps, Math.max(...vals) + eps]));
        boundsY = boundsX;
      } else {
        boundsX = paddedBounds(viz.testPoints.map((p) => p.predicted));
        const eps = viz.algorithm === "svm-reg" ? Math.abs(Number(details.epsilon) || 0) : 0;
        boundsY = paddedBounds(viz.testPoints.map((p) => p.residual).concat([-eps, eps]));
      }
      return {
        kind: isParity ? "parity" : "residual", pair: false,
        xLabel: isParity ? `Actual ${target}` : `Predicted ${target}`,
        yLabel: isParity ? `Predicted ${target}` : `Residual (actual − predicted)`,
        boundsX, boundsY, test, train: [],
        epsilon: Number(details.epsilon) || 0,
        whiskers: (viz.algorithm === "random-forest-reg" && details.treePredictionsByTest)
          ? viz.testPoints.map((tp, i) => {
              const preds = (details.treePredictionsByTest[i] || []).map(Number);
              return preds.length ? { x: tp.actual, lo: Math.min(...preds), hi: Math.max(...preds), index: i } : null;
            }).filter(Boolean)
          : [],
        hitPoints: test,
      };
    }
    // Feature-space view
    let train = []; let test = [];
    if (pair) {
      const pp = featurePairPoints(viz, featX, featY);
      train = pp.train.map((p, i) => ({ x: p.x, y: p.y, alpha: 0.4, r: 2.6, actual: viz.trainPoints[i] ? viz.trainPoints[i].actual : null }));
      test = viz.testPoints.map((tp, i) => ({
        x: pp.test[i] ? pp.test[i].x : tp.x, y: pp.test[i] ? pp.test[i].y : tp.y, index: i,
        tooltip: `#${i + 1} · actual ${fmt(tp.actual)} · predicted ${fmt(tp.predicted)} · residual ${fmt(tp.residual)}`,
      }));
    } else {
      train = viz.trainPoints.map((p) => ({ x: p.x, y: p.y, alpha: 0.4, r: 2.6, actual: p.actual }));
      test = viz.testPoints.map((tp, i) => ({
        x: tp.x, y: tp.y, index: i,
        tooltip: `#${i + 1} · actual ${fmt(tp.actual)} · predicted ${fmt(tp.predicted)} · residual ${fmt(tp.residual)}`,
      }));
    }
    return {
      kind: "regression-feature", pair,
      xLabel: pair ? pairXLabel : projLabelX, yLabel: pair ? pairYLabel : projLabelY,
      boundsX: paddedBounds(train.concat(test).map((p) => p.x)),
      boundsY: paddedBounds(train.concat(test).map((p) => p.y)),
      grid: pair ? null : viz.grid, train, test,
      support: pair ? [] : (details.supportVectors || []),
      knnLines: [],
      hitPoints: test,
    };
  }

  // Clustering
  {
    let train = []; let test = [];
    const dbscan = viz.algorithm === "dbscan";
    if (pair) {
      const pp = featurePairPoints(viz, featX, featY);
      const byOriginal = new Map();
      viz.trainPoints.forEach((p, i) => { if (pp.train[i]) byOriginal.set(Number(p.index), pp.train[i]); });
      train = pp.train.map((p, i) => ({ x: p.x, y: p.y, cluster: viz.trainPoints[i] ? viz.trainPoints[i].cluster : 0, role: viz.trainPoints[i] ? viz.trainPoints[i].role : "train" }));
      test = viz.testPoints.map((tp, i) => {
        const core = tp.nearestCoreTrainIndex !== undefined ? byOriginal.get(Number(tp.nearestCoreTrainIndex)) : null;
        return {
          x: pp.test[i] ? pp.test[i].x : tp.x, y: pp.test[i] ? pp.test[i].y : tp.y, index: i, cluster: tp.cluster,
          coreXY: core ? { x: core.x, y: core.y } : null,
          tooltip: `#${i + 1} · ${Number(tp.cluster) === -1 ? "noise (−1)" : `cluster ${tp.cluster}`}`,
        };
      });
    } else {
      train = viz.trainPoints.map((p) => ({ x: p.x, y: p.y, cluster: p.cluster, role: p.role }));
      test = viz.testPoints.map((tp, i) => ({
        x: tp.x, y: tp.y, index: i, cluster: tp.cluster,
        coreXY: (tp.nearestCoreX !== undefined && tp.nearestCoreX !== null) ? { x: tp.nearestCoreX, y: tp.nearestCoreY } : null,
        tooltip: `#${i + 1} · ${Number(tp.cluster) === -1 ? "noise (−1)" : `cluster ${tp.cluster}`}`,
      }));
    }
    const centroids = pair ? [] : (viz.centroids || []);
    let nearestCentroidLine = null;
    const selTp = viz.testPoints[selectedIndex];
    const selTest = test[selectedIndex];
    if (!pair && selTp && selTest) {
      if (selTp.distances && centroids.length) {
        const j = selTp.distances.indexOf(Math.min(...selTp.distances.map(Number)));
        if (centroids[j]) nearestCentroidLine = { x: centroids[j].x, y: centroids[j].y };
      } else if (dbscan && selTest.coreXY) {
        nearestCentroidLine = selTest.coreXY;
      }
    }
    return {
      kind: "clustering", pair, dbscan,
      xLabel: pair ? pairXLabel : projLabelX, yLabel: pair ? pairYLabel : projLabelY,
      boundsX: paddedBounds(train.concat(test).map((p) => p.x)),
      boundsY: paddedBounds(train.concat(test).map((p) => p.y)),
      train, test, centroids,
      covariances: pair ? null : ((viz.details || {}).covariancesProjected || null),
      nearestLine: nearestCentroidLine,
      selectedXY: selTest ? { x: selTest.x, y: selTest.y } : null,
      hitPoints: test,
    };
  }
}

function heatColor(t) {
  // t in [0,1]: pale -> blue ramp for regression surfaces
  const stops = [[224, 231, 255], [147, 197, 253], [37, 99, 235]];
  const x = clamp(t, 0, 1) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(x));
  const f = x - i;
  const c = stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * f));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export default function VizCanvas({
  viz, dataset, mode, featX, featY, regView, selectedIndex, onSelect,
  showTrain, showGrid, zoomSignal, seriesKey, height = 420,
}) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const hitScreenRef = useRef([]);
  const dragRef = useRef(null);
  const domainRef = useRef(null);
  const [size, setSize] = useState({ w: 0, h: height });
  const [domain, setDomain] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const [dragging, setDragging] = useState(false);

  const scene = useMemo(
    () => buildScene({ viz, dataset, mode, featX, featY, regView, selectedIndex }),
    [viz, dataset, mode, featX, featY, regView, selectedIndex]
  );
  const sceneBounds = useMemo(
    () => ({ x0: scene.boundsX[0], x1: scene.boundsX[1], y0: scene.boundsY[0], y1: scene.boundsY[1] }),
    [scene]
  );

  // Reset the viewport whenever the underlying series changes.
  useEffect(() => {
    domainRef.current = null;
    setDomain(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seriesKey]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize({ w: Math.max(0, Math.round(r.width)), h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [height]);

  useEffect(() => {
    if (!zoomSignal || !zoomSignal.action) return;
    const cur = domainRef.current || sceneBounds;
    if (zoomSignal.action === "reset") {
      domainRef.current = null;
      setDomain(null);
      return;
    }
    const factor = zoomSignal.action === "in" ? 0.78 : 1.28;
    const cx = (cur.x0 + cur.x1) / 2;
    const cy = (cur.y0 + cur.y1) / 2;
    const hw = ((cur.x1 - cur.x0) * factor) / 2;
    const hh = ((cur.y1 - cur.y0) * factor) / 2;
    const next = { x0: cx - hw, x1: cx + hw, y0: cy - hh, y1: cy + hh };
    domainRef.current = next;
    setDomain(next);
  }, [zoomSignal, sceneBounds]);

  const effectiveDomain = domain || sceneBounds;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || size.w < 80) return undefined;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.w * dpr;
    canvas.height = size.h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = size.w; const H = size.h;
    const plotW = W - MARGIN.left - MARGIN.right;
    const plotH = H - MARGIN.top - MARGIN.bottom;
    const d = effectiveDomain;
    const sx = (v) => MARGIN.left + ((v - d.x0) / (d.x1 - d.x0)) * plotW;
    const sy = (v) => MARGIN.top + plotH - ((v - d.y0) / (d.y1 - d.y0)) * plotH;

    ctx.fillStyle = "#fbfcff";
    ctx.fillRect(0, 0, W, H);

    // Gridlines + tick labels
    ctx.strokeStyle = "#e6ebf2";
    ctx.fillStyle = "#738098";
    ctx.font = "10px system-ui, sans-serif";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i += 1) {
      const xv = d.x0 + ((d.x1 - d.x0) * i) / 4;
      const yv = d.y0 + ((d.y1 - d.y0) * i) / 4;
      ctx.beginPath(); ctx.moveTo(sx(xv), MARGIN.top); ctx.lineTo(sx(xv), MARGIN.top + plotH); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(MARGIN.left, sy(yv)); ctx.lineTo(MARGIN.left + plotW, sy(yv)); ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillText(fmt(xv), sx(xv), MARGIN.top + plotH + 16);
      ctx.textAlign = "right";
      ctx.fillText(fmt(yv), MARGIN.left - 8, sy(yv) + 3);
    }

    const dot = (px, py, color, r, alpha = 0.85) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(sx(px), sy(py), r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    };
    const ring = (px, py, r, color, lw = 1.5) => {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.arc(sx(px), sy(py), r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    };
    const cross = (px, py, s, color, lw = 2) => {
      const x = sx(px); const y = sy(py);
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.restore();
    };
    const line = (x1, y1, x2, y2, color, lw = 1.4, dash) => {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(sx(x1), sy(y1)); ctx.lineTo(sx(x2), sy(y2)); ctx.stroke(); ctx.restore();
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(MARGIN.left, MARGIN.top, plotW, plotH);
    ctx.clip();

    hitScreenRef.current = [];
    const registerHit = (p) => {
      hitScreenRef.current.push({ sx: sx(p.x), sy: sy(p.y), index: p.index, tooltip: p.tooltip });
    };

    if (scene.kind === "empty") {
      ctx.fillStyle = "#97a1b1";
      ctx.font = "12px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("No data to plot", MARGIN.left + plotW / 2, MARGIN.top + plotH / 2);
    } else if (scene.kind === "dataset") {
      for (const p of scene.points) dot(p.x, p.y, p.color, 3.4, 0.7);
    } else if (scene.kind === "classification") {
      const grid = scene.grid;
      if (showGrid && grid && grid.winners) {
        const cellW = (grid.xMax - grid.xMin) / grid.nx;
        const cellH = (grid.yMax - grid.yMin) / grid.ny;
        for (let row = 0; row < grid.ny; row += 1) {
          for (let col = 0; col < grid.nx; col += 1) {
            const winner = grid.winners[row * grid.nx + col];
            if (winner === undefined || winner < 0) continue;
            let alpha = 0.2;
            const conf = grid.confidence && grid.confidence[row * grid.nx + col];
            const score = grid.scoresBinary && grid.scoresBinary[row * grid.nx + col];
            if (conf !== null && conf !== undefined) alpha = 0.1 + 0.5 * Number(conf);
            else if (score !== null && score !== undefined) alpha = 0.14 + 0.45 * Math.min(1, Math.abs(Number(score)) / 2);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = colorFor(winner);
            const cx0 = grid.xMin + col * cellW;
            const cy0 = grid.yMin + row * cellH;
            ctx.fillRect(sx(cx0), sy(cy0 + cellH), sx(cx0 + cellW) - sx(cx0) + 1, sy(cy0) - sy(cy0 + cellH) + 1);
            ctx.restore();
          }
        }
      }
      if (scene.knnLines.length && scene.selectedXY) {
        for (const np of scene.knnLines) {
          line(scene.selectedXY.x, scene.selectedXY.y, np.x, np.y, "#ea580c", 1.4, [4, 3]);
          ring(np.x, np.y, 6, "#ea580c", 1.8);
        }
      }
      if (showTrain) {
        for (const p of scene.train) dot(p.x, p.y, colorFor(p.colorIdx), p.r || 2.6, p.alpha ?? 0.5);
      }
      for (const sv of scene.support || []) {
        dot(sv.x, sv.y, colorFor(sv.classIndex), 5, 0.35);
        ring(sv.x, sv.y, 6.5, "#111827", 1.6);
      }
      for (const p of scene.test) {
        const selected = p.index === selectedIndex;
        dot(p.x, p.y, colorFor(p.colorIdx), 4.2, 0.95);
        ring(p.x, p.y, selected ? 10 : 7, selected ? "#dc2626" : "#111827", selected ? 2.2 : 1.4);
        if (!p.correct) cross(p.x, p.y, 5, "#dc2626", 2);
        registerHit(p);
      }
    } else if (scene.kind === "regression-feature") {
      const grid = scene.grid;
      if (showGrid && grid && grid.predictions) {
        const preds = grid.predictions.map(Number);
        const lo = Math.min(...preds); const hi = Math.max(...preds);
        const cellW = (grid.xMax - grid.xMin) / grid.nx;
        const cellH = (grid.yMax - grid.yMin) / grid.ny;
        for (let row = 0; row < grid.ny; row += 1) {
          for (let col = 0; col < grid.nx; col += 1) {
            const v = preds[row * grid.nx + col];
            if (!Number.isFinite(v)) continue;
            const t = hi === lo ? 0.5 : (v - lo) / (hi - lo);
            ctx.fillStyle = heatColor(t);
            ctx.globalAlpha = 0.55;
            const cx0 = grid.xMin + col * cellW;
            const cy0 = grid.yMin + row * cellH;
            ctx.fillRect(sx(cx0), sy(cy0 + cellH), sx(cx0 + cellW) - sx(cx0) + 1, sy(cy0) - sy(cy0 + cellH) + 1);
            ctx.globalAlpha = 1;
          }
        }
      }
      if (showTrain) {
        for (const p of scene.train) dot(p.x, p.y, "#94a3b8", p.r || 2.6, p.alpha ?? 0.5);
      }
      for (const sv of scene.support || []) {
        dot(sv.x, sv.y, "#9333ea", 4.5, 0.5);
        ring(sv.x, sv.y, 6, "#9333ea", 1.4);
      }
      // KNN-regression neighbour lines (selected sample)
      const knn = viz && viz.algorithm === "knn-reg" && viz.details && viz.details.neighbors && viz.details.neighbors[selectedIndex];
      const sel = scene.test[selectedIndex];
      if (knn && sel && !scene.pair) {
        for (const ti of knn.indices || []) {
          const tp = (viz.trainPoints || [])[ti];
          if (!tp) continue;
          line(sel.x, sel.y, tp.x, tp.y, "#ea580c", 1.4, [4, 3]);
          ring(tp.x, tp.y, 6, "#ea580c", 1.8);
        }
      }
      for (const p of scene.test) {
        const selected = p.index === selectedIndex;
        dot(p.x, p.y, "#2563eb", selected ? 5 : 4.2, 0.9);
        if (selected) ring(p.x, p.y, 9, "#dc2626", 2);
        registerHit(p);
      }
    } else if (scene.kind === "parity") {
      const eps = scene.epsilon || 0;
      const lo = Math.min(d.x0, d.y0); const hi = Math.max(d.x1, d.y1);
      if (viz.algorithm === "svm-reg" && eps > 0) {
        ctx.save();
        ctx.globalAlpha = 0.14;
        ctx.fillStyle = "#9333ea";
        ctx.beginPath();
        ctx.moveTo(sx(lo), sy(lo + eps));
        ctx.lineTo(sx(hi - eps), sy(hi));
        ctx.lineTo(sx(hi), sy(hi - eps));
        ctx.lineTo(sx(lo + eps), sy(lo));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      line(lo, lo, hi, hi, "#94a3b8", 1.2, [5, 4]);
      for (const w of scene.whiskers || []) {
        const selected = w.index === selectedIndex;
        line(w.x, w.lo, w.x, w.hi, selected ? "#2563eb" : "#93c5fd", selected ? 2.4 : 1.6);
      }
      for (const p of scene.test) {
        const tp = viz.testPoints[p.index];
        const selected = p.index === selectedIndex;
        line(tp.actual, tp.actual, tp.actual, tp.predicted, selected ? "#dc2626" : "#94a3b8", selected ? 1.8 : 1, [3, 3]);
        dot(p.x, p.y, "#2563eb", selected ? 5 : 4.2, 0.9);
        if (selected) ring(p.x, p.y, 9, "#dc2626", 2);
        registerHit(p);
      }
    } else if (scene.kind === "residual") {
      const eps = scene.epsilon || 0;
      const yZero = sy(0);
      if (Number.isFinite(yZero)) {
        ctx.save();
        ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(MARGIN.left, yZero); ctx.lineTo(MARGIN.left + plotW, yZero); ctx.stroke();
        ctx.restore();
      }
      if (viz.algorithm === "svm-reg" && eps > 0) {
        ctx.save();
        ctx.globalAlpha = 0.12;
        ctx.fillStyle = "#9333ea";
        ctx.fillRect(sx(d.x0), sy(eps), sx(d.x1) - sx(d.x0), sy(-eps) - sy(eps));
        ctx.restore();
      }
      for (const p of scene.test) {
        const selected = p.index === selectedIndex;
        dot(p.x, p.y, selected ? "#2563eb" : "#7dd3fc", selected ? 5 : 4, selected ? 0.95 : 0.8);
        if (selected) ring(p.x, p.y, 9, "#dc2626", 2);
        registerHit(p);
      }
    } else if (scene.kind === "clustering") {
      // GMM component ellipses (2-sigma, from projected covariances)
      if (scene.covariances && scene.centroids) {
        scene.centroids.forEach((c, ci) => {
          const cov = scene.covariances[ci];
          if (!cov) return;
          const a = Number(cov[0][0]) || 0; const b = Number(cov[0][1]) || 0; const cc = Number(cov[1][1]) || 0;
          const theta = 0.5 * Math.atan2(2 * b, a - cc);
          const spread = Math.sqrt(Math.max(0, ((a - cc) / 2) ** 2 + b * b));
          const mid = (a + cc) / 2;
          const l1 = Math.max(0, mid + spread); const l2 = Math.max(0, mid - spread);
          const r1 = 2 * Math.sqrt(l1); const r2 = 2 * Math.sqrt(l2);
          ctx.save();
          ctx.strokeStyle = colorFor(c.cluster);
          ctx.globalAlpha = 0.75;
          ctx.lineWidth = 1.6;
          ctx.setLineDash([5, 3]);
          ctx.beginPath();
          for (let k = 0; k <= 40; k += 1) {
            const t = (k / 40) * Math.PI * 2;
            const ex = r1 * Math.cos(t); const ey = r2 * Math.sin(t);
            const dx = ex * Math.cos(theta) - ey * Math.sin(theta);
            const dy = ex * Math.sin(theta) + ey * Math.cos(theta);
            const X = sx(c.x + dx); const Y = sy(c.y + dy);
            if (k === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
          }
          ctx.closePath();
          ctx.stroke();
          ctx.restore();
        });
      }
      if (showTrain) {
        for (const p of scene.train) {
          if (scene.dbscan && p.role === "noise") {
            cross(p.x, p.y, 3.5, "#475569", 1.6);
          } else if (scene.dbscan && p.role === "core") {
            dot(p.x, p.y, colorFor(p.cluster), 4.4, 0.85);
          } else {
            dot(p.x, p.y, colorFor(Math.max(0, Number(p.cluster))), 3.2, scene.dbscan && p.role === "border" ? 0.4 : 0.55);
          }
        }
      }
      if (scene.nearestLine && scene.selectedXY) {
        line(scene.selectedXY.x, scene.selectedXY.y, scene.nearestLine.x, scene.nearestLine.y, "#111827", 1.6, [4, 3]);
      }
      for (const c of scene.centroids || []) {
        cross(c.x, c.y, 8, "#111827", 2.5);
      }
      for (const p of scene.test) {
        const selected = p.index === selectedIndex;
        const isNoise = Number(p.cluster) === -1;
        dot(p.x, p.y, isNoise ? "#475569" : colorFor(Math.max(0, Number(p.cluster))), 5, 0.95);
        ring(p.x, p.y, selected ? 10 : 8, selected ? "#dc2626" : "#111827", selected ? 2.2 : 1.5);
        registerHit(p);
      }
    }
    ctx.restore();

    // Border + axis titles
    ctx.strokeStyle = "#cbd5e1";
    ctx.strokeRect(MARGIN.left, MARGIN.top, plotW, plotH);
    ctx.fillStyle = "#4d5a70";
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(scene.xLabel || "", MARGIN.left + plotW / 2, H - 8);
    ctx.save();
    ctx.translate(14, MARGIN.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(scene.yLabel || "", 0, 0);
    ctx.restore();
  }, [size, scene, effectiveDomain, selectedIndex, showTrain, showGrid, viz]);

  // Wheel zoom (non-passive so the page does not scroll while zooming the plot)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const handler = (e) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const plotW = rect.width - MARGIN.left - MARGIN.right;
      const plotH = rect.height - MARGIN.top - MARGIN.bottom;
      const cur = domainRef.current || sceneBounds;
      const fx = clamp((mx - MARGIN.left) / plotW, 0, 1);
      const fy = clamp((my - MARGIN.top) / plotH, 0, 1);
      const wx = cur.x0 + fx * (cur.x1 - cur.x0);
      const wy = cur.y1 - fy * (cur.y1 - cur.y0);
      const factor = e.deltaY < 0 ? 0.85 : 1.18;
      const spanX = (cur.x1 - cur.x0) * factor;
      const spanY = (cur.y1 - cur.y0) * factor;
      if (spanX < (sceneBounds.x1 - sceneBounds.x0) * 0.02) return;
      const next = {
        x0: wx - fx * spanX, x1: wx + (1 - fx) * spanX,
        y0: wy - (1 - fy) * spanY, y1: wy + fy * spanY,
      };
      domainRef.current = next;
      setDomain(next);
    };
    canvas.addEventListener("wheel", handler, { passive: false });
    return () => canvas.removeEventListener("wheel", handler);
  }, [sceneBounds]);

  const canvasPoint = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const nearestHit = (px, py) => {
    let best = null; let bestDist = 18;
    for (const h of hitScreenRef.current) {
      const dist = Math.hypot(h.sx - px, h.sy - py);
      if (dist < bestDist) { bestDist = dist; best = h; }
    }
    return best;
  };

  const onMouseDown = (e) => {
    const p = canvasPoint(e);
    const cur = domainRef.current || sceneBounds;
    dragRef.current = { startX: p.x, startY: p.y, domain: { ...cur }, moved: false };
    setDragging(true);
  };
  const onMouseMove = (e) => {
    const p = canvasPoint(e);
    const drag = dragRef.current;
    if (drag) {
      const plotW = size.w - MARGIN.left - MARGIN.right;
      const plotH = size.h - MARGIN.top - MARGIN.bottom;
      const dxPx = p.x - drag.startX;
      const dyPx = p.y - drag.startY;
      if (Math.abs(dxPx) + Math.abs(dyPx) > 4) drag.moved = true;
      if (drag.moved) {
        const spanX = drag.domain.x1 - drag.domain.x0;
        const spanY = drag.domain.y1 - drag.domain.y0;
        const next = {
          x0: drag.domain.x0 - (dxPx / plotW) * spanX,
          x1: drag.domain.x1 - (dxPx / plotW) * spanX,
          y0: drag.domain.y0 + (dyPx / plotH) * spanY,
          y1: drag.domain.y1 + (dyPx / plotH) * spanY,
        };
        domainRef.current = next;
        setDomain(next);
        setTooltip(null);
        return;
      }
    }
    const hit = nearestHit(p.x, p.y);
    setTooltip(hit ? { x: p.x + 12, y: p.y + 12, text: hit.tooltip, index: hit.index } : null);
  };
  const onMouseUp = (e) => {
    const drag = dragRef.current;
    setDragging(false);
    if (drag && !drag.moved) {
      const p = canvasPoint(e);
      const hit = nearestHit(p.x, p.y);
      if (hit && onSelect) onSelect(hit.index);
    }
    dragRef.current = null;
  };
  const onMouseLeave = () => {
    setTooltip(null);
    setDragging(false);
    dragRef.current = null;
  };

  return (
    <div className="ps-canvas-wrap" ref={wrapRef} style={{ height }}>
      <canvas
        ref={canvasRef}
        className="ps-canvas"
        style={{ width: size.w || "100%", height, cursor: dragging ? "grabbing" : "crosshair" }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        role="img"
        aria-label={scene.xLabel ? `${scene.xLabel} versus ${scene.yLabel}` : "Prediction visualization"}
      />
      {tooltip && (
        <div className="ps-tooltip" style={{ left: tooltip.x, top: tooltip.y }}>{tooltip.text}</div>
      )}
    </div>
  );
}
