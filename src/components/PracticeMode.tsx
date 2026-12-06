import { completedUserMoves, titleCase } from "../lib/notation.ts";
import type { PracticeScore } from "../lib/storage.ts";
import type { Side } from "../types.ts";

interface PracticeModeProps {
  side: Side;
  ply: number;
  waiting: boolean;
  done: boolean;
  note: string | null;
  correct: number;
  total: number;
  saved: PracticeScore | null;
  hintVisible: boolean;
  onHint: () => void;
  onRestart: () => void;
}

export function PracticeMode({
  side,
  ply,
  waiting,
  done,
  note,
  correct,
  total,
  saved,
  hintVisible,
  onHint,
  onRestart,
}: PracticeModeProps) {
  const played = completedUserMoves(ply, side);
  const status = done
    ? `${correct} of ${total} correct on the first try.`
    : waiting
      ? (note ?? "Your turn. Play the next move of the line.")
      : "Your opponent replies…";

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-brass-soft px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-brass">
          You play {titleCase(side)}
        </span>
        {!done ? (
          <span className="text-xs text-muted">
            {correct} first-try · {played} of {total} played
          </span>
        ) : null}
      </div>
      <p className={done ? "font-serif text-2xl leading-tight text-ink" : "text-sm leading-relaxed text-ink"}>
        {status}
      </p>
      {done && saved && saved.attempts > 1 ? (
        <p className="text-sm text-muted">
          Best on this line: {saved.bestCorrect}/{saved.bestTotal}. Kept on this device.
        </p>
      ) : null}
      {done && saved && saved.attempts === 1 ? (
        <p className="text-sm text-muted">Score kept on this device.</p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onHint}
          disabled={!waiting || hintVisible}
          className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm font-medium text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          {hintVisible ? "Hint shown" : "Hint"}
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="rounded-full border border-brass bg-brass px-3 py-1.5 text-sm font-medium text-on-brass"
        >
          {done ? "Practice again" : "Start over"}
        </button>
      </div>
    </div>
  );
}
