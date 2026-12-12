import { useEffect, useMemo, useState } from "react";
import { colorFor, fmt, pct } from "../lib.js";
import {
  BarRows, SignedBars, Chips, Sparkline, StageBars, TreeSvg, DendrogramSvg, LayerDiagram, SectionTitle, PlaybackButton,
} from "./bits.jsx";

function NeighborTable({ neighbor, isRegression }) {
  if (!neighbor || !neighbor.indices || !neighbor.indices.length) return null;
  return (
    <div>
      <SectionTitle>Nearest training neighbours (standardized distance)</SectionTitle>
      <div className="ps-table-wrap">
        <table className="ps-detail-table">
          <thead>
            <tr><th>#</th><th>Distance</th><th>{isRegression ? "Target value" : "Neighbour class"}</th></tr>
          </thead>
          <tbody>
            {neighbor.indices.map((trainIndex, i) => {
              const label = neighbor.labels && neighbor.labels[i] !== undefined ? neighbor.labels[i] : "—";
              return (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{fmt(Number(neighbor.distances[i]))}</td>
                  <td>{isRegression ? fmt(Number(label)) : String(label)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TreePathPlayer({ tree, path, leafValue }) {
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(null); // null = full path
  const pathArr = useMemo(() => path || [], [path]);
  useEffect(() => { setShown(null); setPlaying(false); }, [pathArr.length, leafValue]);
  useEffect(() => {
    if (!playing) return undefined;
    if (shown !== null && shown >= pathArr.length) { setPlaying(false); return undefined; }
    const t = setTimeout(() => setShown((s) => (s === null ? 1 : Math.min(pathArr.length, s + 1))), 550);
    return () => clearTimeout(t);
  }, [playing, shown, pathArr.length]);
  const highlight = useMemo(() => new Set(pathArr), [pathArr]);
  return (
    <div>
      <p className="ps-detail-line">
        Decision path follows <b>{pathArr.length} nodes</b> down to leaf <b>{leafValue !== undefined ? leafValue : "—"}</b>.{" "}
        <PlaybackButton
          playing={playing}
          label="Animate path"
          onToggle={() => {
            if (playing) { setPlaying(false); return; }
            setShown(0);
            setPlaying(true);
          }}
        />{" "}
        <span className="ps-hint-inline">each box is the fitted split condition (standardized features)</span>
      </p>
      <TreeSvg tree={tree} highlightSet={highlight} animatedCount={shown === null ? undefined : shown} />
    </div>
  );
}

function StageScrubber({ nStages, stage, setStage }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return undefined;
    if (stage >= nStages - 1) { setPlaying(false); return undefined; }
    const t = setTimeout(() => setStage(Math.min(nStages - 1, stage + 1)), 300);
    return () => clearTimeout(t);
  }, [playing, stage, nStages, setStage]);
  return (
    <p className="ps-detail-line">
      <PlaybackButton
        playing={playing}
        label="Play stages"
        onToggle={() => { if (!playing) setStage(0); setPlaying(!playing); }}
      />{" "}
      Stage <b>{stage + 1}</b> of {nStages}{" "}
      <input
        type="range" className="ps-range" min="0" max={nStages - 1} value={stage}
        onChange={(e) => { setPlaying(false); setStage(Number(e.target.value)); }}
        aria-label="Boosting stage"
      />
    </p>
  );
}

function ClassificationEvidence({ viz, sel, tp }) {
  const algorithm = viz.algorithm;
  const details = viz.details || {};
  const classes = viz.classes || [];

  if (algorithm === "logistic-regression" || algorithm === "softmax-regression") {
    const coefData = details.coefficients;
    if (!coefData || !coefData.rows || !coefData.rows.length) return null;
    const row = coefData.rows.find((e) => String(e.label) === String(tp.predicted)) || coefData.rows[0];
    return (
      <div>
        <SignedBars
          title={`Weights for predicted class "${row.label}" (standardized features)`}
          items={coefData.features.map((feature, i) => ({ label: feature, value: Number(row.weights[i]) || 0 }))}
        />
        <p className="ps-detail-line">
          Intercept for this class: <b>{fmt(Number(row.intercept))}</b>. Prediction = intercept + Σ weight × standardized feature,
          passed through the {algorithm === "softmax-regression" ? "softmax" : "sigmoid"} function to give the probabilities above.
        </p>
      </div>
    );
  }

  if (algorithm === "knn") {
    const neighbor = details.neighbors && details.neighbors[sel];
    if (!neighbor) return null;
    const tally = {};
    for (const label of neighbor.labels || []) tally[label] = (tally[label] || 0) + 1;
    const tallyText = Object.entries(tally).map(([label, count]) => `${label} ×${count}`).join(" · ");
    return (
      <div>
        <NeighborTable neighbor={neighbor} isRegression={false} />
        <p className="ps-detail-line">
          Majority vote among the {details.nNeighbors || (neighbor.labels || []).length} nearest training neighbours: <b>{tallyText}</b> → predicted <b>{String(tp.predicted)}</b>.
          The neighbour lines and rings are drawn on the plot.
        </p>
      </div>
    );
  }

  if (algorithm === "decision-tree") {
    const path = (details.paths && details.paths[sel]) || [];
    return (
      <TreePathPlayer
        tree={details.tree}
        path={path}
        leafValue={details.leaves && details.leaves[sel] !== undefined ? details.leaves[sel] : "—"}
      />
    );
  }

  if (algorithm === "random-forest") {
    const votes = details.votesByTest && details.votesByTest[sel];
    const treePreds = details.treePredictionsByTest && details.treePredictionsByTest[sel];
    const nTrees = details.nTrees || (treePreds ? treePreds.length : 0);
    const [treeIdx, setTreeIdx] = useState(0);
    useEffect(() => { setTreeIdx(0); }, [sel, nTrees]);
    if (!votes && !treePreds) return null;
    const accs = (details.treeAccuracies || []).map(Number);
    const meanAcc = accs.length ? accs.reduce((a, b) => a + b, 0) / accs.length : null;
    const inspected = treePreds && treePreds[treeIdx] !== undefined ? classes[treePreds[treeIdx]] : null;
    return (
      <div>
        {votes ? (
          <BarRows
            title={`Individual tree votes (${nTrees} trees) — majority wins`}
            items={classes.map((label, i) => ({ label, value: Number(votes[i]) || 0, max: nTrees || Math.max(...votes), display: `${votes[i]} trees`, color: colorFor(i) }))}
          />
        ) : null}
        {treePreds ? (
          <div>
            <p className="ps-detail-line">
              Inspect tree <b>#{treeIdx + 1}</b> of {nTrees}: it predicts{" "}
              <b style={{ color: colorFor(treePreds[treeIdx]) }}>{inspected !== null && inspected !== undefined ? String(inspected) : "—"}</b>{" "}
              {inspected !== null && String(inspected) === String(tp.actual) ? "(matches the actual label)" : "(differs from the actual label)"}{" "}
              <input type="range" className="ps-range" min="0" max={Math.max(0, nTrees - 1)} value={treeIdx}
                onChange={(e) => setTreeIdx(Number(e.target.value))} aria-label="Tree index" />
            </p>
            <div className="ps-tree-strip" aria-label="Per-tree predictions for selected sample">
              {treePreds.slice(0, 60).map((ci, i) => (
                <span
                  key={i}
                  className={`ps-tree-chip${i === treeIdx ? " active" : ""}`}
                  title={`Tree ${i + 1}: ${classes[ci]}`}
                  style={{ background: colorFor(ci) }}
                >{i + 1}</span>
              ))}
              {treePreds.length > 60 ? <span className="ps-hint-inline">… {treePreds.length - 60} more trees</span> : null}
            </div>
          </div>
        ) : null}
        {meanAcc !== null ? (
          <p className="ps-hint">Per-tree test accuracy: mean <b>{pct(meanAcc)}</b>, weakest {pct(Math.min(...accs))}, strongest {pct(Math.max(...accs))}. The forest prediction is the majority vote above.</p>
        ) : null}
      </div>
    );
  }

  if (algorithm === "gradient-boosting") {
    const stagedAcc = details.stagedAccuracy || [];
    const stagedPreds = details.stagedPredictionsByTest && details.stagedPredictionsByTest[sel];
    const nStages = details.nStages || stagedAcc.length;
    const [stage, setStage] = useState(Math.max(0, nStages - 1));
    useEffect(() => { setStage(Math.max(0, nStages - 1)); }, [sel, nStages]);
    if (!stagedAcc.length) return null;
    const stagePred = stagedPreds && stagedPreds[stage] !== undefined ? classes[stagedPreds[stage]] : null;
    return (
      <div>
        <StageBars title="Test accuracy after each boosting stage (staged_predict)" values={stagedAcc} markerIndex={stage} />
        <StageScrubber nStages={nStages} stage={stage} setStage={setStage} />
        <p className="ps-detail-line">
          At stage <b>{stage + 1}</b> this sample is predicted as <b>{stagePred !== null && stagePred !== undefined ? String(stagePred) : "—"}</b>{" "}
          (test accuracy across all samples at this stage: <b>{pct(stagedAcc[stage])}</b>). Each new shallow tree corrects the
          ensemble&apos;s remaining errors; the final stage gives the probabilities shown above.
        </p>
      </div>
    );
  }

  if (algorithm === "naive-bayes") {
    const featLL = details.featureLogLikelihoodByTest && details.featureLogLikelihoodByTest[sel];
    const jll = details.jointLogLikelihoodByTest && details.jointLogLikelihoodByTest[sel];
    const features = details.features || viz.featureNames || [];
    if (!details.priors) return null;
    // Posterior implied by the joint log-likelihoods (softmax), for cross-checking predict_proba.
    let posterior = null;
    if (jll) {
      const m = Math.max(...jll);
      const ex = jll.map((v) => Math.exp(Number(v) - m));
      const s = ex.reduce((a, b) => a + b, 0) || 1;
      posterior = ex.map((v) => v / s);
    }
    return (
      <div>
        <BarRows
          title="Class priors P(class)"
          items={classes.map((label, i) => ({ label, value: Number(details.priors[i]) || 0, max: 1, display: pct(Number(details.priors[i]) || 0), color: colorFor(i) }))}
        />
        {posterior ? (
          <BarRows
            title="Posterior ∝ prior × ∏ feature likelihoods (from fitted Gaussians)"
            items={classes.map((label, i) => ({ label, value: posterior[i], max: 1, display: pct(posterior[i]), color: colorFor(i) }))}
          />
        ) : null}
        {featLL ? (
          <div>
            <SectionTitle>Per-feature Gaussian log-likelihoods for the selected sample (higher = better fit)</SectionTitle>
            <div className="ps-table-wrap">
              <table className="ps-detail-table">
                <thead>
                  <tr>
                    <th>Feature (standardized)</th>
                    {classes.map((label, ci) => <th key={ci}>{String(label)}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature, fi) => (
                    <tr key={fi}>
                      <td>{feature}</td>
                      {classes.map((label, ci) => {
                        const v = featLL[ci] && featLL[ci][fi] !== undefined ? Number(featLL[ci][fi]) : NaN;
                        const isPred = String(tp.predicted) === String(label);
                        return <td key={ci} className={isPred ? "ps-cell-best" : undefined}>{Number.isFinite(v) ? v.toFixed(2) : "—"}</td>;
                      })}
                    </tr>
                  ))}
                  {jll ? (
                    <tr className="ps-table-total">
                      <td>Joint log-likelihood (incl. log prior)</td>
                      {classes.map((label, ci) => <td key={ci}>{Number(jll[ci]).toFixed(2)}</td>)}
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            <p className="ps-hint">Naive Bayes sums the log-prior and the per-feature log-likelihoods for each class; the largest total wins. The predicted class column is highlighted.</p>
          </div>
        ) : null}
      </div>
    );
  }

  if (algorithm === "svm") {
    return (
      <div>
        {details.supportCounts ? (
          <Chips items={classes.map((label, i) => `${label}: ${details.supportCounts[i] || 0} support vectors`)} />
        ) : null}
        {Array.isArray(tp.scores) && tp.scores.length ? (
          tp.scores.length === 1 ? (
            <p className="ps-detail-line">
              Signed decision score <b>{Number(tp.scores[0]).toFixed(3)}</b> (decision_function): the sign selects the predicted
              side of the hyperplane and |score| is proportional to the signed distance to the margin — scores near 0 are the least confident.
            </p>
          ) : tp.scores.length === classes.length ? (
            <SignedBars title="Decision scores per class (decision_function)" items={classes.map((label, i) => ({ label, value: Number(tp.scores[i]) || 0 }))} />
          ) : (
            <p className="ps-detail-line">Pairwise decision scores: <b>{tp.scores.map((v) => Number(v).toFixed(2)).join(", ")}</b>.</p>
          )
        ) : null}
        <p className="ps-hint">Ringed points in the plot are the {details.nSupport || 0} support vectors — the training samples closest to the decision boundary that define the margins. Deeper shading means a larger margin distance.</p>
      </div>
    );
  }

  if (algorithm === "neural-network") {
    const acts = details.hiddenActivationsByTest && details.hiddenActivationsByTest[sel];
    return (
      <div>
        {details.layerSizes ? (
          <LayerDiagram layerSizes={details.layerSizes} activations={acts} />
        ) : null}
        <p className="ps-hint">
          Hidden activation <b>{details.activation || "relu"}</b> values for this sample. Their intensity drives the output layer,
          which produces the class probabilities above. Input units show the layer sizes only (first {details.layerSizes ? details.layerSizes[0] : "—"} standardized features feed the network).
        </p>
      </div>
    );
  }

  return null;
}

function RegressionEvidence({ viz, sel, tp }) {
  const algorithm = viz.algorithm;
  const details = viz.details || {};

  if (algorithm === "linear-regression") {
    const coefData = details.coefficients;
    if (!coefData) return null;
    return (
      <div>
        <SignedBars
          title="Regression coefficients (standardized features)"
          items={coefData.features.map((feature, i) => ({ label: feature, value: Number(coefData.weights[i]) || 0 }))}
        />
        <p className="ps-detail-line">
          Intercept: <b>{fmt(Number(coefData.intercept))}</b>. Prediction = intercept + Σ weight × standardized feature.
          Switch to the Feature-space view to see the fitted plane as a prediction surface over the projection.
        </p>
      </div>
    );
  }

  if (algorithm === "decision-tree-reg") {
    const path = (details.paths && details.paths[sel]) || [];
    return (
      <TreePathPlayer
        tree={details.tree}
        path={path}
        leafValue={details.leaves && details.leaves[sel] !== undefined ? details.leaves[sel] : "—"}
      />
    );
  }

  if (algorithm === "random-forest-reg") {
    const preds = (details.treePredictionsByTest && details.treePredictionsByTest[sel] || []).map(Number);
    if (!preds.length) return null;
    const mean = preds.reduce((a, b) => a + b, 0) / preds.length;
    const sd = Math.sqrt(preds.reduce((a, b) => a + (b - mean) ** 2, 0) / preds.length);
    // 10-bin histogram of the individual tree predictions
    const lo = Math.min(...preds); const hi = Math.max(...preds);
    const bins = Array.from({ length: 10 }, () => 0);
    for (const v of preds) {
      const idx = hi === lo ? 0 : Math.min(9, Math.floor(((v - lo) / (hi - lo)) * 10));
      bins[idx] += 1;
    }
    const maxBin = Math.max(...bins) || 1;
    return (
      <div>
        <Chips items={[
          `${details.nTrees || preds.length} trees`,
          `min ${fmt(lo)}`, `mean ${fmt(mean)}`, `max ${fmt(hi)}`, `sd ${fmt(sd)}`,
        ]} />
        <BarRows
          title="Distribution of individual tree predictions for the selected sample"
          items={bins.map((count, i) => ({
            label: `${fmt(lo + ((hi - lo) * i) / 10)}`,
            value: count, max: maxBin, display: `${count}`, color: "#2563eb",
          }))}
        />
        <p className="ps-detail-line">
          The forest prediction is the <b>average of all individual tree predictions</b> (vertical whiskers in Actual-vs-Predicted).
          Actual value: <b>{fmt(Number(tp.actual))}</b>.
        </p>
      </div>
    );
  }

  if (algorithm === "gradient-boosting-reg") {
    const stagedRmse = details.stagedRmse || [];
    const stagedPreds = details.stagedPredictionsByTest && details.stagedPredictionsByTest[sel];
    const nStages = details.nStages || stagedRmse.length;
    const [stage, setStage] = useState(Math.max(0, nStages - 1));
    useEffect(() => { setStage(Math.max(0, nStages - 1)); }, [sel, nStages]);
    if (!stagedRmse.length) return null;
    return (
      <div>
        <StageBars title="Test RMSE after each boosting stage (lower is better)" values={stagedRmse} invert markerIndex={stage} />
        <StageScrubber nStages={nStages} stage={stage} setStage={setStage} />
        <Sparkline
          title="Accumulated prediction for the selected sample, stage by stage"
          values={stagedPreds}
          markerIndex={stage}
        />
        <p className="ps-detail-line">
          At stage <b>{stage + 1}</b> this sample&apos;s accumulated prediction is <b>{stagedPreds && stagedPreds[stage] !== undefined ? fmt(Number(stagedPreds[stage])) : "—"}</b>{" "}
          (actual {fmt(Number(tp.actual))}; overall test RMSE at this stage {fmt(Number(stagedRmse[stage]))}).
          Each stage adds one shallow tree&apos;s correction to the running prediction.
        </p>
      </div>
    );
  }

  if (algorithm === "knn-reg") {
    const neighbor = details.neighbors && details.neighbors[sel];
    if (!neighbor) return null;
    const values = (neighbor.labels || []).map(Number);
    const mean = values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0;
    return (
      <div>
        <NeighborTable neighbor={neighbor} isRegression />
        <p className="ps-detail-line">
          Prediction = mean of the {values.length} neighbour targets = <b>{fmt(mean)}</b> (model predicted <b>{fmt(Number(tp.predicted))}</b>;
          weighting: {details.weights || "uniform"} neighbours as fitted). Orange lines in the Feature-space view link the selected sample to its neighbours.
        </p>
      </div>
    );
  }

  if (algorithm === "svm-reg") {
    const eps = Number(details.epsilon) || 0;
    const inside = Math.abs(Number(tp.residual)) <= eps;
    return (
      <div>
        <Chips items={[`ε = ${fmt(eps)}`, `${details.nSupport || 0} support vectors`]} />
        <p className="ps-detail-line">
          Support Vector Regression tolerates errors inside the ε-insensitive tube (shaded band around the perfect-prediction
          diagonal in Actual-vs-Predicted, and ±ε band in Residuals). The selected sample&apos;s residual is{" "}
          <b>{fmt(Number(tp.residual))}</b> — {inside ? "inside the tube." : "outside the tube."} Purple rings in the
          Feature-space view mark support vectors.
        </p>
      </div>
    );
  }

  if (algorithm === "neural-network-reg") {
    const acts = details.hiddenActivationsByTest && details.hiddenActivationsByTest[sel];
    return (
      <div>
        {details.layerSizes ? <LayerDiagram layerSizes={details.layerSizes} activations={acts} /> : null}
        <p className="ps-hint">
          Forward pass with <b>{details.activation || "relu"}</b> hidden activations; the single output unit is the predicted value{" "}
          <b>{fmt(Number(tp.predicted))}</b> (error {fmt(Number(tp.residual))}).
        </p>
      </div>
    );
  }

  return null;
}

function ClusteringEvidence({ viz, sel, tp, metrics }) {
  const algorithm = viz.algorithm;
  const details = viz.details || {};
  const oos = details.outOfSample || {};
  const centroids = viz.centroids || [];

  return (
    <div>
      {oos.method ? (
        <p className={`ps-honest-banner${oos.native ? "" : " warning"}`} role="note">
          <b>{oos.native ? "Out-of-sample assignment: " : "No native predict() — explicit heuristic: "}</b>
          {oos.method}
        </p>
      ) : null}

      {tp.probabilities ? (
        <BarRows
          title="Cluster membership probabilities (predict_proba)"
          items={tp.probabilities.map((value, i) => ({
            label: `Cluster ${i}`, value: Number(value) || 0, max: 1,
            display: pct(Number(value) || 0), color: colorFor(i),
          }))}
        />
      ) : null}

      {details.weights ? (
        <BarRows
          title="Mixture weights (prior per component)"
          items={details.weights.map((value, i) => ({
            label: `Cluster ${i}`, value: Number(value) || 0, max: 1,
            display: pct(Number(value) || 0), color: colorFor(i),
          }))}
        />
      ) : null}

      {tp.distances && centroids.length ? (
        <div>
          <BarRows
            title="Distance to each centroid (standardized space)"
            items={tp.distances.map((value, i) => ({
              label: `Cluster ${centroids[i] ? centroids[i].cluster : i}`,
              value: Number(value) || 0, display: fmt(Number(value)), color: colorFor(i),
            }))}
          />
          <p className="ps-detail-line">
            Nearest centroid is <b>Cluster {centroids[tp.distances.indexOf(Math.min(...tp.distances.map(Number)))] ? centroids[tp.distances.indexOf(Math.min(...tp.distances.map(Number)))].cluster : "—"}</b>
            {algorithm === "agglomerative" ? " (computed from fitted training members — see the heuristic note above)" : ""} — that is the assigned cluster.
            The dashed line on the plot links the sample to it.
          </p>
        </div>
      ) : null}

      {tp.nearestCoreDistance !== null && tp.nearestCoreDistance !== undefined ? (
        <p className="ps-detail-line">
          Nearest DBSCAN core sample is <b>{Number(tp.nearestCoreDistance).toFixed(3)}</b> away (standardized space);
          the test sample inherits that core point&apos;s cluster (dashed line on the plot). This is the explicit heuristic
          described above — DBSCAN itself has no <code>predict()</code> for unseen samples.
        </p>
      ) : null}

      {algorithm === "dbscan" ? (
        <div>
          <Chips items={[
            `Core: ${(details.roleCounts || {}).core || 0}`,
            `Border: ${(details.roleCounts || {}).border || 0}`,
            `Noise: ${(details.roleCounts || {}).noise || 0}`,
            `eps: ${fmt(Number(details.eps))}`,
            `min_samples: ${details.minSamples}`,
          ]} />
          <p className="ps-hint">
            Core points (large filled) have at least min_samples neighbours within eps; border points are reachable from a core
            point; ✕ marks noise training points. Ringed points are unseen test samples assigned via their nearest core sample.
            Note eps is measured in the full standardized feature space, so it is not drawn as a circle in this 2D projection.
          </p>
        </div>
      ) : null}

      {algorithm === "agglomerative" ? (
        <div>
          <p className="ps-detail-line">Hierarchical merges on the <b>training split only</b> (linkage: {String(details.linkage || "ward")}):</p>
          <DendrogramSvg merges={details.dendrogram} />
          <p className="ps-hint">
            Cutting this dendrogram at {details.nClusters || "—"} clusters gives the fitted training groups. Test samples are
            <b> not</b> placed in the hierarchy — they join the cluster whose training centroid is nearest (heuristic, see note above).
          </p>
        </div>
      ) : null}

      {algorithm === "gaussian-mixture" ? (
        <p className="ps-hint">
          Dashed ellipses are the fitted Gaussian components projected into 2D (2σ contours from the projected covariances).
          Membership probabilities above come from the native <code>predict_proba()</code>; the assigned cluster is their argmax.
          {metrics && metrics.bic !== undefined ? ` BIC ${Math.round(Number(metrics.bic)).toLocaleString()}.` : ""}
        </p>
      ) : null}

      {algorithm === "kmeans" ? (
        <p className="ps-detail-line">
          K-Means assigns each test sample to its <b>nearest centroid</b> (✕ in the plot, dashed link for the selected sample).
          Training inertia: <b>{metrics && metrics.inertia !== undefined ? fmt(Number(metrics.inertia)) : "—"}</b>,
          silhouette: <b>{metrics && metrics.silhouette !== undefined && metrics.silhouette !== null ? Number(metrics.silhouette).toFixed(3) : "—"}</b>.
        </p>
      ) : null}
    </div>
  );
}

export default function AlgorithmDetails({ viz, selectedIndex, metrics, algorithmTitle }) {
  if (!viz || !viz.testPoints || !viz.testPoints.length) return null;
  const sel = selectedIndex >= 0 ? selectedIndex : 0;
  const tp = viz.testPoints[sel] || viz.testPoints[0];

  return (
    <section className="ps-algo-details" aria-label="How the selected algorithm decides">
      <h4>How {algorithmTitle || viz.algorithm} decides — fitted-model evidence</h4>
      {viz.type === "classification" ? <ClassificationEvidence viz={viz} sel={sel} tp={tp} /> : null}
      {viz.type === "regression" ? <RegressionEvidence viz={viz} sel={sel} tp={tp} /> : null}
      {viz.type === "clustering" ? <ClusteringEvidence viz={viz} sel={sel} tp={tp} metrics={metrics} /> : null}
    </section>
  );
}
