export const INITIAL_STATS = {
  economy: 50,
  education: 50,
  healthcare: 50,
  environment: 50,
  security: 50,
  equity: 50,
  debt: 50, // 50 = neutral; higher = better fiscal health
  lowerApproval: 50,
  middleApproval: 50,
  upperApproval: 50,
  eliteApproval: 50,
};

export function applyEffects(stats, effects) {
  const next = { ...stats };
  for (const [key, val] of Object.entries(effects)) {
    next[key] = Math.max(0, Math.min(100, (next[key] ?? 50) + val));
  }
  return next;
}

export function overallApproval(stats) {
  // Weighted: lower/middle class vote more; elite has outsized money influence
  return Math.round(
    stats.lowerApproval * 0.30 +
    stats.middleApproval * 0.35 +
    stats.upperApproval * 0.20 +
    stats.eliteApproval * 0.15
  );
}

export function electionResult(stats) {
  const approval = overallApproval(stats);
  // Need 52+ to win comfortably, 48-51 is a squeaker, below 48 = loss
  if (approval >= 58) return { win: true, margin: 'landslide' };
  if (approval >= 52) return { win: true, margin: 'comfortable' };
  if (approval >= 48) return { win: true, margin: 'squeaker' };
  return { win: false, margin: approval >= 44 ? 'close' : 'decisive' };
}

export function finalGrade(stats) {
  const categories = [
    { label: 'Economy', key: 'economy', weight: 1 },
    { label: 'Education', key: 'education', weight: 1 },
    { label: 'Healthcare', key: 'healthcare', weight: 1 },
    { label: 'Environment', key: 'environment', weight: 1 },
    { label: 'National Security', key: 'security', weight: 1 },
    { label: 'Social Equity', key: 'equity', weight: 1 },
    { label: 'Fiscal Health', key: 'debt', weight: 0.5 },
  ];

  const grades = categories.map(c => ({
    label: c.label,
    score: Math.round(stats[c.key]),
    letter: scoreLetter(stats[c.key]),
    weight: c.weight,
  }));

  const totalWeight = categories.reduce((s, c) => s + c.weight, 0);
  const weighted = grades.reduce((s, g) => s + g.score * g.weight, 0) / totalWeight;

  return {
    categories: grades,
    overall: Math.round(weighted),
    letter: scoreLetter(weighted),
    historicRank: historicRank(weighted),
  };
}

function scoreLetter(score) {
  if (score >= 90) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 80) return 'A-';
  if (score >= 77) return 'B+';
  if (score >= 73) return 'B';
  if (score >= 70) return 'B-';
  if (score >= 67) return 'C+';
  if (score >= 63) return 'C';
  if (score >= 60) return 'C-';
  if (score >= 57) return 'D+';
  if (score >= 53) return 'D';
  if (score >= 50) return 'D-';
  return 'F';
}

function historicRank(score) {
  if (score >= 85) return { rank: 'Top 5', comparison: 'Lincoln / FDR tier' };
  if (score >= 78) return { rank: 'Top 15', comparison: 'Eisenhower / Reagan tier' };
  if (score >= 70) return { rank: 'Average', comparison: 'Clinton / Obama tier' };
  if (score >= 60) return { rank: 'Below Average', comparison: 'Ford / Carter tier' };
  if (score >= 50) return { rank: 'Poor', comparison: 'Hoover / Buchanan tier' };
  return { rank: 'Bottom 5', comparison: 'Among the worst in history' };
}

export function encodeShareState(gameLog) {
  return btoa(JSON.stringify(gameLog));
}

export function decodeShareState(encoded) {
  try { return JSON.parse(atob(encoded)); } catch { return null; }
}
