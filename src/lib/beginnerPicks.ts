import { openings } from "../data/openings.ts";
import type { Opening, Side } from "../types.ts";
import { usageOf, usageShare } from "./usage.ts";

/** The most played beginner openings for one side, at most `count` of them. */
export function beginnerPicks(list: readonly Opening[], side: Side, count = 2): Opening[] {
  return list
    .filter((opening) => opening.difficulty === "beginner" && opening.side === side)
    .sort((a, b) => usageShare(usageOf(b.id)) - usageShare(usageOf(a.id)))
    .slice(0, count);
}

/** The library's picks for new players: two for White, then two for Black. */
export const BEGINNER_PICKS: readonly Opening[] = [...beginnerPicks(openings, "white"), ...beginnerPicks(openings, "black")];
