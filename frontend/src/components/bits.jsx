import { useEffect, useMemo, useRef, useState } from "react";
import { fmt } from "../lib.js";

export function SectionTitle({ children }) {
  return <h5 className="ps-detail-h5">{children}</h5>;
}

export function BarRows({ title, items }) {
  if (!items || !items.length) return null;
  const maxAbs = Math.max(...items.map((i) => Math.abs(Number(i.value) || 0)), 0) || 1;
  return (
    <div>
      {title ? <SectionTitle>{title}</SectionTitle> : null}
      {items.map((item, i) => {
        const max = item.max !== undefined && item.max !== null ? item.max : maxAbs;
        const pctVal = Math.max(0, Math.min(100, (Math.abs(Number(item.value) || 0) / max) * 100));
        const display = item.display !== undefined ? item.display : fmt(Number(item.value));
        return (
          <div className="ps-bar-row" key={`${item.label}-${i}`}>
            <span className="ps-bar-label" title={String(item.label)}>{String(item.label)}</span>
            <div className="ps-bar-track">
              <div className="ps-bar-fill" style={{ width: `${pctVal.toFixed(1)}%`, background: item.color || "#4a68e4" }} />
            </div>
            <span className="ps-bar-value">{display}</span>
          </div>
        );
      })}
    </div>
  );
}

