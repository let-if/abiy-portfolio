export const fmtDate = (d, opts = { month: 'short', year: 'numeric' }) =>
  d ? new Date(d).toLocaleDateString('en-US', opts) : '';

export function dateRange(start, end, current) {
  const s = fmtDate(start);
  if (current) return `${s} – Present`;
  const e = fmtDate(end);
  return e ? `${s} – ${e}` : s;
}

export const label = (v = '') =>
  v.toLowerCase().replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
