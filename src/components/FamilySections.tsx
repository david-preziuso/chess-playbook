import type { ReactNode } from "react";
import { familySectionId, shortCategoryTitle } from "../data/categories.ts";
import { cx } from "../lib/cx.ts";
import type { FamilyGroups } from "../lib/filterOpenings.ts";
import type { Opening } from "../types.ts";

interface FamilySectionsProps {
  families: FamilyGroups;
  variant: "cards" | "sheet";
  renderCard: (opening: Opening) => ReactNode;
  /** Openings that print. Families and groups with none of them are left off the paper. Omit to print everything. */
  printed?: ReadonlySet<string>;
}

const STYLES = {
  cards: {
    stack: "space-y-8",
    family: "font-serif text-2xl text-ink",
    group: "mt-3",
    groupTitle: "text-[11px] font-medium uppercase tracking-[0.16em] text-muted",
    grid: "mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
  },
  sheet: {
    stack: "space-y-6 print:space-y-[3mm]",
    family: "font-serif text-2xl text-ink print:text-[14pt]",
    group: "mt-2 print:mt-[1.5mm]",
    groupTitle:
      "mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted print:mb-[1.5mm] print:break-after-avoid print:text-[7pt]",
    grid: "grid gap-2.5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 print:grid-cols-2 print:gap-[3mm]",
  },
} as const;

/**
 * The Library's layout in both views: a section per first-move family (the
 * targets of the jump links), a heading per category, and a grid of cards.
 */
export function FamilySections({ families, variant, renderCard, printed }: FamilySectionsProps) {
  const style = STYLES[variant];
  const prints = (openings: readonly Opening[]) => !printed || openings.some((opening) => printed.has(opening.id));

  return (
    <div className={style.stack}>
      {families
        .filter((family) => family.count > 0)
        .map((family) => {
          const groups = family.groups.map((group) => ({ group, prints: prints(group.openings) }));
          return (
            <section
              key={family.id}
              id={familySectionId(family.id)}
              className={cx("scroll-mt-32", groups.some((entry) => entry.prints) ? undefined : "print:hidden")}
            >
              {variant === "cards" ? (
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className={style.family}>{family.title}</h2>
                  <p className="text-sm text-muted">{family.blurb}</p>
                </div>
              ) : (
                <h2 className={style.family}>{family.title}</h2>
              )}
              {groups.map(({ group, prints: groupPrints }) => (
                <div key={group.id} className={cx(style.group, groupPrints ? undefined : "print:hidden")}>
                  {variant === "cards" ? (
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <h3 className={style.groupTitle}>{shortCategoryTitle(group.title)}</h3>
                      <p className="text-xs text-muted">{group.blurb}</p>
                    </div>
                  ) : (
                    <h3 className={style.groupTitle}>{shortCategoryTitle(group.title)}</h3>
                  )}
                  <div className={style.grid}>{group.openings.map(renderCard)}</div>
                </div>
              ))}
            </section>
          );
        })}
    </div>
  );
}
