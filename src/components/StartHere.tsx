import { useState } from "react";
import { openings } from "../data/openings.ts";
import { readStartHidden, writeStartHidden } from "../lib/storage.ts";
import { OpeningCard } from "./OpeningCard.tsx";

const BEGINNER = openings.filter((opening) => opening.difficulty === "beginner");
const GROUPS = [
  { label: "As White", openings: BEGINNER.filter((opening) => opening.side === "white") },
  { label: "As Black", openings: BEGINNER.filter((opening) => opening.side === "black") },
].filter((group) => group.openings.length > 0);

/** A first stop for new players: the beginner openings, one pick per color, and what to do with them. */
export function StartHere() {
  const [hidden, setHidden] = useState(readStartHidden);
  if (hidden || GROUPS.length === 0) return null;

  return (
    <section
      aria-labelledby="start-here-title"
      className="no-print mt-4 grid gap-4 rounded-2xl border border-line bg-panel p-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6 md:p-5"
    >
      <div>
        <h2 id="start-here-title" className="font-serif text-2xl leading-tight text-balance text-ink">
          New to openings? Start here.
        </h2>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink/90">
          These are the easiest openings in the library. Pick one to play as White and one to play as Black. On each
          opening's page, watch the line first, then switch to Practice and play your side's moves yourself.
        </p>
        <button
          type="button"
          onClick={() => {
            writeStartHidden(true);
            setHidden(true);
          }}
          className="mt-3 text-xs font-medium text-muted underline-offset-2 hover:text-ink hover:underline"
        >
          Hide this
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {GROUPS.map((group) => (
          <div key={group.label}>
            <h3 className="px-3 text-xs font-medium text-muted">{group.label}</h3>
            <ul className="mt-1 space-y-1">
              {group.openings.map((opening) => (
                <li key={opening.id}>
                  <OpeningCard opening={opening} layout="row" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
