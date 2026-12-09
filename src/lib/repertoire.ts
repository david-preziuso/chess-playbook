import type { Opening } from "../types.ts";

/** When each line was last finished without a mistake: opening id → line id → ISO time. */
export type ProgressMap = Record<string, Record<string, string>>;

/** Repertoire ids as stored: known openings only, without duplicates, in the order they were added. */
export function cleanRepertoire(raw: unknown, knownIds: readonly string[]): string[] {
  if (!Array.isArray(raw)) return [];
  const known = new Set(knownIds);
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const value of raw) {
    if (typeof value !== "string" || !known.has(value) || seen.has(value)) continue;
    seen.add(value);
    ids.push(value);
  }
  return ids;
}

export function toggleId(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}

/** Stored progress, keeping only known openings and lines with valid times. */
export function cleanProgress(raw: unknown, knownLines: Readonly<Record<string, readonly string[]>>): ProgressMap {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const progress: ProgressMap = {};
  for (const [openingId, lines] of Object.entries(raw)) {
    const known = knownLines[openingId];
    if (!known || !lines || typeof lines !== "object" || Array.isArray(lines)) continue;
    const kept: Record<string, string> = {};
    for (const [lineId, time] of Object.entries(lines)) {
      if (known.includes(lineId) && typeof time === "string" && !Number.isNaN(Date.parse(time))) kept[lineId] = time;
    }
    if (Object.keys(kept).length > 0) progress[openingId] = kept;
  }
  return progress;
}

export function withLinePracticed(progress: ProgressMap, openingId: string, lineId: string, when: Date): ProgressMap {
  return { ...progress, [openingId]: { ...progress[openingId], [lineId]: when.toISOString() } };
}

/** Line ids for an opening, as studyLines numbers them: "main", then "variation-N". */
export function lineIds(opening: Opening): string[] {
  return ["main", ...opening.variations.map((_, index) => `variation-${index}`)];
}

export function practicedCount(progress: ProgressMap, opening: Opening): { done: number; total: number } {
  const ids = lineIds(opening);
  const lines = progress[opening.id] ?? {};
  return { done: ids.filter((id) => id in lines).length, total: ids.length };
}

/** The most recent time any line of the opening was practiced, or null. */
export function lastPracticed(progress: ProgressMap, openingId: string): Date | null {
  const times = Object.values(progress[openingId] ?? {}).map((time) => Date.parse(time));
  return times.length > 0 ? new Date(Math.max(...times)) : null;
}

/** The line to practice next: the first one not yet practiced, else the one practiced longest ago. */
export function nextLineToPractice(progress: ProgressMap, opening: Opening): string {
  const lines = progress[opening.id] ?? {};
  const ids = lineIds(opening);
  const unpracticed = ids.find((id) => !(id in lines));
  if (unpracticed) return unpracticed;
  return ids.reduce((oldest, id) => (Date.parse(lines[id] ?? "") < Date.parse(lines[oldest] ?? "") ? id : oldest));
}

/** "today", "yesterday", "3 days ago", "2 weeks ago", "5 months ago", by calendar day. */
export function formatRelative(when: Date, now: Date = new Date()): string {
  const day = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const days = Math.round((day(now) - day(when)) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  const years = Math.floor(days / 365);
  return years === 1 ? "a year ago" : `${years} years ago`;
}
