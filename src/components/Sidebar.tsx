import { openings } from "../data/openings.ts";
import { useFilters } from "../context/FiltersContext.tsx";
import { usePracticeScores } from "../hooks/useScores.ts";
import { groupOpenings, matchesOpening } from "../lib/filterOpenings.ts";
import { bestForOpening } from "../lib/storage.ts";
import { Filters } from "./Filters.tsx";
import { OpeningCard } from "./OpeningCard.tsx";

interface SidebarProps {
  activeId?: string;
  onNavigate?: () => void;
}

export function Sidebar({ activeId, onNavigate }: SidebarProps) {
  const { filters, patch, reset, active } = useFilters();
  const scores = usePracticeScores();
  const visible = openings.filter((opening) => matchesOpening(opening, filters));
  const groups = groupOpenings(visible);

  return (
    <div className="flex flex-col gap-4">
      <Filters
        filters={filters}
        onChange={patch}
        onReset={reset}
        active={active}
        countLabel={`${visible.length} opening${visible.length === 1 ? "" : "s"}`}
        layout="panel"
      />
      <div className="space-y-4">
        {groups.length === 0 ? (
          <p className="text-sm text-muted">No openings match. Try an ECO code like C60, or clear the filters.</p>
        ) : (
          groups.map((group) => (
            <section key={group.id}>
              <h2 className="mb-1 px-1 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                {group.title}
              </h2>
              <div className="space-y-0.5">
                {group.openings.map((opening) => (
                  <OpeningCard
                    key={opening.id}
                    opening={opening}
                    layout="row"
                    active={opening.id === activeId}
                    score={bestForOpening(scores, opening.id)}
                    onNavigate={onNavigate}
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
