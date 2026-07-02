/** Subsequence fuzzy match — returns a score (higher = better) or null if no match. */
export function fuzzyMatch(query: string, text: string): number | null {
  const q = query.toLowerCase().trim();
  if (!q) return 1;

  const t = text.toLowerCase();
  let qIdx = 0;
  let score = 0;
  let lastMatch = -1;

  for (let i = 0; i < t.length && qIdx < q.length; i++) {
    if (t[i] === q[qIdx]) {
      score += lastMatch === i - 1 ? 4 : 1;
      if (i === 0 || /[\s/\-_]/.test(t[i - 1])) score += 3;
      if (t[i] === q[qIdx] && qIdx === 0 && i === 0) score += 2;
      lastMatch = i;
      qIdx++;
    }
  }

  return qIdx === q.length ? score : null;
}

export function fuzzyScore(query: string, candidates: string[]): number {
  if (!query.trim()) return 1;

  let best = 0;
  for (const c of candidates) {
    const s = fuzzyMatch(query, c);
    if (s !== null && s > best) best = s;
  }
  return best;
}
