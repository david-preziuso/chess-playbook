import { useEffect, useState } from "react";
import { PlayIcon, ReplayIcon } from "./icons.tsx";

export const NEXT_COUNTDOWN_MS = 5000;

interface EndScreenProps {
  lineName: string;
  nextName: string | null;
  autoplayNext: boolean;
  onAutoplayNextChange: (on: boolean) => void;
  onReplay: () => void;
  onPractice: () => void;
  /** `byUser` is true for a click, false when the countdown runs out. */
  onNext: (byUser: boolean) => void;
  /** False after an automatic step, so a page left open doesn't cycle through every opening. */
  countdown: boolean;
}

const RING_RADIUS = 21;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

/**
 * Shown when a line plays to the end: replay it, practise it, or go on to the
 * next opening, which starts by itself after a short countdown unless cancelled.
 */
export function EndScreen({
  lineName,
  nextName,
  autoplayNext,
  onAutoplayNextChange,
  onReplay,
  onPractice,
  onNext,
  countdown,
}: EndScreenProps) {
  const [cancelled, setCancelled] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(NEXT_COUNTDOWN_MS / 1000);
  // The countdown only runs while the tab is in view, and starts over when it comes back.
  const [hidden, setHidden] = useState(() => typeof document !== "undefined" && document.hidden);
  const counting = Boolean(nextName) && countdown && autoplayNext && !cancelled && !hidden;

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!counting) return;
    setSecondsLeft(NEXT_COUNTDOWN_MS / 1000);
    const started = Date.now();
    const timer = window.setTimeout(() => onNext(false), NEXT_COUNTDOWN_MS);
    const ticker = window.setInterval(() => {
      setSecondsLeft(Math.max(1, Math.ceil((NEXT_COUNTDOWN_MS - (Date.now() - started)) / 1000)));
    }, 250);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCancelled(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(ticker);
      window.removeEventListener("keydown", onKey);
    };
  }, [counting, onNext]);

  return (
    <div className="player-fade absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-black/70 px-4 pb-20 text-center backdrop-blur-[1.5px]">
      <div aria-live="polite">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-player-accent">Line complete</p>
        <p className="mt-1 font-serif text-xl leading-tight text-white @md:text-2xl">{lineName}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-sm font-medium text-white hover:bg-white/20"
        >
          <ReplayIcon /> Replay
        </button>
        <button
          type="button"
          onClick={onPractice}
          className="rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-sm font-medium text-white hover:bg-white/20"
        >
          Practice this line
        </button>
      </div>
      {nextName ? (
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => onNext(true)}
            className="group inline-flex items-center gap-3 rounded-full bg-player-accent py-1.5 pl-1.5 pr-4 text-left text-sm font-semibold text-player-ink shadow-lg shadow-black/40 hover:brightness-110"
          >
            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-player-ink/15">
              {counting ? (
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="24" r={RING_RADIUS} fill="none" stroke="currentColor" strokeOpacity={0.2} strokeWidth="3" />
                  <circle
                    className="countdown-ring"
                    cx="24"
                    cy="24"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={RING_LENGTH}
                    style={{
                      animationDuration: `${NEXT_COUNTDOWN_MS}ms`,
                      ["--ring-length" as string]: `${RING_LENGTH}`,
                    }}
                  />
                </svg>
              ) : null}
              <PlayIcon className="text-lg" />
            </span>
            <span>
              <span className="block text-[0.68rem] font-medium uppercase tracking-[0.14em] opacity-75">
                {counting ? `Up next in ${secondsLeft}s` : "Up next"}
              </span>
              Next: {nextName}
            </span>
          </button>
          <div className="flex items-center gap-3 text-xs text-white/75">
            {counting ? (
              <button type="button" onClick={() => setCancelled(true)} className="underline underline-offset-2 hover:text-white">
                Cancel
              </button>
            ) : null}
            {countdown ? (
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={autoplayNext}
                  onChange={(event) => onAutoplayNextChange(event.target.checked)}
                  className="accent-player-accent"
                />
                Autoplay next opening
              </label>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
