import { useCallback, useEffect, useState } from "react";
import { readSpeed, writeSpeed } from "../lib/storage.ts";

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export function usePlayback(moves: readonly string[], enabled: boolean) {
  const [ply, setPly] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeedState] = useState(() => readSpeed());
  const signature = moves.join(" ");
  const [trackedLine, setTrackedLine] = useState(signature);

  if (trackedLine !== signature) {
    setTrackedLine(signature);
    setPly(0);
    setPlaying(false);
  } else if (!enabled && playing) {
    setPlaying(false);
  }

  useEffect(() => {
    if (!enabled || !playing || ply >= moves.length) return;
    const id = window.setTimeout(() => {
      setPly((current) => Math.min(moves.length, current + 1));
      if (ply + 1 >= moves.length) setPlaying(false);
    }, speed * 1000);
    return () => window.clearTimeout(id);
  }, [enabled, playing, ply, speed, moves]);

  const setSpeed = useCallback((value: number) => {
    const next = Math.min(3, Math.max(0.5, Math.round(value * 10) / 10));
    setSpeedState(next);
    writeSpeed(next);
  }, []);

  const playPause = useCallback(() => {
    if (!playing && ply >= moves.length) {
      setPly(0);
      setPlaying(true);
      return;
    }
    setPlaying((on) => !on);
  }, [playing, ply, moves.length]);

  const back = useCallback(() => {
    setPlaying(false);
    setPly((current) => Math.max(0, current - 1));
  }, []);

  const forward = useCallback(() => {
    setPlaying(false);
    setPly((current) => Math.min(moves.length, current + 1));
  }, [moves.length]);

  const reset = useCallback(() => {
    setPlaying(false);
    setPly(0);
  }, []);

  const end = useCallback(() => {
    setPlaying(false);
    setPly(moves.length);
  }, [moves.length]);

  const jump = useCallback(
    (next: number) => {
      setPlaying(false);
      setPly(Math.max(0, Math.min(moves.length, next)));
    },
    [moves.length],
  );

  useEffect(() => {
    if (!enabled) return;
    const onKey = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        back();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        forward();
      } else if (event.key === " ") {
        if (event.target instanceof HTMLElement && event.target.tagName === "BUTTON") return;
        event.preventDefault();
        playPause();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled, back, forward, playPause]);

  return { ply, playing, speed, setSpeed, playPause, back, forward, reset, end, jump };
}
