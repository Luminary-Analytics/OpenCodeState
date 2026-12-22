// Numeric labels must win even if an earlier commit has the same prefix.
export function selectCheckpoint<T extends { n: number; commit: string }>(
  checkpoints: readonly T[], which: string,
): T | undefined {
  if (!which) return undefined;
  const exact = checkpoints.find((c) => String(c.n) === which);
  if (exact) return exact;
  const matches = checkpoints.filter((c) => c.commit.startsWith(which));
  if (matches.length > 1) throw new Error("ambiguous checkpoint prefix; use a number or a longer hash");
  return matches[0];
}
