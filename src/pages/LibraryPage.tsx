import { useEffect, useMemo, type ReactNode } from "react";
import { FamilySections } from "../components/FamilySections.tsx";
import { Filters } from "../components/Filters.tsx";
import { OpeningCard } from "../components/OpeningCard.tsx";
import { CardsIcon, PrintIcon, SheetIcon } from "../components/player/icons.tsx";
import { SectionNav } from "../components/SectionNav.tsx";
import { SheetView } from "../components/SheetView.tsx";
import { StartHere } from "../components/StartHere.tsx";
import { ViewToggle } from "../components/ui/ViewToggle.tsx";
import { openings } from "../data/openings.ts";
import { useLibraryParams } from "../hooks/useLibraryParams.ts";
import { usePracticeScores } from "../hooks/useScores.ts";
import { usePrintPicks } from "../hooks/usePrintPicks.ts";
import { useFilteredOpenings } from "../hooks/useVisibleOpenings.ts";
import { cx } from "../lib/cx.ts";
import { countLabel, type FamilyGroups } from "../lib/filterOpenings.ts";
import type { LibraryView } from "../lib/filterParams.ts";
import { printSelection } from "../lib/printPicks.ts";
import { bestForOpening, type ScoreMap } from "../lib/storage.ts";

const VIEW_OPTIONS = [
  { value: "cards", label: "Cards", icon: <CardsIcon className="h-3.5 w-3.5" /> },
  { value: "sheet", label: "Sheet", icon: <SheetIcon className="h-3.5 w-3.5" /> },
] as const satisfies readonly { value: LibraryView; label: string; icon: ReactNode }[];

export function LibraryPage() {
  const { filters, view, active, patch, reset, setView } = useLibraryParams();
  const { visible, families } = useFilteredOpenings(filters);
  const scores = usePracticeScores();
  const { picks, toggle, clear } = usePrintPicks();

  const visibleIds = useMemo(() => visible.map((opening) => opening.id), [visible]);
  const { printed, pickedCount } = useMemo(() => printSelection(visibleIds, picks), [visibleIds, picks]);
  const hiddenPicks = picks.size - pickedCount;

  useEffect(() => {
    document.title = view === "sheet" ? "Sheet view · Chess Openings Cheat Sheet" : "Chess Openings Cheat Sheet";
  }, [view]);

  return (
    <div
      className={cx(
        "mx-auto px-4 pt-5 pb-10",
        view === "sheet" ? "max-w-7xl print:max-w-none print:p-0" : "max-w-6xl",
      )}
    >
      <h1 className="sr-only">Opening library</h1>
      <div className="no-print">
        <Filters
          filters={filters}
          onChange={patch}
          onReset={reset}
          active={active}
          countLabel={countLabel(visible.length, openings.length)}
          trailing={<ViewToggle label="View" value={view} options={VIEW_OPTIONS} onChange={setView} />}
        />
      </div>

      {view === "cards" && !active ? <StartHere /> : null}

      <SectionNav
        families={families}
        trailing={
          view === "sheet" ? (
            <>
              {picks.size > 0 ? (
                <span className="hidden whitespace-nowrap text-xs text-muted sm:inline">
                  {pickedCount} picked
                  {hiddenPicks > 0 ? ` (+${hiddenPicks} hidden)` : ""}
                  {" · "}
                  <button type="button" onClick={clear} className="font-medium text-ink underline underline-offset-2">
                    Clear
                  </button>
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => window.print()}
                disabled={printed.size === 0}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brass px-3 py-1.5 text-sm font-medium text-on-brass disabled:opacity-50"
              >
                <PrintIcon className="h-3.5 w-3.5" />
                {pickedCount > 0 ? `Print ${pickedCount}` : `Print all ${printed.size}`}
              </button>
            </>
          ) : null
        }
      />

      {view === "sheet" ? (
        <header className="mb-[1mm] hidden items-baseline justify-between print:flex">
          <p className="font-serif text-[16pt]">Chess Openings Cheat Sheet</p>
          <p className="text-[7pt] text-muted">Boards show each opening's key position.</p>
        </header>
      ) : null}

      <div className="mt-5 print:mt-[2mm]">
        {visible.length === 0 ? (
          <div className="max-w-md py-8">
            <p className="text-sm leading-relaxed text-muted">
              No openings match. Try a name, an ECO code like B90, or a move such as Nf3.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-3 text-sm font-medium text-ink underline underline-offset-2"
            >
              Clear all filters
            </button>
          </div>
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
