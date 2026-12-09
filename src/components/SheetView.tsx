import { memo } from "react";
import { Link } from "react-router-dom";
import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import type { FamilyGroups } from "../lib/filterOpenings.ts";
import { keyPositionLabel, titleCase } from "../lib/notation.ts";
import type { Opening } from "../types.ts";
import { FamilySections } from "./FamilySections.tsx";
import { MiniBoard } from "./MiniBoard.tsx";
import { MovePairs } from "./MovePairs.tsx";

interface SheetViewProps {
  families: FamilyGroups;
  /** Openings that will print. Anything else is left off the paper. */
  printed: ReadonlySet<string>;
}

/**
 * The printed cheat sheet: every printed opening's key position, first
 * moves, two ideas and its main trap. On screen the Sheet view is a table
 * (SheetTable); these cards are what goes on paper.
 */
export function SheetView({ families, printed }: SheetViewProps) {
  return (
    <FamilySections
      families={families}
      variant="sheet"
      printed={printed}
      renderCard={(opening) => (
        <SheetCard key={opening.id} opening={opening} prints={printed.has(opening.id)} />
      )}
    />
  );
}

const SheetCard = memo(function SheetCard({
  opening,
  prints,
}: {
  opening: Opening;
  /** False only when other openings are picked: the card is left off the paper. */
  prints: boolean;
}) {
  const trap = opening.traps?.[0];
  return (
    <article
      className={cx(
        "cheat-card group relative flex flex-col rounded-xl border border-line bg-panel p-2.5 transition",
        "hover:border-line-strong",
        "print:rounded-[2mm] print:p-[2.5mm] print:opacity-100",
        prints ? undefined : "print:hidden",
      )}
    >
      <header className="flex items-start gap-2">
        <h4 className="min-w-0 flex-1 font-serif text-base leading-tight text-ink group-hover:text-brass print:text-[11pt]">
          <Link
            to={`/opening/${opening.id}`}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-brass"
          >
            {opening.name}
          </Link>
        </h4>
        <span className="mt-0.5 shrink-0 font-mono text-[11px] text-muted print:text-[8pt]">{opening.eco}</span>
      </header>

      <div className="mt-1.5 grid grid-cols-[88px_minmax(0,1fr)] gap-x-2.5 print:grid-cols-[28mm_minmax(0,1fr)] print:gap-x-[2.5mm]">
        <MiniBoard
          moves={opening.moves}
          ply={opening.keyPositionPly}
          orientation={opening.side}
          label={keyPositionLabel(opening)}
          className="self-start"
        />
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-1.5 text-[11px] text-muted print:text-[7pt]">
            <span>{titleCase(opening.side)}</span>
            <span aria-hidden="true">·</span>
            <span>{titleCase(opening.style)}</span>
            <span aria-hidden="true">·</span>
            <span className={cx("font-medium", difficultyTone[opening.difficulty].text)}>
              {titleCase(opening.difficulty)}
            </span>
          </p>
          <MovePairs moves={opening.moves} limit={6} className="mt-1 text-[10.5px] text-ink print:text-[7.5pt]" />
        </div>
      </div>

      <ul className="mt-1.5 list-disc space-y-0.5 pl-3.5 text-[11px] leading-snug text-ink print:mt-[1mm] print:text-[7.5pt]">
        {opening.keyIdeas.slice(0, 2).map((idea) => (
          <li key={idea}>{idea}</li>
        ))}
      </ul>

      {trap ? (
        <p
          className="mt-1.5 text-[11px] leading-snug text-ink/80 print:mt-[1mm] print:text-[7pt]"
          title={trap.description}
        >
          <span className="font-medium text-danger">Trap · {trap.name}:</span> {trap.short}
        </p>
      ) : null}
    </article>
  );
});
