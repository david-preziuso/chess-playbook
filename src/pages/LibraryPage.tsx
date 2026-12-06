import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { DifficultyLegend } from "../components/DifficultyLegend.tsx";
import { Filters } from "../components/Filters.tsx";
import { OpeningCard } from "../components/OpeningCard.tsx";
import { SheetView } from "../components/SheetView.tsx";
import { familySectionId } from "../data/categories.ts";
import { getOpening } from "../data/openings.ts";
import { usePracticeScores } from "../hooks/useScores.ts";
import { usePrintPicks } from "../hooks/usePrintPicks.ts";
import { useReducedMotion } from "../hooks/useReducedMotion.ts";
import { useVisibleOpenings } from "../hooks/useVisibleOpenings.ts";
import { cx } from "../lib/cx.ts";
import type { FamilyGroups } from "../lib/filterOpenings.ts";
import { printedIds } from "../lib/printPicks.ts";
import { bestForOpening, readLastOpening } from "../lib/storage.ts";

type View = "cards" | "sheet";

export function LibraryPage() {
  const [params, setParams] = useSearchParams();
  const view: View = params.get("view") === "sheet" ? "sheet" : "cards";
  const { filters, patch, reset, active, visible, families, total } = useVisibleOpenings();
  const scores = usePracticeScores();
  const { picks, toggle, clear } = usePrintPicks();
  const reducedMotion = useReducedMotion();
  const last = getOpening(readLastOpening() ?? "");

  const visibleIds = useMemo(() => visible.map((opening) => opening.id), [visible]);
  const printed = useMemo(() => printedIds(visibleIds, picks), [visibleIds, picks]);
  const pickedHere = visibleIds.filter((id) => picks.has(id)).length;
  const hiddenPicks = picks.size - pickedHere;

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
          countLabel={`${visible.length} of ${total}`}
        />
      </div>

      <nav
        aria-label="Library view and sections"
        className="no-print sticky top-[61px] z-20 -mx-4 mt-3 flex items-center gap-1.5 overflow-x-auto border-y border-line bg-canvas/90 px-4 py-2 backdrop-blur-md"
      >
        <ViewToggle view={view} onChange={setView} />
        <span className="mx-1 h-5 w-px shrink-0 bg-line" aria-hidden="true" />
        <JumpLinks families={families} onJump={jump} />
        <div className="ml-auto flex shrink-0 items-center gap-2">
          {view === "sheet" ? (
            <>
              {picks.size > 0 ? (
                <span className="whitespace-nowrap text-xs text-muted">
                  {pickedHere} picked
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
                <PrintIcon />
                {pickedHere > 0 ? `Print ${pickedHere} picked` : `Print all ${printed.size}`}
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

      <DifficultyLegend className="mt-3 print:hidden" />
      {view === "sheet" ? (
        <header className="mb-[2mm] hidden items-baseline justify-between print:flex">
          <p className="font-serif text-[16pt]">Chess Openings Cheat Sheet</p>
          <p className="text-[7pt] text-muted">Boards show each opening's key position. Card edge shows difficulty.</p>
        </header>
      ) : null}

      <div className="mt-4 print:mt-[2mm]">
        {visible.length === 0 ? (
          <p className="max-w-md text-sm leading-relaxed text-muted">
            No openings match. Try a name, an ECO code like B90, or a move such as Nf3. Clear the filters to see the
            whole library.
          </p>
        ) : view === "sheet" ? (
          <SheetView
            families={families}
            printed={printed}
            picking={pickedHere > 0}
            picks={picks}
            onTogglePick={toggle}
          />
        ) : (
          <CardsView families={families} scoreFor={(id) => bestForOpening(scores, id)} />
        )}
      </div>
    </div>
  );
}

function CardsView({
  families,
  scoreFor,
}: {
  families: FamilyGroups;
  scoreFor: (id: string) => { correct: number; total: number } | null;
}) {
  return (
    <div className="space-y-8">
      {families
        .filter((family) => family.count > 0)
        .map((family) => (
          <section key={family.id} id={familySectionId(family.id)} className="scroll-mt-32">
            <h2 className="font-serif text-2xl text-ink">{family.title}</h2>
            {family.groups.map((group) => (
              <div key={group.id} className="mt-3">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{group.shortTitle}</h3>
                  <p className="text-xs text-muted">{group.blurb}</p>
                </div>
                <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.openings.map((opening) => (
                    <OpeningCard key={opening.id} opening={opening} score={scoreFor(opening.id)} />
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
    </div>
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
          {option.id === "cards" ? <CardsIcon /> : <SheetIcon />}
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

function CardsIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      <rect x="2" y="2.5" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <rect x="9" y="2.5" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <rect x="2" y="9.5" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <rect x="9" y="9.5" width="5" height="5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function SheetIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M3.5 1.5h6l3 3v10h-9z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M5.5 7.5h5M5.5 10h5M5.5 12.5h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function PrintIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      <path
        d="M4.5 6V2.5h7V6M4.5 11.5h-2v-5h11v5h-2M4.5 9.5h7v4h-7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
