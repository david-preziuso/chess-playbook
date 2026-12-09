import { memo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { familySectionId } from "../data/categories.ts";
import { cx } from "../lib/cx.ts";
import { difficultyTone } from "../lib/difficulty.ts";
import type { FamilyGroups } from "../lib/filterOpenings.ts";
import type { SortKey, SortState } from "../lib/filterParams.ts";
import { formatMoves, titleCase } from "../lib/notation.ts";
import { nextSort, sortOpenings } from "../lib/sortOpenings.ts";
import type { Opening } from "../types.ts";
import { MoveLine } from "./MoveLine.tsx";
import { DifficultyPill } from "./ui/DifficultyPill.tsx";
import { PopularityLabel } from "./ui/PopularityLabel.tsx";
import { SideDot } from "./ui/SideDot.tsx";

interface SheetTableProps {
  families: FamilyGroups;
  sort: SortState | null;
  onSort: (sort: SortState | null) => void;
  /** Openings that will print; the rest are dimmed. */
  printed: ReadonlySet<string>;
  picks: ReadonlySet<string>;
  onTogglePick: (id: string) => void;
  /** A control for each row's first cell (the repertoire star). */
  renderAction?: (opening: Opening) => ReactNode;
}

const COLUMN_COUNT = 9;

/**
 * The on-screen Sheet view: every visible opening in a dense, sortable table.
 * Unsorted, rows are grouped by first-move family (the section nav's
 * targets). On paper the printable cheat cards take its place.
 */
export function SheetTable({ families, sort, onSort, printed, picks, onTogglePick, renderAction }: SheetTableProps) {
  const header = (key: SortKey, label: string, className?: string) => (
    <SortHeader key={key} sortKey={key} label={label} sort={sort} onSort={onSort} className={className} />
  );

  const row = (opening: Opening) => (
    <SheetRow
      key={opening.id}
      opening={opening}
      prints={printed.has(opening.id)}
      picked={picks.has(opening.id)}
      onTogglePick={onTogglePick}
      action={renderAction?.(opening)}
    />
  );

  return (
    <table className="w-full table-fixed border-separate border-spacing-0 text-sm print:hidden">
      <caption className="sr-only">
        Openings{sort ? `, sorted by ${sort.key} ${sort.direction === "asc" ? "ascending" : "descending"}` : ""}
      </caption>
      <thead>
        <tr className="[&>th]:sticky [&>th]:top-[108px] [&>th]:z-10 [&>th]:border-b [&>th]:border-line [&>th]:bg-canvas">
          <th scope="col" className="w-11 px-1 py-2 text-left">
            <span className="sr-only">Print</span>
            <span aria-hidden="true" className="label" title="Tick openings to print only those">
              Print
            </span>
          </th>
          <th scope="col" className="w-9 py-2">
            <span className="sr-only">In repertoire</span>
          </th>
          {header("name", "Name")}
          {header("eco", "ECO", "hidden w-20 sm:table-cell")}
          {header("side", "Color", "hidden w-24 md:table-cell")}
          {header("style", "Style", "hidden w-28 lg:table-cell")}
          {header("difficulty", "Difficulty", "hidden w-[7.5rem] sm:table-cell")}
          <th scope="col" className="hidden w-[28%] px-2 py-2 text-left lg:table-cell">
            <span className="label">Main line</span>
          </th>
          {header("popularity", "Popularity", "w-[8.5rem] max-sm:w-[6.75rem]")}
        </tr>
      </thead>
      {sort ? (
        <tbody>{sortOpenings(families.flatMap((family) => family.groups.flatMap((group) => group.openings)), sort).map(row)}</tbody>
      ) : (
        families
          .filter((family) => family.count > 0)
          .map((family) => (
            <tbody key={family.id} id={familySectionId(family.id)} className="scroll-mt-[150px]">
              <tr>
                <th
                  scope="colgroup"
                  colSpan={COLUMN_COUNT}
                  className="border-b border-line px-2 pb-2 pt-6 text-left font-serif text-xl font-normal text-ink"
                >
                  {family.title}
                  <span className="ml-2 font-sans text-sm text-muted">{family.blurb}</span>
                </th>
              </tr>
              {family.groups.flatMap((group) => group.openings).map(row)}
            </tbody>
          ))
      )}
    </table>
  );
}

function SortHeader({
  sortKey,
  label,
  sort,
  onSort,
  className,
}: {
  sortKey: SortKey;
  label: string;
  sort: SortState | null;
  onSort: (sort: SortState | null) => void;
  className?: string;
}) {
  const active = sort?.key === sortKey;
  const direction = active ? (sort.direction === "asc" ? "ascending" : "descending") : undefined;
  return (
    <th scope="col" aria-sort={direction ?? "none"} className={cx("px-2 py-2 text-left", className)}>
      <button
        type="button"
        onClick={() => onSort(nextSort(sort, sortKey))}
        className={cx("label inline-flex items-center gap-1 rounded hover:text-ink", active ? "text-ink" : undefined)}
      >
        {label}
        <SortArrow direction={direction} />
      </button>
    </th>
  );
}

function SortArrow({ direction }: { direction?: "ascending" | "descending" }) {
  return (
    <svg viewBox="0 0 10 12" className={cx("h-3 w-2.5", direction ? "text-brass" : "text-muted/60")} aria-hidden="true">
      <path d="M5 1.5 8 5H2z" fill="currentColor" opacity={direction === "descending" ? 0.3 : 1} />
      <path d="M5 10.5 2 7h6z" fill="currentColor" opacity={direction === "ascending" ? 0.3 : 1} />
    </svg>
  );
}

const SheetRow = memo(function SheetRow({
  opening,
  prints,
  picked,
  onTogglePick,
  action,
}: {
  opening: Opening;
  prints: boolean;
  picked: boolean;
  onTogglePick: (id: string) => void;
  action?: ReactNode;
}) {
  const cell = "border-b border-line px-2 py-2.5 align-middle";
  return (
    <tr className={cx("group transition-colors hover:bg-panel", prints ? undefined : "opacity-60 hover:opacity-100")}>
      <td className={cx(cell, "px-1")}>
        <input
          type="checkbox"
          checked={picked}
          onChange={() => onTogglePick(opening.id)}
          className="h-4 w-4 align-middle accent-[var(--accent)]"
          aria-label={`Print ${opening.name}`}
          title={picked ? "Remove from the printed sheet" : "Put on the printed sheet"}
        />
      </td>
      <td className={cx(cell, "px-0")}>{action}</td>
      <td className={cell}>
        <Link
          to={`/opening/${opening.id}`}
          className="inline-flex max-w-full items-center gap-2 font-medium text-ink underline-offset-2 hover:underline"
        >
          <SideDot side={opening.side} className="md:hidden" />
          <span className="truncate">{opening.name}</span>
        </Link>
        <span className="mt-0.5 block truncate text-xs text-muted sm:hidden">
          <span className="font-mono">{opening.eco}</span> ·{" "}
          <span className={difficultyTone[opening.difficulty].text}>{titleCase(opening.difficulty)}</span>
        </span>
      </td>
      <td className={cx(cell, "hidden font-mono text-xs text-muted sm:table-cell")}>{opening.eco}</td>
      <td className={cx(cell, "hidden text-ink-2 md:table-cell")}>
        <span className="inline-flex items-center gap-1.5">
          <SideDot side={opening.side} />
          {titleCase(opening.side)}
        </span>
      </td>
      <td className={cx(cell, "hidden text-ink-2 lg:table-cell")}>{titleCase(opening.style)}</td>
      <td className={cx(cell, "hidden sm:table-cell")}>
        <DifficultyPill difficulty={opening.difficulty} />
      </td>
      <td className={cx(cell, "hidden lg:table-cell")} title={formatMoves(opening.moves)}>
        <MoveLine moves={opening.moves} highlightIndex={opening.keyPositionPly - 1} className="text-xs text-ink-2" />
      </td>
      <td className={cell}>
        <PopularityLabel openingId={opening.id} className="whitespace-nowrap text-xs text-ink-2" />
      </td>
    </tr>
  );
});
