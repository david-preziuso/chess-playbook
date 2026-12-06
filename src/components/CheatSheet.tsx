import { difficultyTone } from "../lib/difficulty.ts";
import { groupOpenings } from "../lib/filterOpenings.ts";
import { positionAt } from "../lib/line.ts";
import { formatMoves, titleCase } from "../lib/notation.ts";
import { formatShare, usageOf } from "../lib/usage.ts";
import type { Opening } from "../types.ts";
import { Board } from "./Board.tsx";
import { DifficultyMark } from "./DifficultyMark.tsx";

export function CheatSheet({ openings }: { openings: readonly Opening[] }) {
  const groups = groupOpenings(openings);
  if (groups.length === 0) {
    return <p className="text-sm text-muted">Nothing matches those filters.</p>;
  }
  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.id}>
          <h2 className="mb-3 font-serif text-2xl text-ink">{group.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {group.openings.map((opening) => {
              const position = positionAt(opening.moves, opening.moves.length);
              return (
                <article
                  key={opening.id}
                  className={`cheat-card flex gap-3 rounded-xl border border-line border-l-4 bg-panel p-3 ${difficultyTone[opening.difficulty].edge}`}
                >
                  <div className="w-[118px] shrink-0">
                    <Board
                      fen={position.fen}
                      orientation={opening.side}
                      boardId={`sheet-${opening.id}`}
                      lastMove={position.last}
                      animate={false}
                      showNotation={false}
                      framed={false}
                      label={`${opening.name} final position`}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg leading-tight text-ink">{opening.name}</h3>
                      <span className="shrink-0 font-mono text-xs text-brass">{opening.eco}</span>
                    </div>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted">
                      {titleCase(opening.side)} · {titleCase(opening.style)} · {formatShare(usageOf(opening.id))} of master games
                    </p>
                    <div className="mt-1.5">
                      <DifficultyMark difficulty={opening.difficulty} />
                    </div>
                    <p className="mt-2 font-mono text-[11px] leading-relaxed text-ink">{formatMoves(opening.moves)}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-snug text-ink">
                      {opening.keyIdeas.slice(0, 2).map((idea) => (
                        <li key={idea}>{idea}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
