import { describe, expect, it } from "vitest";
import { CATEGORIES } from "./data/categories.ts";
import { openings, studyLines } from "./data/openings.ts";
import { MASTER_GAMES, openingUsage } from "./data/usage.ts";
import { chaptersInRange, keyPositionInRange, validateOpenings } from "./lib/line.ts";
import { limitMovePairs } from "./lib/notation.ts";
import { summaryLead } from "./lib/summaryLead.ts";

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

  it("puts every keyPositionPly inside its main line", () => {
    for (const opening of openings) {
      expect(Number.isInteger(opening.keyPositionPly), opening.id).toBe(true);
      expect(opening.keyPositionPly, opening.id).toBeGreaterThanOrEqual(1);
      expect(opening.keyPositionPly, opening.id).toBeLessThanOrEqual(opening.moves.length);
      expect(keyPositionInRange(opening), opening.id).toBe(true);
    }
  });

  it("keeps every chapter within its line", () => {
    for (const opening of openings) {
      for (const line of studyLines(opening)) {
        const label = `${opening.id} / ${line.name}`;
        expect(line.chapters?.length ?? 0, label).toBeGreaterThan(0);
        expect(chaptersInRange(line.moves, line.chapters), label).toBe(true);
        for (const chapter of line.chapters ?? []) {
          expect(chapter.ply, `${label}: ${chapter.label}`).toBeGreaterThanOrEqual(1);
          expect(chapter.ply, `${label}: ${chapter.label}`).toBeLessThanOrEqual(line.moves.length);
          expect(chapter.label.trim().length, label).toBeGreaterThan(0);
        }
        const plies = (line.chapters ?? []).map((chapter) => chapter.ply);
        expect(new Set(plies).size, `${label}: duplicate chapter plies`).toBe(plies.length);
      }
    }
  });

  it("marks the key position as a chapter of the main line", () => {
    for (const opening of openings) {
      const key = opening.chapters?.find((chapter) => chapter.label === "Key position");
      expect(key?.ply, opening.id).toBe(opening.keyPositionPly);
    }
  });

  it("rejects a chapter past the end of its line", () => {
    expect(chaptersInRange(["e4", "e5"], [{ ply: 3, label: "Too far" }])).toBe(false);
    expect(chaptersInRange(["e4", "e5"], [{ ply: 0, label: "Before the first move" }])).toBe(false);
    expect(chaptersInRange(["e4", "e5"], [{ ply: 2, label: "Last move" }])).toBe(true);
  });

  it("writes castling with the letter O", () => {
    for (const opening of openings) {
      const lines = [opening.moves, ...opening.variations.map((variation) => variation.moves)];
      for (const move of lines.flat()) {
        expect(move, opening.id).not.toMatch(/0-0/);
      }
    }
  });

  it("only shortens move lists between full move pairs", () => {
    const { shown, hidden } = limitMovePairs(["e4", "e5", "Nf3", "Nc6", "Bc4"], 2);
    expect(shown).toEqual([
      { number: 1, white: "e4", black: "e5" },
      { number: 2, white: "Nf3", black: "Nc6" },
    ]);
    expect(hidden).toBe(1);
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

describe("card text", () => {
  it("cuts the summary at the end of its first sentence, not at a move number", () => {
    expect(summaryLead("Petrov answers 2.Nf3 with 2...Nf6, attacking e4. It is solid.")).toBe(
      "Petrov answers 2.Nf3 with 2...Nf6, attacking e4.",
    );
    expect(summaryLead("One sentence only")).toBe("One sentence only");
    expect(summaryLead("After 5...Nxd5?! 6.Nxf7 the king walks. Then more.")).toBe("After 5...Nxd5?! 6.Nxf7 the king walks.");
  });

  it("opens every summary with a sentence short enough for a library card", () => {
    for (const opening of openings) {
      const lead = summaryLead(opening.summary);
      expect(lead.length, opening.id).toBeLessThanOrEqual(140);
      expect(lead, opening.id).toMatch(/\.$/);
      expect(lead.length, opening.id).toBeLessThan(opening.summary.length);
    }
  });

  it("gives every trap a one-line short version for the sheet", () => {
    for (const opening of openings) {
      for (const trap of opening.traps ?? []) {
        const label = `${opening.id} / ${trap.name}`;
        expect(trap.short.length, label).toBeGreaterThan(20);
        expect(trap.short.length, label).toBeLessThanOrEqual(90);
        expect(trap.short, label).toMatch(/[.!?]$/);
        expect(trap.short.length, label).toBeLessThan(trap.description.length);
      }
    }
  });

  it("never starts a key idea with a bare pawn move, which reads like a typo", () => {
    for (const opening of openings) {
      for (const idea of opening.keyIdeas) {
        expect(idea, opening.id).not.toMatch(/^[a-h][1-8]/);
      }
    }
  });
});
