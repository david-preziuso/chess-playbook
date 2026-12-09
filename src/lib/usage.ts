import { formatMoves } from "./notation.ts";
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

/** Rounded on purpose: these are database snapshots, not exact frequencies. One decimal under 10%. */
export function formatApproxShare(usage: OpeningUsage): string {
  const percent = usageShare(usage) * 100;
  if (percent < 0.05) return "<0.1%";
  return `≈${percent < 9.95 ? percent.toFixed(1) : Math.round(percent)}%`;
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

/** The counted move orders in words, joined with "or". */
export function describeLines(usage: OpeningUsage): string {
  const lines = usage.lines.map((line) => formatMoves(line));
  return lines.length < 3 ? lines.join(" or ") : `${lines.slice(0, -1).join(", ")} or ${lines.at(-1)}`;
}

export function usageNote(usage: OpeningUsage, peakName: string): string {
  const counted =
    usage.lines.length > 1
      ? `games that reach any of these positions: ${describeLines(usage)}`
      : `games that reach the position after ${describeLines(usage)}`;
  return (
    `Approximate share of master games in the Lichess masters database (about ${formatApproxCount(MASTER_GAMES)} ` +
    `over-the-board games, pulled December 2026). Counts ${counted}, by any move order. ` +
    `The bar is scaled 0–100% relative to the most played opening on this sheet, the ${peakName}.`
  );
}

export type PopularityTier = "Very common" | "Common" | "Occasional" | "Rare";

/** A plain-words label for a share of master games (0–1). Thresholds: 4%, 1.5% and 0.6%. */
export function popularityTier(share: number): PopularityTier {
  const percent = share * 100;
  if (percent >= 4) return "Very common";
  if (percent >= 1.5) return "Common";
  if (percent >= 0.6) return "Occasional";
  return "Rare";
}

/** Popularity tiers, most common first, as a sort rank (0 is most common). */
export const POPULARITY_TIERS: readonly PopularityTier[] = ["Very common", "Common", "Occasional", "Rare"];
