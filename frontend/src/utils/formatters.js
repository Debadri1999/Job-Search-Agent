export function formatScore(score) {
  if (score == null) return '-';
  return Number(score).toFixed(1);
}

export function scoreColor(score) {
  if (score >= 8) return 'text-emerald-400';
  if (score >= 6.5) return 'text-amber-300';
  return 'text-slate-300';
}

export function formatPostedAgo(postedAgo) {
  return postedAgo || 'Today';
}

export function formatLocation(location) {
  return location || 'Location not specified';
}

