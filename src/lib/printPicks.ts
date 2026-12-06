/**
 * Which openings go on the printed sheet. With nothing picked, the whole
 * visible sheet prints; once any visible opening is picked, only the picked
 * ones do. Picks hidden by the current filters stay saved but don't print.
 */
export function printedIds(visibleIds: readonly string[], picks: ReadonlySet<string>): Set<string> {
  const picked = visibleIds.filter((id) => picks.has(id));
  return new Set(picked.length > 0 ? picked : visibleIds);
}

/** Keep only ids that name a real opening, without duplicates, in a stable order. */
export function cleanPicks(raw: unknown, knownIds: readonly string[]): string[] {
  if (!Array.isArray(raw)) return [];
  const wanted = new Set(raw.filter((value): value is string => typeof value === "string"));
  return knownIds.filter((id) => wanted.has(id));
}
