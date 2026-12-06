import { familySectionId } from "../data/categories.ts";
import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import type { FamilyGroups } from "../lib/filterOpenings.ts";
import { keyPositionLabel, titleCase } from "../lib/notation.ts";
import { formatApproxShare, usageOf } from "../lib/usage.ts";
import type { Opening } from "../types.ts";
import { DifficultyMark } from "./DifficultyMark.tsx";
import { MiniBoard } from "./MiniBoard.tsx";
import { MovePairs } from "./MovePairs.tsx";

export function CheatSheet({ families }: { families: FamilyGroups }) {
  const visible = families.filter((family) => family.count > 0);
  if (visible.length === 0) {
    return <p className="mt-6 text-sm text-muted">Nothing matches those filters.</p>;
  }
  return (
    <div className="space-y-6 print:space-y-[3mm]">
      {visible.map((family) => (
        <section key={family.id} id={familySectionId(family.id)} className="scroll-mt-32">
          <h2 className="font-serif text-2xl text-ink print:text-[14pt]">{family.title}</h2>
          {family.groups.map((group) => (
            <div key={group.id} className="mt-2 print:mt-[1.5mm]">
              <h3 className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted print:mb-[1.5mm] print:break-after-avoid print:text-[7pt]">
                {group.title}
              </h3>
              <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 print:grid-cols-2 print:gap-[3mm]">
                {group.openings.map((opening) => (
                  <CheatCard key={opening.id} opening={opening} />
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

function CheatCard({ opening }: { opening: Opening }) {
  return (
    <article
      className={cx(
        "cheat-card grid grid-cols-[128px_minmax(0,1fr)] gap-x-3 gap-y-1.5 rounded-xl border border-line border-l-4 bg-panel p-2.5",
        "print:grid-cols-[40mm_minmax(0,1fr)] print:gap-x-[3mm] print:gap-y-[1.5mm] print:rounded-[2mm] print:p-[2.5mm]",
        difficultyTone[opening.difficulty].edge,
      )}
    >
      <MiniBoard
        moves={opening.moves}
        ply={opening.keyPositionPly}
        orientation={opening.side}
        label={keyPositionLabel(opening)}
        className="row-span-2 self-start print:row-span-1"
      />
      <header className="min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-base leading-tight text-ink print:text-[11pt]">{opening.name}</h4>
          <span className="shrink-0 font-mono text-[11px] text-brass print:text-[8pt]">{opening.eco}</span>
        </div>
        <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[10px] uppercase tracking-[0.1em] text-muted print:text-[6.5pt]">
          <span>{titleCase(opening.side)}</span>
          <span aria-hidden="true">·</span>
          <span>{titleCase(opening.style)}</span>
          <span aria-hidden="true">·</span>
          <span className="normal-case tracking-normal" title="Approximate share of master games (Lichess masters database)">
            {formatApproxShare(usageOf(opening.id))} of master games
          </span>
        </p>
        <div className="mt-1 text-[10px] print:text-[6.5pt]">
          <DifficultyMark difficulty={opening.difficulty} />
        </div>
      </header>
      <div className="min-w-0 print:col-span-2">
        <MovePairs moves={opening.moves} limit={8} className="text-[10.5px] text-ink print:text-[7.5pt]" />
        <ul className="mt-1.5 list-disc space-y-0.5 pl-3.5 text-[11px] leading-snug text-ink print:mt-[1mm] print:text-[7.5pt]">
          {opening.keyIdeas.slice(0, 2).map((idea) => (
            <li key={idea}>{idea}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
