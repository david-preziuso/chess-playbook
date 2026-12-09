import { usePracticeScores } from "../hooks/useScores.ts";
import { useVisibleOpenings } from "../hooks/useVisibleOpenings.ts";
import { bestForOpening, type BestScore as Best } from "../lib/storage.ts";
import { openings } from "../data/openings.ts";
import { countLabel } from "../lib/filterOpenings.ts";
import { Filters } from "./Filters.tsx";
import { OpeningRow } from "./OpeningCard.tsx";

interface SidebarProps {
  activeId?: string;
  onNavigate?: () => void;
}

export function Sidebar({ activeId, onNavigate }: SidebarProps) {
  const { filters, patch, reset, active, visible, groups } = useVisibleOpenings();
  const scores = usePracticeScores();

  return (
    <div className="flex flex-col gap-4">
      <Filters
        filters={filters}
        onChange={patch}
        onReset={reset}
        active={active}
        countLabel={countLabel(visible.length, openings.length)}
        layout="panel"
      />
      <div className="space-y-4">
        {groups.length === 0 ? (
          <p className="text-sm text-muted">No openings match. Try an ECO code like C60, or clear the filters.</p>
        ) : (
          groups.map((group) => (
            <section key={group.id}>
              <h2 className="label mb-1 px-1">
                {group.title}
              </h2>
              <div className="space-y-0.5">
                {group.openings.map((opening) => (
                  <OpeningRow
                    key={opening.id}
                    opening={opening}
                    active={opening.id === activeId}
                    onNavigate={onNavigate}
                    detail={<BestScore score={bestForOpening(scores, opening.id)} />}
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

function BestScore({ score }: { score: Best | null }) {
  return score ? (
    <span className="font-mono text-good" title="Best practice score">
      {score.correct}/{score.total}
    </span>
  ) : null;
}
