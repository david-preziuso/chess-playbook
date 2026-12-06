import { describe, expect, it } from "vitest";
import { CATEGORIES } from "./data/categories.ts";
import { openings } from "./data/openings.ts";
import { MASTER_GAMES, openingUsage } from "./data/usage.ts";
import { validateOpenings } from "./lib/line.ts";

const REQUIRED_NAMES = [
  "Italian Game",
  "Ruy Lopez",
  "Scotch Game",
  "King's Gambit",
  "Sicilian Najdorf",
  "Sicilian Dragon",
  "French Defense",
  "Caro-Kann Defense",
  "Pirc Defense",
  "Scandinavian Defense",
  "Queen's Gambit Accepted",
  "Queen's Gambit Declined",
  "Slav Defense",
  "King's Indian Defense",
  "Nimzo-Indian Defense",
  "Grünfeld Defense",
  "London System",
  "Dutch Defense",
  "English Opening",
  "Réti Opening",
];

describe("opening book", () => {
  it("includes the classical repertoire", () => {
    expect(openings.length).toBeGreaterThanOrEqual(20);
    const names = new Set(openings.map((opening) => opening.name));
    for (const name of REQUIRED_NAMES) {
      expect(names.has(name), name).toBe(true);
    }
    const ids = openings.map((opening) => opening.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("covers every first-move family", () => {
    for (const category of CATEGORIES) {
      expect(openings.some((opening) => opening.category === category.id)).toBe(true);
    }
  });

  it("gives every opening a summary, ideas, and one or two variations", () => {
    for (const opening of openings) {
      expect(opening.summary.length).toBeGreaterThan(80);
      expect(opening.keyIdeas.length).toBeGreaterThanOrEqual(3);
      expect(opening.variations.length).toBeGreaterThanOrEqual(1);
      expect(opening.variations.length).toBeLessThanOrEqual(2);
      expect(opening.eco).toMatch(/^[A-E]\d{2}$/);
      if (opening.traps) {
        expect(opening.traps.length).toBeGreaterThanOrEqual(1);
        expect(opening.traps.length).toBeLessThanOrEqual(2);
      }
    }
  });

  it("plays every main line and variation with only legal moves", () => {
    expect(validateOpenings(openings)).toEqual([]);
  });

  it("has master-game usage for every opening", () => {
    expect(MASTER_GAMES).toBeGreaterThan(1_000_000);
    for (const opening of openings) {
      const usage = openingUsage[opening.id];
      expect(usage, opening.id).toBeDefined();
      if (!usage) continue;
      expect(usage.moves.length).toBeGreaterThan(0);
      expect(usage.games).toBeGreaterThan(0);
      expect(usage.games).toBeLessThan(MASTER_GAMES);
      expect(usage.white + usage.draws + usage.black).toBe(usage.games);
    }
  });
});