export function SignedBars({ title, items }) {
  if (!items || !items.length) return null;
  const maxAbs = Math.max(...items.map((i) => Math.abs(Number(i.value) || 0)), 0) || 1;
  return (
    <div>
      {title ? <SectionTitle>{title}</SectionTitle> : null}
      {items.map((item, i) => {
        const v = Number(item.value) || 0;
        const pctVal = Math.max(0, Math.min(100, (Math.abs(v) / maxAbs) * 100));
        return (
          <div className="ps-bar-row" key={`${item.label}-${i}`}>
            <span className="ps-bar-label" title={String(item.label)}>{String(item.label)}</span>
            <div className="ps-signed-track">
              <div className="ps-signed-mid" />
              <div
                className="ps-signed-fill"
                style={{
                  width: `${pctVal / 2}%`,
                  left: v >= 0 ? "50%" : `${50 - pctVal / 2}%`,
                  background: v >= 0 ? "#2563eb" : "#dc2626",
                }}
              />
            </div>
            <span className="ps-bar-value">{v.toFixed(3)}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Chips({ items }) {
  if (!items || !items.length) return null;
  return (
    <p className="ps-detail-line">
      {items.map((item, i) => (
        <span className="ps-chip" key={i}>{item}</span>
      ))}
    </p>
  );
}

export function Sparkline({ title, values, markerIndex }) {
  const [w] = useState(520);
  if (!values || values.length < 2) return null;
  const height = 76; const pad = 8;
  const nums = values.map(Number);
  const min = Math.min(...nums); const max = Math.max(...nums);
  const span = max - min || 1;
  const pts = nums.map((value, i) => {
    const x = pad + (i * (w - pad * 2)) / (nums.length - 1);
    const y = height - pad - ((value - min) / span) * (height - pad * 2);
    return [x, y];
  });
  const marker = markerIndex !== undefined && markerIndex !== null && pts[markerIndex] ? pts[markerIndex] : null;
  return (
    <div>
      {title ? <SectionTitle>{title}</SectionTitle> : null}
      <svg width="100%" height={height} viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="ps-spark" role="img" aria-label={title || "Sparkline"}>
        <polyline points={pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")} fill="none" stroke="#7c3aed" strokeWidth="2" />
        {marker && <circle cx={marker[0]} cy={marker[1]} r="4.5" fill="#dc2626" stroke="#fff" strokeWidth="1.5" />}
      </svg>
    </div>
  );
}

export function StageBars({ title, values, invert, markerIndex }) {
  if (!values || !values.length) return null;
  const lo = Math.min(...values); const hi = Math.max(...values);
  const span = hi - lo;
  return (
    <div>
      {title ? <SectionTitle>{title}</SectionTitle> : null}
      <div className="ps-staged-bars" role="img" aria-label={title || "Stage progression"}>
        {values.map((value, i) => {
          let pct = 100;
          if (span > 0) pct = invert ? 12 + (88 * (hi - Number(value))) / span : 12 + (88 * (Number(value) - lo)) / span;
          const active = markerIndex !== undefined && markerIndex !== null && i === markerIndex;
          return (
            <div
              key={i}
              className={`ps-staged-bar${active ? " active" : ""}`}
              style={{ height: `${pct.toFixed(1)}%` }}
              title={`Stage ${i + 1}: ${fmt(Number(value))}`}
            />
          );
        })}
      </div>
    </div>
  );
}

export function usePlayback(length, playing, onDone) {
  const [step, setStep] = useState(length);
  const timerRef = useRef(null);
  useEffect(() => { setStep(0); }, [length]);
  useEffect(() => {
    if (!playing) return undefined;
    if (step >= length) {
      if (onDone) onDone();
      return undefined;
    }
    timerRef.current = setTimeout(() => setStep((s) => Math.min(length, s + 1)), 450);
    return () => clearTimeout(timerRef.current);
  }, [playing, step, length, onDone]);
  const reset = () => setStep(0);
  return [step, setStep, reset];
}

function treeLayout(nodes) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const positions = new Map();
  let leafCounter = 0;
  let maxDepth = 0;
  function layout(id, depth) {
    const node = byId.get(id);
    if (!node) return { x: 0, depth };
    maxDepth = Math.max(maxDepth, depth);
    if (!node.left || node.left < 0) {
      const x = leafCounter * 104 + 56;
      leafCounter += 1;
      positions.set(id, { x, y: depth * 58 + 30 });
      return { x, depth };
    }
    const left = layout(node.left, depth + 1);
    const right = layout(node.right, depth + 1);
    const x = (left.x + right.x) / 2;
    positions.set(id, { x, y: depth * 58 + 30 });
    return { x, depth: Math.max(left.depth, right.depth) };
  }
  if (nodes.length) layout(nodes[0].id, 0);
  return {
    positions,
    width: Math.max(340, leafCounter * 104 + 24),
    height: (maxDepth + 1) * 58 + 36,
  };
}

export function TreeSvg({ tree, highlightSet, animatedCount }) {
  const { positions, width, height } = useMemo(() => {
    if (!tree || !tree.nodes) return { positions: new Map(), width: 340, height: 120 };
    return treeLayout(tree.nodes);
  }, [tree]);
  if (!tree || !tree.nodes || !tree.nodes.length) return null;
  const active = (id) => highlightSet && highlightSet.has(id)
    ? (animatedCount === undefined || Array.from(highlightSet).indexOf(id) < animatedCount)
    : false;
  // Ordered highlight for animation: parent before child is guaranteed by decision_path order.
  const ordered = highlightSet ? Array.from(highlightSet) : [];
  const isActive = (id) => {
    if (!highlightSet || !highlightSet.has(id)) return false;
    if (animatedCount === undefined || animatedCount === null) return true;
    return ordered.indexOf(id) < animatedCount;
  };
  void active;
  return (
    <div className="ps-tree-wrap">
      <svg width={width} height={height} role="img" aria-label="Decision tree">
        {tree.nodes.map((node) => {
          const pos = positions.get(node.id);
          if (!pos) return null;
          const on = isActive(node.id);
          return (
            <g key={`e-${node.id}`}>
              {node.left && node.left >= 0 && positions.has(node.left) && (
                <line x1={pos.x} y1={pos.y + 15} x2={positions.get(node.left).x} y2={positions.get(node.left).y - 15} stroke={on ? "#dc2626" : "#94a3b8"} strokeWidth={on ? 2.4 : 1.3} />
              )}
              {node.right && node.right >= 0 && positions.has(node.right) && (
                <line x1={pos.x} y1={pos.y + 15} x2={positions.get(node.right).x} y2={positions.get(node.right).y - 15} stroke={on ? "#dc2626" : "#94a3b8"} strokeWidth={on ? 2.4 : 1.3} />
              )}
            </g>
          );
        })}
        {tree.nodes.map((node) => {
          const pos = positions.get(node.id);
          if (!pos) return null;
          const on = isActive(node.id);
          const isLeaf = !node.left || node.left < 0;
          let label;
          if (isLeaf) {
            label = node.classLabel !== null && node.classLabel !== undefined
              ? `${node.classLabel} ${Math.round((node.classProbability || 0) * 100)}%`
              : fmt(Number(node.value));
          } else {
            const feature = String(node.feature || "").length > 15 ? `${String(node.feature).slice(0, 14)}…` : String(node.feature || "");
            label = `${feature} ≤ ${fmt(Number(node.threshold))}`;
          }
          return (
            <g key={`n-${node.id}`}>
              <rect x={pos.x - 47} y={pos.y - 15} width="94" height="30" rx="7" fill={on ? "#fff1f2" : "#ffffff"} stroke={on ? "#dc2626" : "#cbd5e1"} strokeWidth={on ? 2.2 : 1.2} />
              <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="9.5" fill="#1e293b">{label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DendrogramSvg({ merges }) {
  if (!merges || !merges.length) return null;
  const nLeaves = merges.length + 1;
  const width = Math.max(340, nLeaves * 7 + 24);
  const height = 230;
  const bottom = height - 18;
  const top = 14;
  const maxDist = Math.max(...merges.map((m) => Number(m[2]) || 0), 0) || 1;
  const yFor = (dist) => bottom - (Number(dist) / maxDist) * (bottom - top);
  const pos = new Map();
  for (let i = 0; i < nLeaves; i += 1) pos.set(i, { x: 12 + i * 7 + 3, y: bottom });
  const lines = [];
  merges.forEach((merge, k) => {
    const a = Number(merge[0]); const b = Number(merge[1]); const dist = Number(merge[2]) || 0;
    const pa = pos.get(a); const pb = pos.get(b);
    if (!pa || !pb) return;
    const y = yFor(dist);
    lines.push(
      <line key={`a${k}`} x1={pa.x} y1={pa.y} x2={pa.x} y2={y} stroke="#64748b" strokeWidth="1.2" />,
      <line key={`b${k}`} x1={pb.x} y1={pb.y} x2={pb.x} y2={y} stroke="#64748b" strokeWidth="1.2" />,
      <line key={`c${k}`} x1={pa.x} y1={y} x2={pb.x} y2={y} stroke="#64748b" strokeWidth="1.2" />
    );
    pos.set(nLeaves + k, { x: (pa.x + pb.x) / 2, y });
  });
  return (
    <div className="ps-tree-wrap">
      <svg width={width} height={height} role="img" aria-label="Dendrogram">{lines}</svg>
    </div>
  );
}

export function LayerDiagram({ layerSizes, activations }) {
  if (!layerSizes || !layerSizes.length) return null;
  const cols = layerSizes.map((count, li) => {
    const shown = Math.min(count, 12);
    const acts = li > 0 && li < layerSizes.length && activations && activations[li - 1] ? activations[li - 1] : null;
    const maxAct = acts ? Math.max(...acts.map((v) => Math.abs(Number(v) || 0)), 0) || 1 : 1;
    return (
      <div className="ps-layer-col" key={li}>
        <div className="ps-layer-units">
          {Array.from({ length: shown }, (_, i) => {
            const value = acts && acts[i] !== undefined ? Number(acts[i]) : null;
            const intensity = value === null ? null : Math.abs(value) / maxAct;
            return (
              <span
                key={i}
                className="ps-unit"
                title={value === null ? `Layer ${li + 1} unit ${i + 1}` : `Activation ${fmt(value)}`}
                style={intensity !== null ? { background: `rgba(147,51,234,${0.15 + intensity * 0.75})`, borderColor: "#9333ea" } : undefined}
              >
                {value === null ? "" : fmt(value)}
              </span>
            );
          })}
          {count > shown ? <span className="ps-unit-more">+{count - shown} more</span> : null}
        </div>
        <span className="ps-layer-label">{li === 0 ? "Input" : li === layerSizes.length - 1 ? "Output" : `Hidden ${li}`}<br />{count} units</span>
      </div>
    );
  });
  return (
    <div>
      <SectionTitle>Layer activations — forward pass for the selected sample</SectionTitle>
      <div className="ps-layers">{cols}</div>
    </div>
  );
}

export function PlaybackButton({ playing, onToggle, label }) {
  return (
    <button type="button" className="ps-nav-btn" onClick={onToggle}>
      {playing ? "⏸ Pause" : `▶ ${label || "Play"}`}
    </button>
  );
}
