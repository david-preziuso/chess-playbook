import type { ReactNode } from "react";
import { familySectionId } from "../data/categories.ts";
import { useActiveSection } from "../hooks/useActiveSection.ts";
import { useReducedMotion } from "../hooks/useReducedMotion.ts";
import { cx } from "../lib/cx.ts";
import type { FamilyGroups } from "../lib/filterOpenings.ts";

/** Height of the sticky site header plus this nav: where section headings should stop when scrolled to. */
export const STICKY_OFFSET = 108;

interface SectionNavProps {
  families: FamilyGroups;
  /** Shown in place of the section links when there are none, e.g. while the table is sorted. */
  status?: ReactNode;
  /** Actions at the right end of the bar, such as Print. */
  trailing?: ReactNode;
}

/**
 * The sticky bar of first-move sections under the header. It marks the
 * section being read and scrolls to one on click.
 */
export function SectionNav({ families, status, trailing }: SectionNavProps) {
  const shown = families.filter((family) => family.count > 0);
  const ids = shown.map((family) => familySectionId(family.id));
  const active = useActiveSection(ids, STICKY_OFFSET);
  const reducedMotion = useReducedMotion();

  return (
    <nav
      aria-label="Sections"
      className="no-print sticky top-[60px] z-20 -mx-4 flex h-12 items-center gap-3 border-b border-line bg-canvas/92 px-4 backdrop-blur-md"
    >
      {status ? <div className="min-w-0 flex-1 truncate">{status}</div> : null}
      <ul className={cx("min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]", status ? "hidden" : "flex")}>
        {shown.map((family) => {
          const id = familySectionId(family.id);
          const current = id === active;
          return (
            <li key={family.id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
                  window.history.replaceState(window.history.state, "", `#${id}`);
                }}
                className={cx(
                  "relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors",
                  "after:absolute after:inset-x-2.5 after:-bottom-[7px] after:h-0.5 after:rounded-full",
                  current ? "text-ink after:bg-brass" : "text-muted hover:text-ink after:bg-transparent",
                )}
              >
                {family.title}
                <span className={cx("font-mono text-xs", current ? "text-ink-2" : "text-muted")}>{family.count}</span>
              </a>
            </li>
          );
        })}
      </ul>
      {trailing ? <div className="flex shrink-0 items-center gap-2">{trailing}</div> : null}
    </nav>
  );
}
