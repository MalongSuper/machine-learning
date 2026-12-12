import { fmt, pct } from "../lib.js";

export default function SampleInspector({ viz, selectedIndex, onSelect }) {
  if (!viz || !viz.testPoints || !viz.testPoints.length) return null;
  const total = viz.testPoints.length;
  const sel = Math.min(Math.max(selectedIndex, 0), total - 1);
  const tp = viz.testPoints[sel];
  const fs = viz.featureSpace;
  const features = (fs && fs.features) || viz.featureNames || [];
  const testRow = fs && fs.testStandardized && fs.testStandardized[sel] ? fs.testStandardized[sel] : null;

  let headline = null;
  let verdict = null;
  if (viz.type === "classification") {
    const confidence = tp.probabilities ? Math.max(...tp.probabilities.map((v) => Number(v) || 0)) : null;
    headline = (
      <>
        actual <b>{String(tp.actual)}</b> → predicted <b>{String(tp.predicted)}</b>
        {confidence !== null ? <> · confidence <b>{pct(confidence)}</b></> : null}
        {Array.isArray(tp.scores) && tp.scores.length === 1 ? <> · decision score <b>{Number(tp.scores[0]).toFixed(2)}</b></> : null}
      </>
    );
    verdict = tp.correct
      ? <span className="ps-verdict ok">✓ correct</span>
      : <span className="ps-verdict bad">✕ incorrect</span>;
  } else if (viz.type === "regression") {
    headline = (
      <>
        actual <b>{fmt(Number(tp.actual))}</b> · predicted <b>{fmt(Number(tp.predicted))}</b> · residual <b>{fmt(Number(tp.residual))}</b>
      </>
    );
    verdict = Math.abs(Number(tp.residual)) < 1e-12
      ? <span className="ps-verdict ok">exact</span>
      : <span className="ps-verdict neutral">error {fmt(Math.abs(Number(tp.residual)))}</span>;
  } else if (viz.type === "clustering") {
    const label = Number(tp.cluster) === -1 ? "noise (−1)" : `cluster ${tp.cluster}`;
    headline = (
      <>
        assigned to <b>{label}</b>
        {tp.probabilities ? <> · top membership <b>{pct(Math.max(...tp.probabilities.map(Number)))}</b></> : null}
        {tp.distances ? <> · nearest-centroid distance <b>{fmt(Math.min(...tp.distances.map(Number)))}</b></> : null}
        {tp.nearestCoreDistance !== null && tp.nearestCoreDistance !== undefined
          ? <> · nearest core distance <b>{fmt(Number(tp.nearestCoreDistance))}</b></> : null}
      </>
    );
    verdict = <span className="ps-verdict neutral">test sample (unseen)</span>;
  }

  return (
    <aside className="ps-inspector" aria-label="Selected test sample">
      <div className="ps-inspector-head">
        <h4>Sample #{sel + 1} <span className="ps-inspector-of">of {total} test samples</span></h4>
        {verdict}
      </div>
      <p className="ps-inspector-line">{headline}</p>
      <p className="ps-hint">Click any ringed test point in the plot, use Prev/Next, or jump with the selector.</p>
      <div className="ps-inspector-nav">
        <button
          type="button" className="ps-nav-btn" disabled={sel <= 0}
          onClick={() => onSelect(Math.max(0, sel - 1))}
        >‹ Prev</button>
        <select
          className="ps-select ps-sample-select"
          value={sel}
          onChange={(e) => onSelect(Number(e.target.value))}
          aria-label="Jump to test sample"
        >
          {viz.testPoints.map((p, i) => {
            let suffix = "";
            if (viz.type === "classification") suffix = p.correct ? "✓" : "✕";
            else if (viz.type === "regression") suffix = fmt(Number(p.residual));
            else suffix = Number(p.cluster) === -1 ? "noise" : `cl ${p.cluster}`;
            return <option key={i} value={i}>#{i + 1} · {suffix}</option>;
          })}
        </select>
        <button
          type="button" className="ps-nav-btn" disabled={sel >= total - 1}
          onClick={() => onSelect(Math.min(total - 1, sel + 1))}
        >Next ›</button>
      </div>
      {viz.type === "classification" ? (
        <button
          type="button" className="ps-nav-btn ps-jump-wrong"
          onClick={() => {
            const wrong = viz.testPoints.findIndex((p) => !p.correct);
            if (wrong >= 0) onSelect(wrong);
          }}
        >Jump to first misclassified</button>
      ) : null}
      {testRow && features.length ? (
        <div>
          <h5 className="ps-detail-h5">Standardized feature values (fitted scaler space)</h5>
          <div className="ps-table-wrap ps-feature-values">
            <table className="ps-detail-table">
              <thead><tr><th>Feature</th><th>Value</th></tr></thead>
              <tbody>
                {features.map((feature, i) => (
                  <tr key={i}><td>{feature}</td><td>{fmt(Number(testRow[i]))}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
