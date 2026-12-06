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

export function formatShare(usage: OpeningUsage): string {
  const percent = usageShare(usage) * 100;
  return `${percent.toFixed(percent >= 1 ? 1 : 2)}%`;
}

export function formatGames(count: number): string {
  return count.toLocaleString("en-US");
}

export function formatSlice(part: number, games: number): string {
  return `${Math.round((part / games) * 100)}%`;
}

/** Bar width relative to the most common opening on the sheet. */
export function usageBar(usage: OpeningUsage): number {
  const peak = Math.max(...Object.values(openingUsage).map((entry) => entry.games));
  return Math.max(6, Math.round((usage.games / peak) * 100));
}
