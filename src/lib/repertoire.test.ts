import { describe, expect, it } from "vitest";
import { openings } from "../data/openings.ts";
import {
  cleanProgress,
  cleanRepertoire,
  formatRelative,
  lastPracticed,
  lineIds,
  nextLineToPractice,
  practicedCount,
  toggleId,
  withLinePracticed,
} from "./repertoire.ts";

const italian = openings.find((opening) => opening.id === "italian-game");
if (!italian) throw new Error("The Italian Game is missing from the library.");

describe("repertoire ids", () => {
  it("keeps known ids once, in the order they were added", () => {
    expect(cleanRepertoire(["b", "x", "a", "b", 3], ["a", "b", "c"])).toEqual(["b", "a"]);
    expect(cleanRepertoire("nope", ["a"])).toEqual([]);
  });

  it("toggles an id on at the end, and off", () => {
    expect(toggleId(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleId(["a", "b"], "a")).toEqual(["b"]);
  });
});

describe("practice progress", () => {
  const known = { "italian-game": lineIds(italian) };

  it("drops unknown openings, unknown lines and bad times", () => {
    const raw = {
      "italian-game": { main: "2026-12-01T10:00:00.000Z", "variation-9": "2026-12-01T10:00:00.000Z", "variation-0": "soon" },
      "no-such-opening": { main: "2026-12-01T10:00:00.000Z" },
    };
    expect(cleanProgress(raw, known)).toEqual({ "italian-game": { main: "2026-12-01T10:00:00.000Z" } });
    expect(cleanProgress([], known)).toEqual({});
    expect(cleanProgress(null, known)).toEqual({});
  });

  it("counts practiced lines and finds the latest and the next one", () => {
    let progress = withLinePracticed({}, italian.id, "main", new Date("2026-12-01T10:00:00Z"));
    expect(practicedCount(progress, italian)).toEqual({ done: 1, total: lineIds(italian).length });
    expect(nextLineToPractice(progress, italian)).toBe("variation-0");
    for (const id of lineIds(italian).slice(1)) {
      progress = withLinePracticed(progress, italian.id, id, new Date("2026-12-05T10:00:00Z"));
    }
    expect(practicedCount(progress, italian).done).toBe(lineIds(italian).length);
    expect(nextLineToPractice(progress, italian)).toBe("main");
    expect(lastPracticed(progress, italian.id)?.toISOString()).toBe("2026-12-05T10:00:00.000Z");
    expect(lastPracticed({}, italian.id)).toBeNull();
  });
});

describe("formatRelative", () => {
  const now = new Date(2026, 11, 9, 12);
  it("words the gap by calendar day", () => {
    expect(formatRelative(new Date(2026, 11, 9, 1), now)).toBe("today");
    expect(formatRelative(new Date(2026, 11, 8, 23), now)).toBe("yesterday");
    expect(formatRelative(new Date(2026, 11, 7), now)).toBe("2 days ago");
    expect(formatRelative(new Date(2026, 10, 20), now)).toBe("2 weeks ago");
    expect(formatRelative(new Date(2026, 6, 1), now)).toBe("5 months ago");
    expect(formatRelative(new Date(2024, 11, 1), now)).toBe("2 years ago");
  });
});
