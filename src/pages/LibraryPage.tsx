import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useFilters } from "../context/FiltersContext.tsx";
import { getOpening, openings } from "../data/openings.ts";
import { usePracticeScores } from "../hooks/useScores.ts";
import { groupOpenings, matchesOpening } from "../lib/filterOpenings.ts";
import { bestForOpening, readLastOpening } from "../lib/storage.ts";
import { DifficultyLegend } from "../components/DifficultyLegend.tsx";
import { Filters } from "../components/Filters.tsx";
import { OpeningCard } from "../components/OpeningCard.tsx";

export function LibraryPage() {
  const { filters, patch, reset, active } = useFilters();
  const scores = usePracticeScores();
  const visible = openings.filter((opening) => matchesOpening(opening, filters));
  const groups = groupOpenings(visible);
  const last = getOpening(readLastOpening() ?? "");

  useEffect(() => {
    document.title = "Chess Openings Cheat Sheet";
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <h1 className="sr-only">Opening library</h1>
      <Filters
        filters={filters}
        onChange={patch}
        onReset={reset}
        active={active}
        countLabel={`${visible.length} of ${openings.length}`}
      />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <DifficultyLegend />
        {last ? (
          <Link
            to={`/opening/${last.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-brass px-3.5 py-1.5 text-sm font-medium text-on-brass"
          >
            Continue with {last.name}
            <span aria-hidden="true">→</span>
          </Link>
        ) : null}
      </div>

      {groups.length === 0 ? (
        <p className="mt-8 max-w-md text-sm leading-relaxed text-muted">
          No openings match. Try a name, an ECO code like B90, or a move such as Nf3. Clear the filters to see the
          whole library.
        </p>
      ) : (
        groups.map((group) => (
          <section key={group.id} className="mt-6">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h2 className="font-serif text-xl text-ink">{group.title}</h2>
              <p className="text-xs text-muted">{group.blurb}</p>
            </div>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.openings.map((opening) => (
                <OpeningCard key={opening.id} opening={opening} score={bestForOpening(scores, opening.id)} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
