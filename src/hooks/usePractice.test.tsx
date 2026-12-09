// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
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
});
