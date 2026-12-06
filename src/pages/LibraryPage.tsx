import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useFilters } from "../context/FiltersContext.tsx";
import { getOpening, openings } from "../data/openings.ts";
import { usePracticeScores } from "../hooks/useScores.ts";
import { groupOpenings, matchesOpening } from "../lib/filterOpenings.ts";
import { bestForOpening, readLastOpening } from "../lib/storage.ts";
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
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-20 lg:self-start">
        <Filters
          filters={filters}
          onChange={patch}
          onReset={reset}
          active={active}
          countLabel={`${visible.length} of ${openings.length}`}
        />
      </aside>
      <div>
        <section className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brass">Pocket repertoire</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-ink sm:text-5xl">
            Chess Openings Cheat Sheet
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Twenty-five classical openings, with the moves, the plans, and how often each one shows
            up in master games. Search by name, ECO code, or a move such as Bb5, then watch the line
            or sit down and play your side of it.
          </p>
          {last ? (
            <Link
              to={`/opening/${last.id}`}
              className="mt-4 inline-flex rounded-full border border-brass bg-brass px-4 py-2 text-sm font-medium text-on-brass"
            >
              Continue with {last.name}
            </Link>
          ) : null}
        </section>
        {groups.length === 0 ? (
          <p className="mt-10 max-w-md text-sm leading-relaxed text-muted">
            No openings match. Try a name, an ECO code like B90, or a move such as Nf3. Clear the
            filters to see the whole sheet.
          </p>
        ) : (
          groups.map((group) => (
            <section key={group.id} className="mt-10">
              <h2 className="font-serif text-2xl text-ink">{group.title}</h2>
              <p className="mt-1 max-w-xl text-sm text-muted">{group.blurb}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {group.openings.map((opening) => (
                  <OpeningCard
                    key={opening.id}
                    opening={opening}
                    score={bestForOpening(scores, opening.id)}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
