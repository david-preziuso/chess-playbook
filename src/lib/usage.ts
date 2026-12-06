import { MASTER_GAMES, openingUsage, type OpeningUsage } from "../data/usage.ts";

export function usageOf(id: string): OpeningUsage {
  const usage = openingUsage[id];
  if (!usage) {
    throw new Error(`No usage stats for opening ${id}.`);
  }
  return usage;
}

export function usageShare(usage: OpeningUsage): number {
  return usage.games / MASTER_GAMES;
}

/** Rounded on purpose: these are database snapshots, not exact frequencies. */
export function formatApproxShare(usage: OpeningUsage): string {
  const percent = usageShare(usage) * 100;
  return percent < 1 ? "<1%" : `≈${Math.round(percent)}%`;
}

export function formatApproxCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)} million`;
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(count)) - 1);
  return (Math.round(count / magnitude) * magnitude).toLocaleString("en-US");
}

export function formatSlice(part: number, games: number): string {
  return `${Math.round((part / games) * 100)}%`;
}

export const PEAK_USAGE_ID: string = Object.entries(openingUsage).reduce(
  (best, entry) => (entry[1].games > best[1].games ? entry : best),
)[0];

/** Bar width, 0–100, relative to the most played opening on the sheet. */
export function usageBar(usage: OpeningUsage): number {
  const peak = usageOf(PEAK_USAGE_ID).games;
  return Math.round((usage.games / peak) * 100);
}

export function usageNote(peakName: string): string {
  return (
    `Approximate share of master games that reach this opening's defining moves, from the Lichess masters database ` +
    `(about ${formatApproxCount(MASTER_GAMES)} over-the-board games, pulled December 2026). ` +
    `The bar is scaled 0–100% relative to the most played opening on this sheet, the ${peakName}.`
  );
}
