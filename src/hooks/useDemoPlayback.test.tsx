// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { playbackReducer, INITIAL_PLAYBACK, useDemoPlayback, type DemoPlaybackOptions } from "./useDemoPlayback.ts";

function setup(options: Partial<DemoPlaybackOptions> = {}) {
  return renderHook((props: DemoPlaybackOptions) => useDemoPlayback(props), {
    initialProps: { length: 6, secondsPerMove: 1.5, ...options },
  });
}

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

describe("useDemoPlayback", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance", "setTimeout", "Date"] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts paused at the starting position", () => {
    const { result } = setup();
    expect(result.current.ply).toBe(0);
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.progress).toBe(0);
  });

  it("advances one ply per move at the set speed", () => {
    const { result } = setup({ secondsPerMove: 1.5 });
    act(() => result.current.play());
    expect(result.current.isPlaying).toBe(true);

    advance(1400);
    expect(result.current.ply).toBe(0);
    expect(result.current.progress).toBeGreaterThan(0.85);

    advance(150);
    expect(result.current.ply).toBe(1);

    advance(1500);
    expect(result.current.ply).toBe(2);
    expect(result.current.fraction).toBeCloseTo(2 / 6, 1);
  });

  it("moves faster at a shorter time per move", () => {
    const { result } = setup({ secondsPerMove: 0.75 });
    act(() => result.current.play());
    advance(1550);
    expect(result.current.ply).toBe(2);
  });

  it("snaps a seek to the nearest ply and clamps it to the line", () => {
    const { result } = setup();
    act(() => result.current.seek(2.6));
    expect(result.current.ply).toBe(3);
    act(() => result.current.seek(2.4));
    expect(result.current.ply).toBe(2);
    act(() => result.current.seek(-4));
    expect(result.current.ply).toBe(0);
    act(() => result.current.seek(99));
    expect(result.current.ply).toBe(6);
  });

  it("restarts the progress towards the next ply after a seek", () => {
    const { result } = setup();
    act(() => result.current.play());
    advance(700);
    expect(result.current.progress).toBeGreaterThan(0.3);
    act(() => result.current.seek(4));
    expect(result.current.ply).toBe(4);
    expect(result.current.progress).toBe(0);
    expect(result.current.isPlaying).toBe(true);
  });

  it("steps with next and prev", () => {
    const { result } = setup({ length: 2 });
    act(() => result.current.next());
    expect(result.current.ply).toBe(1);
    act(() => result.current.next());
    act(() => result.current.next());
    expect(result.current.ply).toBe(2);
    act(() => result.current.prev());
    expect(result.current.ply).toBe(1);
  });

  it("stops at the end of the line and enters the end state once", () => {
    const onEnd = vi.fn();
    const { result } = setup({ length: 3, secondsPerMove: 0.5, onEnd });
    act(() => result.current.play());
    advance(2000);
    expect(result.current.ply).toBe(3);
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.ended).toBe(true);
    expect(result.current.fraction).toBe(1);
    expect(onEnd).toHaveBeenCalledTimes(1);

    advance(2000);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it("replays from the start when played at the end", () => {
    const { result } = setup({ length: 2, secondsPerMove: 0.5 });
    act(() => result.current.seek(2));
    act(() => result.current.play());
    expect(result.current.ply).toBe(0);
    expect(result.current.isPlaying).toBe(true);
    expect(result.current.ended).toBe(false);
  });

  it("keeps the current ply and progress when the speed changes mid-move", () => {
    const { result, rerender } = setup({ secondsPerMove: 1.5 });
    act(() => result.current.play());
    advance(2250);
    expect(result.current.ply).toBe(1);
    const progress = result.current.progress;
    expect(progress).toBeGreaterThan(0.45);

    rerender({ length: 6, secondsPerMove: 0.75 });
    expect(result.current.ply).toBe(1);
    expect(result.current.progress).toBeCloseTo(progress, 5);

    // Half a move was left; at the new speed that is 375 ms.
    advance(400);
    expect(result.current.ply).toBe(2);
  });

  it("pauses when it is disabled and goes back to the start on a new line", () => {
    const { result, rerender } = setup({ resetKey: "a" });
    act(() => result.current.play());
    advance(1600);
    rerender({ length: 6, secondsPerMove: 1.5, resetKey: "a", enabled: false });
    expect(result.current.isPlaying).toBe(false);
    expect(result.current.ply).toBe(1);

    rerender({ length: 8, secondsPerMove: 1.5, resetKey: "b", enabled: true });
    expect(result.current.ply).toBe(0);
    expect(result.current.isPlaying).toBe(false);
  });

  it("pauses when the tab is hidden", () => {
    const { result } = setup();
    act(() => result.current.play());
    Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(result.current.isPlaying).toBe(false);
    Object.defineProperty(document, "hidden", { configurable: true, get: () => false });
  });
});

describe("playbackReducer", () => {
  it("ignores ticks while paused", () => {
    const next = playbackReducer(INITIAL_PLAYBACK, { type: "tick", elapsedMs: 5000, secondsPerMove: 1, length: 4 });
    expect(next).toBe(INITIAL_PLAYBACK);
  });
});
