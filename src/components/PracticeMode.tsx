import { completedUserMoves, titleCase } from "../lib/notation.ts";
import type { PracticeScore } from "../lib/storage.ts";
import type { Side, StudyLine } from "../types.ts";

interface PracticeModeProps {
  side: Side;
  ply: number;
  waiting: boolean;
  done: boolean;
  note: string | null;
  alternative: StudyLine | null;
  onSwitch: (id: string) => void;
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
  alternative,
  onSwitch,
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
        <span className="label rounded-full bg-panel-2 px-3 py-1 text-ink">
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
        {alternative && waiting ? (
          <button
            type="button"
            onClick={() => onSwitch(alternative.id)}
            className="rounded-full border border-brass bg-brass-soft px-3 py-1.5 text-sm font-medium text-ink"
          >
            Start {alternative.name} from move one
          </button>
        ) : null}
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
