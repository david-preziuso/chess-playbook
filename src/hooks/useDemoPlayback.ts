import { useCallback, useEffect, useReducer, useRef, useState } from "react";

/**
 * Playback state for the opening demo, treated like a video: `ply` is the
 * position on the board and `progress` (0–1) is how far playback has run
 * towards the next ply. One requestAnimationFrame loop drives both, so the
 * timeline and the board never disagree.
 */
export interface PlaybackState {
  ply: number;
  progress: number;
  isPlaying: boolean;
  /** True once playback ran to the end of the line by itself. Cleared by any seek or play. */
  ended: boolean;
}

export type PlaybackAction =
  | { type: "play"; length: number }
  | { type: "pause" }
  | { type: "seek"; ply: number; length: number }
  | { type: "tick"; elapsedMs: number; secondsPerMove: number; length: number }
  | { type: "reset" };

export const INITIAL_PLAYBACK: PlaybackState = { ply: 0, progress: 0, isPlaying: false, ended: false };

/** Longest frame gap counted: a stalled tab should not skip several moves at once. */
const MAX_FRAME_MS = 500;

export function snapPly(value: number, length: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(length, Math.round(value)));
}

export function playbackReducer(state: PlaybackState, action: PlaybackAction): PlaybackState {
  switch (action.type) {
    case "play": {
      if (action.length <= 0) return state;
      const restart = state.ply >= action.length;
      return { ply: restart ? 0 : state.ply, progress: restart ? 0 : state.progress, isPlaying: true, ended: false };
    }
    case "pause":
      return state.isPlaying ? { ...state, isPlaying: false } : state;
    case "seek": {
      const ply = snapPly(action.ply, action.length);
      const atEnd = ply >= action.length;
      return { ply, progress: 0, isPlaying: state.isPlaying && !atEnd, ended: false };
    }
    case "tick": {
      if (!state.isPlaying) return state;
      const elapsed = Math.min(Math.max(0, action.elapsedMs), MAX_FRAME_MS);
      const duration = Math.max(1, action.secondsPerMove * 1000);
      let progress = state.progress + elapsed / duration;
      let ply = state.ply;
      while (progress >= 1 && ply < action.length) {
        progress -= 1;
        ply += 1;
      }
      if (ply >= action.length) {
        return { ply: action.length, progress: 0, isPlaying: false, ended: true };
      }
      return { ...state, ply, progress };
    }
    case "reset":
      return INITIAL_PLAYBACK;
  }
}

export interface DemoPlaybackOptions {
  /** Number of plies in the line. */
  length: number;
  secondsPerMove: number;
  /** When false, playback pauses and stays paused (Practice mode). */
  enabled?: boolean;
  /** Changing this returns to the start, paused: a new line or a new opening. */
  resetKey?: string;
  /** Called once when playback runs to the end of the line. */
  onEnd?: () => void;
}

export interface DemoPlayback extends PlaybackState {
  length: number;
  /** Overall position, 0–1, including the progress towards the next ply. */
  fraction: number;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  /** Jump to a ply. Fractional values snap to the nearest ply. */
  seek: (ply: number) => void;
  next: () => void;
  prev: () => void;
}

export function useDemoPlayback({
  length,
  secondsPerMove,
  enabled = true,
  resetKey = "",
  onEnd,
}: DemoPlaybackOptions): DemoPlayback {
  const [state, dispatch] = useReducer(playbackReducer, INITIAL_PLAYBACK);
  const [trackedKey, setTrackedKey] = useState(resetKey);
  if (trackedKey !== resetKey) {
    setTrackedKey(resetKey);
    dispatch({ type: "reset" });
  }

  const secondsRef = useRef(secondsPerMove);
  const onEndRef = useRef(onEnd);
  useEffect(() => {
    secondsRef.current = secondsPerMove;
    onEndRef.current = onEnd;
  });

  const running = enabled && state.isPlaying;

  useEffect(() => {
    if (!enabled) dispatch({ type: "pause" });
  }, [enabled]);

  // The loop reads the speed through a ref, so a speed change mid-move keeps
  // the ply and the progress already made towards the next one.
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step() {
      const now = performance.now();
      dispatch({ type: "tick", elapsedMs: now - last, secondsPerMove: secondsRef.current, length });
      last = now;
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, length]);

  useEffect(() => {
    if (state.ended) onEndRef.current?.();
  }, [state.ended]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) dispatch({ type: "pause" });
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const play = useCallback(() => {
    if (enabled) dispatch({ type: "play", length });
  }, [enabled, length]);
  const pause = useCallback(() => dispatch({ type: "pause" }), []);
  const toggle = useCallback(() => {
    if (state.isPlaying) dispatch({ type: "pause" });
    else if (enabled) dispatch({ type: "play", length });
  }, [state.isPlaying, enabled, length]);
  const seek = useCallback((ply: number) => dispatch({ type: "seek", ply, length }), [length]);
  const next = useCallback(() => {
    if (state.ply < length) dispatch({ type: "seek", ply: state.ply + 1, length });
  }, [state.ply, length]);
  const prev = useCallback(() => {
    if (state.ply > 0) dispatch({ type: "seek", ply: state.ply - 1, length });
  }, [state.ply, length]);

  const fraction = length > 0 ? Math.min(1, (state.ply + state.progress) / length) : 0;

  return { ...state, isPlaying: running, length, fraction, play, pause, toggle, seek, next, prev };
}
