import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { DifficultyLegend } from "../components/DifficultyLegend.tsx";
import { Filters } from "../components/Filters.tsx";
import { FamilySections } from "../components/FamilySections.tsx";
import { OpeningCard } from "../components/OpeningCard.tsx";
import { CardsIcon, PrintIcon, SheetIcon } from "../components/player/icons.tsx";
import { SheetView } from "../components/SheetView.tsx";
import { StartHere } from "../components/StartHere.tsx";
import { familySectionId } from "../data/categories.ts";
import { getOpening, openings } from "../data/openings.ts";
import { usePracticeScores } from "../hooks/useScores.ts";
import { usePrintPicks } from "../hooks/usePrintPicks.ts";
import { useReducedMotion } from "../hooks/useReducedMotion.ts";
import { useVisibleOpenings } from "../hooks/useVisibleOpenings.ts";
import { cx } from "../lib/cx.ts";
import type { FamilyGroups } from "../lib/filterOpenings.ts";
import { printSelection } from "../lib/printPicks.ts";
import { bestForOpening, readLastOpening, type ScoreMap } from "../lib/storage.ts";

type View = "cards" | "sheet";

export function LibraryPage() {
  const [params, setParams] = useSearchParams();
  const view: View = params.get("view") === "sheet" ? "sheet" : "cards";
  const { filters, patch, reset, active, visible, families } = useVisibleOpenings();
  const scores = usePracticeScores();
  const { picks, toggle, clear } = usePrintPicks();
  const reducedMotion = useReducedMotion();
  const [last] = useState(() => getOpening(readLastOpening() ?? ""));

  const visibleIds = useMemo(() => visible.map((opening) => opening.id), [visible]);
  const { printed, pickedCount } = useMemo(() => printSelection(visibleIds, picks), [visibleIds, picks]);
  const hiddenPicks = picks.size - pickedCount;

  useEffect(() => {
    document.title = view === "sheet" ? "Sheet view · Chess Openings Cheat Sheet" : "Chess Openings Cheat Sheet";
  }, [view]);

  const setView = (next: View) => {
    setParams(
      (current) => {
        const updated = new URLSearchParams(current);
        if (next === "sheet") updated.set("view", "sheet");
        else updated.delete("view");
        return updated;
      },
      { replace: true },
    );
  };

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div
      className={cx(
        "mx-auto px-4 py-4",
        view === "sheet" ? "max-w-7xl 2xl:max-w-[1680px] print:max-w-none print:p-0" : "max-w-6xl",
      )}
    >
      <h1 className="sr-only">Opening library</h1>
      <div className="no-print">
        <Filters
          filters={filters}
          onChange={patch}
          onReset={reset}
          active={active}
          countLabel={`${visible.length} of ${openings.length}`}
        />
      </div>

      <nav
        aria-label="Library view and sections"
        className="no-print sticky top-[61px] z-20 -mx-4 mt-3 flex flex-wrap items-center gap-1.5 gap-y-2 border-y border-line bg-canvas/90 px-4 py-2 backdrop-blur-md"
      >
        <ViewToggle view={view} onChange={setView} />
        <span className="mx-1 h-5 w-px shrink-0 bg-line" aria-hidden="true" />
        <JumpLinks families={families} onJump={jump} />
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {view === "sheet" ? (
            <>
              {picks.size > 0 ? (
                <span className="whitespace-nowrap text-xs text-muted">
                  {pickedCount} picked
                  {hiddenPicks > 0 ? ` (+${hiddenPicks} hidden by filters)` : ""}
                  {" · "}
                  <button type="button" onClick={clear} className="font-medium text-brass hover:underline">
                    Clear
                  </button>
                </span>
              ) : (
                <span className="hidden whitespace-nowrap text-xs text-muted lg:inline">
                  Tick “Print” on a card to print only your picks
                </span>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                disabled={printed.size === 0}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brass px-3.5 py-1.5 text-sm font-medium text-on-brass disabled:opacity-50"
              >
                <PrintIcon className="h-3.5 w-3.5" />
                {pickedCount > 0 ? `Print ${pickedCount} picked` : `Print all ${printed.size}`}
              </button>
            </>
          ) : last ? (
            <Link
              to={`/opening/${last.id}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brass px-3.5 py-1.5 text-sm font-medium text-on-brass"
            >
              Continue with {last.name}
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </nav>

      {view === "sheet" ? (
        <header className="mb-[1mm] hidden items-baseline justify-between print:flex">
          <p className="font-serif text-[16pt]">Chess Openings Cheat Sheet</p>
          <p className="text-[7pt] text-muted">Boards show each opening's key position.</p>
        </header>
      ) : null}
      {view === "cards" && !active ? <StartHere /> : null}
      {/* On the printed sheet this is the key to the colored card edges. */}
      <DifficultyLegend className={cx("mt-3", view === "sheet" ? "print:mt-0 print:mb-[2mm]" : "print:hidden")} />

      <div className="mt-4 print:mt-[2mm]">
        {visible.length === 0 ? (
          <p className="max-w-md text-sm leading-relaxed text-muted">
            No openings match. Try a name, an ECO code like B90, or a move such as Nf3. Clear the filters to see the
            whole library.
          </p>
        ) : view === "sheet" ? (
          <SheetView families={families} printed={printed} picks={picks} onTogglePick={toggle} />
        ) : (
          <CardsView families={families} scores={scores} />
        )}
      </div>
    </div>
  );
}

function CardsView({ families, scores }: { families: FamilyGroups; scores: ScoreMap }) {
  return (
    <FamilySections
      families={families}
      variant="cards"
      renderCard={(opening) => (
        <OpeningCard key={opening.id} opening={opening} score={bestForOpening(scores, opening.id)} />
      )}
    />
  );
}

function ViewToggle({ view, onChange }: { view: View; onChange: (view: View) => void }) {
  const options: { id: View; label: string }[] = [
    { id: "cards", label: "Cards" },
    { id: "sheet", label: "Sheet" },
  ];
  return (
    <div role="group" aria-label="View" className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-line bg-panel p-0.5">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={view === option.id}
          onClick={() => onChange(option.id)}
          className={cx(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium transition-colors",
            view === option.id ? "bg-brass text-on-brass" : "text-ink hover:bg-panel-2",
          )}
        >
          {option.id === "cards" ? <CardsIcon className="h-3.5 w-3.5" /> : <SheetIcon className="h-3.5 w-3.5" />}
          {option.label}
        </button>
      ))}
    </div>
  );
}

function JumpLinks({ families, onJump }: { families: FamilyGroups; onJump: (id: string) => void }) {
  return (
    <>
      {families.map((family) => (
        <a
          key={family.id}
          href={`#${familySectionId(family.id)}`}
          onClick={(event) => {
            event.preventDefault();
            onJump(familySectionId(family.id));
          }}
          aria-disabled={family.count === 0}
          className={cx(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium",
            family.count === 0
              ? "pointer-events-none border-transparent text-muted/50"
              : "border-line text-ink hover:border-brass",
          )}
        >
          {family.title}
          <span className="font-mono text-[11px] text-muted">{family.count}</span>
        </a>
      ))}
    </>
  );
}
