// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { openings, studyLines } from "../data/openings.ts";
import { peekMove } from "../lib/line.ts";
import { readProgress } from "../lib/storage.ts";
import { usePractice } from "./usePractice.ts";
import { KNOWN_LINES } from "./useRepertoire.ts";

// The Italian's opening moves, practiced as White: e4, Nf3 and Bc4 are White's.
const MOVES = ["e4", "e5", "Nf3", "Nc6", "Bc4"];

function setup() {
  return renderHook(() => usePractice("italian-game", "main", "Main line", MOVES, "white", true));
}

function play(result: ReturnType<typeof setup>["result"]) {
  const move = peekMove(MOVES, result.current.ply);
  if (!move) throw new Error("No book move here.");
  act(() => {
    result.current.onDrop(move.from, move.to);
  });
}

function opponentReplies() {
  act(() => {
    vi.advanceTimersByTime(500);
  });
}

describe("usePractice progress", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("records the line as practiced when every move is right first time", () => {
    const { result } = setup();
    play(result);
    opponentReplies();
    play(result);
    opponentReplies();
    play(result);
    expect(result.current.done).toBe(true);
    expect(Object.keys(readProgress(KNOWN_LINES)["italian-game"] ?? {})).toEqual(["main"]);
  });

  it("doesn't record it after a wrong move", () => {
    const { result } = setup();
    act(() => {
      result.current.onDrop("d2", "d4");
    });
    play(result);
    opponentReplies();
    play(result);
    opponentReplies();
    play(result);
    expect(result.current.done).toBe(true);
    expect(readProgress(KNOWN_LINES)).toEqual({});
  });

  it("recognizes the Evans Gambit without crediting the selected line", () => {
    const lines = studyLines(openings.find((opening) => opening.id === "italian-game")!);
    const { result, rerender } = renderHook((index: number) => {
      const line = lines[index];
      return usePractice("italian-game", line.id, line.name, line.moves, "white", true, lines);
    }, { initialProps: 0 });
    for (const [from, to] of [["e2", "e4"], ["g1", "f3"], ["f1", "c4"]]) {
      act(() => { result.current.onDrop(from, to); });
      opponentReplies();
    }
    act(() => { result.current.onDrop("b2", "b4"); });
    expect(result.current.alternative?.name).toBe("Evans Gambit");
    expect(result.current.ply).toBe(6);
    expect(result.current.correct).toBe(3);
    expect(result.current.wrongTick).toBe(0);
    rerender(lines.findIndex((line) => line.id === result.current.alternative?.id));
    expect(result.current.ply).toBe(0);
    expect(result.current.correct).toBe(0);
    expect(result.current.alternative).toBeNull();
    expect(readProgress(KNOWN_LINES)).toEqual({});
  });
});
