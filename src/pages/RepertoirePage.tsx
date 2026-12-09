import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MiniBoard } from "../components/MiniBoard.tsx";
import { DifficultyPill } from "../components/ui/DifficultyPill.tsx";
import { PracticeProgress } from "../components/ui/PracticeProgress.tsx";
import { RepertoireStar } from "../components/ui/RepertoireStar.tsx";
import { SideDot } from "../components/ui/SideDot.tsx";
import { getOpening } from "../data/openings.ts";
import { useProgress, useRepertoire } from "../hooks/useRepertoire.ts";
import { BEGINNER_PICKS } from "../lib/beginnerPicks.ts";
import { keyPositionLabel, titleCase } from "../lib/notation.ts";
import { formatRelative, lastPracticed, nextLineToPractice, practicedCount, type ProgressMap } from "../lib/repertoire.ts";
import type { Opening, Side } from "../types.ts";

const SIDES: readonly Side[] = ["white", "black"];

/** The openings the user has starred, by the color they play, with their practice so far. */
export function RepertoirePage() {
  const repertoire = useRepertoire();
  const progress = useProgress();
  const starred = repertoire.ids.map((id) => getOpening(id)).filter((opening): opening is Opening => !!opening);

  useEffect(() => {
    document.title = "My Repertoire · Chess Openings Cheat Sheet";
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-12">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-4xl leading-tight text-ink">My Repertoire</h1>
          <p className="mt-1 text-sm text-muted">The openings you play, and how much of each you’ve practiced.</p>
        </div>
        <Link to="/library" className="text-sm font-medium text-ink-2 underline-offset-2 hover:text-ink hover:underline">
          Browse the library <span aria-hidden="true">→</span>
        </Link>
      </header>

      {starred.length === 0 ? (
        <EmptyState has={repertoire.has} onToggle={repertoire.toggle} />
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {SIDES.map((side) => {
            const list = starred.filter((opening) => opening.side === side);
            return (
              <section key={side} aria-labelledby={`repertoire-${side}`}>
                <h2 id={`repertoire-${side}`} className="flex items-center gap-2 font-serif text-2xl text-ink">
                  <SideDot side={side} className="h-3 w-3" />
                  As {titleCase(side)}
                  <span className="font-sans text-sm text-muted">{list.length}</span>
                </h2>
                {list.length === 0 ? (
                  <ColumnEmpty side={side} has={repertoire.has} onToggle={repertoire.toggle} />
                ) : (
                  <ul className="mt-3 space-y-3">
                    {list.map((opening) => (
                      <li key={opening.id}>
                        <RepertoireItem opening={opening} progress={progress} onRemove={() => repertoire.toggle(opening.id)} />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function RepertoireItem({ opening, progress, onRemove }: { opening: Opening; progress: ProgressMap; onRemove: () => void }) {
  const { done, total } = practicedCount(progress, opening);
  const last = lastPracticed(progress, opening.id);
  const line = nextLineToPractice(progress, opening);
  return (
    <article className="flex gap-4 rounded-2xl border border-line bg-panel p-4">
      <MiniBoard
        moves={opening.moves}
        ply={opening.keyPositionPly}
        orientation={opening.side}
        label={keyPositionLabel(opening)}
        className="w-24 shrink-0 self-start sm:w-28"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl leading-tight text-ink">
              <Link to={`/opening/${opening.id}`} className="underline-offset-2 hover:underline">
                {opening.name}
              </Link>
            </h3>
            <p className="mt-1 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-muted">{opening.eco}</span>
              <DifficultyPill difficulty={opening.difficulty} />
            </p>
          </div>
          <div className="-mr-1.5 -mt-1.5">
            <RepertoireStar name={opening.name} starred onToggle={onRemove} />
          </div>
        </div>
        <PracticeProgress done={done} total={total} variant="bar" />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted">
            {last ? `Last practiced ${formatRelative(last)}` : "Not practiced yet"}
          </p>
          <Link
            to={`/opening/${opening.id}?mode=practice&line=${line}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-brass px-3.5 py-1.5 text-sm font-medium text-on-brass hover:opacity-90"
          >
            Practice
            <span className="sr-only"> {opening.name}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

interface PicksProps {
  has: (id: string) => boolean;
  onToggle: (id: string) => void;
}

function EmptyState({ has, onToggle }: PicksProps) {
  return (
    <section className="mt-8 max-w-2xl rounded-2xl border border-line bg-panel p-6">
      <h2 className="font-serif text-2xl text-ink">Your repertoire is empty</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">
        Star the openings you want to play, one or two as White and one or two as Black. They’ll gather here with
        your practice progress. Not sure where to start? These are easy and well worth knowing:
      </p>
      <PickList picks={BEGINNER_PICKS} has={has} onToggle={onToggle} />
      <Link
        to="/library"
        className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brass px-4 py-2 text-sm font-medium text-on-brass hover:opacity-90"
      >
        Browse all openings <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}

function ColumnEmpty({ side, has, onToggle }: PicksProps & { side: Side }) {
  return (
    <div className="mt-3 rounded-2xl border border-dashed border-line p-4">
      <p className="text-sm text-ink-2">Nothing to play as {titleCase(side)} yet. A good first pick:</p>
      <PickList picks={BEGINNER_PICKS.filter((opening) => opening.side === side)} has={has} onToggle={onToggle} />
    </div>
  );
}

function PickList({ picks, has, onToggle }: PicksProps & { picks: readonly Opening[] }) {
  return (
    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
      {picks.map((opening) => (
        <li key={opening.id} className="flex items-center justify-between gap-2 rounded-xl border border-line bg-panel-2 py-1 pr-1 pl-3">
          <Link to={`/opening/${opening.id}`} className="inline-flex min-w-0 items-center gap-2 text-sm text-ink hover:underline">
            <SideDot side={opening.side} />
            <span className="truncate">{opening.name}</span>
          </Link>
          <RepertoireStar name={opening.name} starred={has(opening.id)} onToggle={() => onToggle(opening.id)} />
        </li>
      ))}
    </ul>
  );
}
