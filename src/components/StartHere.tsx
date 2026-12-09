import { Link } from "react-router-dom";
import { BEGINNER_PICKS } from "../lib/beginnerPicks.ts";
import type { Opening } from "../types.ts";
import { SideDot } from "./ui/SideDot.tsx";

interface StartHereProps {
  onDismiss: () => void;
}

/** A slim banner for new players: two easy openings per color, one click each. */
export function StartHere({ onDismiss }: StartHereProps) {
  return (
    <section
      aria-label="Beginner picks"
      className="no-print mt-4 flex items-start gap-3 rounded-xl border border-line bg-panel px-4 py-3"
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-sm text-ink-2">
          <span className="font-medium text-ink">New to openings?</span> Try one as White and one as Black:
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {BEGINNER_PICKS.map((opening) => (
            <li key={opening.id}>
              <PickChip opening={opening} />
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss beginner picks"
        title="Dismiss"
        className="-mr-1.5 -mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-lg leading-none text-muted hover:bg-panel-2 hover:text-ink"
      >
        <span aria-hidden="true">×</span>
      </button>
    </section>
  );
}

export function PickChip({ opening }: { opening: Opening }) {
  return (
    <Link
      to={`/opening/${opening.id}`}
      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel-2 px-2.5 py-1 text-sm text-ink hover:border-line-strong"
    >
      <SideDot side={opening.side} />
      {opening.name}
    </Link>
  );
}
