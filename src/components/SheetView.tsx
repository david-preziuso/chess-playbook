import { Link } from "react-router-dom";
import { familySectionId } from "../data/categories.ts";
import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import type { FamilyGroups } from "../lib/filterOpenings.ts";
import { keyPositionLabel, titleCase } from "../lib/notation.ts";
import type { Opening } from "../types.ts";
import { MiniBoard } from "./MiniBoard.tsx";
import { MovePairs } from "./MovePairs.tsx";

interface SheetViewProps {
  families: FamilyGroups;
  /** Openings that will print. Anything else is hidden on paper and dimmed on screen while picks are active. */
  printed: ReadonlySet<string>;
  picking: boolean;
  picks: ReadonlySet<string>;
  onTogglePick: (id: string) => void;
}

/** The compact, printable view of the library: every opening's key position, first moves, two ideas and its main trap. */
export function SheetView({ families, printed, picking, picks, onTogglePick }: SheetViewProps) {
  return (
    <div className="space-y-6 print:space-y-[3mm]">
      {families
        .filter((family) => family.count > 0)
        .map((family) => {
          const familyPrints = family.groups.some((group) => group.openings.some((opening) => printed.has(opening.id)));
          return (
            <section
              key={family.id}
              id={familySectionId(family.id)}
              className={cx("scroll-mt-32", familyPrints ? undefined : "print:hidden")}
            >
              <h2 className="font-serif text-2xl text-ink print:text-[14pt]">{family.title}</h2>
              {family.groups.map((group) => (
                <div
                  key={group.id}
                  className={cx(
                    "mt-2 print:mt-[1.5mm]",
                    group.openings.some((opening) => printed.has(opening.id)) ? undefined : "print:hidden",
                  )}
                >
                  <h3 className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted print:mb-[1.5mm] print:break-after-avoid print:text-[7pt]">
                    {group.shortTitle}
                  </h3>
                  <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 print:grid-cols-2 print:gap-[3mm]">
                    {group.openings.map((opening) => (
                      <SheetCard
                        key={opening.id}
                        opening={opening}
                        prints={printed.has(opening.id)}
                        picked={picks.has(opening.id)}
                        dimmed={picking && !picks.has(opening.id)}
                        onTogglePick={() => onTogglePick(opening.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </section>
          );
        })}
    </div>
  );
}

function SheetCard({
  opening,
  prints,
  picked,
  dimmed,
  onTogglePick,
}: {
  opening: Opening;
  prints: boolean;
  picked: boolean;
  dimmed: boolean;
  onTogglePick: () => void;
}) {
  const trap = opening.traps?.[0];
  return (
    <article
      className={cx(
        "cheat-card group relative flex flex-col rounded-xl border border-line border-l-4 bg-panel p-2.5 transition",
        "hover:border-y-brass hover:border-r-brass",
        "print:rounded-[2mm] print:p-[2.5mm] print:opacity-100",
        difficultyTone[opening.difficulty].edge,
        picked ? "ring-1 ring-brass print:ring-0" : undefined,
        dimmed ? "opacity-55 hover:opacity-100" : undefined,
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
        <span className="mt-0.5 shrink-0 font-mono text-[11px] text-brass print:text-[8pt]">{opening.eco}</span>
        <label
          className="no-print relative z-10 -my-0.5 inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-line px-1.5 py-0.5 text-[10px] font-medium text-muted hover:border-brass hover:text-ink has-[:checked]:border-brass has-[:checked]:bg-brass-soft has-[:checked]:text-ink"
          title={picked ? "Remove from the printed sheet" : "Put on the printed sheet"}
        >
          <input
            type="checkbox"
            checked={picked}
            onChange={onTogglePick}
            className="h-3 w-3 accent-[var(--accent)]"
            aria-label={`Print ${opening.name}`}
          />
          Print
        </label>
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
          <p className="flex flex-wrap items-center gap-x-1.5 text-[10px] uppercase tracking-[0.1em] text-muted print:text-[6.5pt]">
            <span>{titleCase(opening.side)}</span>
            <span aria-hidden="true">·</span>
            <span>{titleCase(opening.style)}</span>
            <span aria-hidden="true">·</span>
            <span className={difficultyTone[opening.difficulty].text}>{titleCase(opening.difficulty)}</span>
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
}
