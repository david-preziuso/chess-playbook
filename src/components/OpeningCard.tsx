import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cx } from "../lib/cx.ts";
import { keyPositionLabel, titleCase } from "../lib/notation.ts";
import { summaryLead } from "../lib/summaryLead.ts";
import type { Opening } from "../types.ts";
import { MiniBoard } from "./MiniBoard.tsx";
import { MoveLine } from "./MoveLine.tsx";
import { DifficultyPill } from "./ui/DifficultyPill.tsx";
import { Pill } from "./ui/Pill.tsx";
import { PopularityLabel } from "./ui/PopularityLabel.tsx";
import { SideDot } from "./ui/SideDot.tsx";
import { SidePill } from "./ui/SidePill.tsx";

interface OpeningCardProps {
  opening: Opening;
  /** A control in the card's top corner, above the card link (the repertoire star). */
  action?: ReactNode;
  /** The right end of the footer: practice progress. */
  progress?: ReactNode;
}

/**
 * A Library card. Its four bands (board and header, moves, idea, footer) sit
 * on the rows of the section grid (subgrid), so every card in a row has the
 * same height and its bands line up with its neighbors'. The whole card is
 * one link to the opening.
 */
export function OpeningCard({ opening, action, progress }: OpeningCardProps) {
  const [hovered, setHovered] = useState(false);
  const ideas = opening.keyIdeas.slice(0, 2);

  return (
    <article
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      className={cx(
        "group relative row-span-4 grid grid-rows-subgrid gap-y-3 rounded-2xl border border-line bg-panel p-4 shadow-sm",
        "transition duration-150 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-md",
        "has-[a:focus-visible]:border-focus has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-focus",
      )}
    >
      <div className="grid grid-cols-[minmax(0,45%)_minmax(0,1fr)] gap-3.5">
        <MiniBoard
          moves={opening.moves}
          ply={opening.keyPositionPly}
          orientation={opening.side}
          playing={hovered}
          coordinates
          label={keyPositionLabel(opening)}
        />
        <div className="flex min-w-0 flex-col">
          <div className="flex items-start justify-between gap-2">
            <span className="pt-0.5 font-mono text-xs text-muted" title="ECO code: this opening’s catalogue number">
              {opening.eco}
            </span>
            {action ? <div className="relative z-10 -mr-1.5 -mt-1.5">{action}</div> : null}
          </div>
          <h3 className="mt-1 font-serif text-xl leading-tight text-balance text-ink">
            <Link
              to={`/opening/${opening.id}`}
              className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
            >
              {opening.name}
            </Link>
          </h3>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2.5">
            <SidePill side={opening.side} />
            <Pill>{titleCase(opening.style)}</Pill>
            <DifficultyPill difficulty={opening.difficulty} />
          </div>
        </div>
      </div>

      <MoveLine moves={opening.moves} highlightIndex={opening.keyPositionPly - 1} className="text-xs text-ink-2" />

      <div className="text-sm leading-snug text-ink-2">
        <p className="line-clamp-2">
          <span className="font-semibold text-ink">The idea: </span>
          {summaryLead(opening.summary)}
        </p>
        {ideas.length > 0 ? (
          <ul className="mt-2 space-y-1 text-[13px] text-ink-2">
            {ideas.map((idea) => (
              <li key={idea} className="flex gap-2">
                <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-muted" />
                <span className="line-clamp-2">{idea}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-line pt-3">
        <PopularityLabel openingId={opening.id} />
        {progress}
      </footer>
    </article>
  );
}

interface OpeningRowProps {
  opening: Opening;
  active?: boolean;
  onNavigate?: () => void;
  /** The right end of the second line, e.g. practice progress. */
  detail?: ReactNode;
}

/** A compact one-opening row, for the opening page's sidebar. */
export function OpeningRow({ opening, active = false, onNavigate, detail }: OpeningRowProps) {
  return (
    <Link
      to={`/opening/${opening.id}`}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cx(
        "block rounded-lg border px-3 py-2 transition-colors",
        active ? "border-brass bg-brass-soft" : "border-transparent hover:border-line hover:bg-panel-2",
      )}
    >
      <span className="flex items-baseline justify-between gap-2">
        <span className="font-medium text-ink">{opening.name}</span>
        <span className="font-mono text-[11px] text-muted">{opening.eco}</span>
      </span>
      <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <SideDot side={opening.side} />
          {titleCase(opening.side)}
        </span>
        <DifficultyPill difficulty={opening.difficulty} />
        {detail ? <span className="ml-auto">{detail}</span> : null}
      </span>
    </Link>
  );
}
