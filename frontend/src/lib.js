export const COLORS = [
  "#2563eb", "#dc2626", "#16a34a", "#9333ea",
  "#ea580c", "#0891b2", "#db2777", "#65a30d",
];

export function colorFor(i) {
  const n = Number.isFinite(i) ? Math.trunc(i) : 0;
  return COLORS[((n % COLORS.length) + COLORS.length) % COLORS.length];
}

export function fmt(value) {
  const v = Number(value);
  if (!Number.isFinite(v)) return "—";
  const abs = Math.abs(v);
  if (abs >= 10000) return Math.round(v).toLocaleString();
  if (abs >= 1000) return Math.round(v).toLocaleString();
  if (abs >= 100) return v.toFixed(0);
  if (abs >= 10) return v.toFixed(1);
  return String(parseFloat(v.toFixed(2)));
}

export function pct(value, digits = 1) {
  const v = Number(value);
  return Number.isFinite(v) ? `${(v * 100).toFixed(digits)}%` : "—";
}

export function paddedBounds(values, padFrac = 0.08) {
  const finite = values.filter((v) => Number.isFinite(v));
  if (!finite.length) return [0, 1];
  let lo = Math.min(...finite);
  let hi = Math.max(...finite);
  if (lo === hi) { lo -= 0.5; hi += 0.5; }
  const pad = (hi - lo) * padFrac;
  return [lo - pad, hi + pad];
}

export function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}
