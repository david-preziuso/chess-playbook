import { NavLink } from "react-router-dom";
import { useFilters } from "../context/FiltersContext.tsx";
import { libraryPath } from "../hooks/useLibraryParams.ts";
import { useRepertoire } from "../hooks/useRepertoire.ts";
import { useTheme } from "../hooks/useTheme.ts";
import { cx } from "../lib/cx.ts";

export function Header() {
  const { theme, toggle } = useTheme();
  const { filters } = useFilters();
  const { ids } = useRepertoire();
  return (
    <header className="no-print sticky top-0 z-30 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] max-w-6xl items-center gap-3 px-4">
        <NavLink to="/" end className="flex shrink-0 items-center gap-2.5 rounded-lg">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink font-serif text-xl leading-none text-canvas">
            ♞
          </span>
          {/* On the narrowest phones the logo stands alone, so the nav fits. */}
          <span className="font-serif text-[1.15rem] leading-none tracking-tight text-ink max-[459px]:sr-only">
            Chess Openings
            <span className="label mt-1 block font-sans">
              Cheat sheet
            </span>
          </span>
        </NavLink>
        <nav aria-label="Main" className="ml-auto flex items-center gap-1 sm:gap-2">
          <NavLink to="/repertoire" className={navClass}>
            <span className="sm:hidden">Repertoire</span>
            <span className="hidden sm:inline">My Repertoire</span>
            {ids.length > 0 ? (
              <span className="ml-1.5 rounded-full bg-panel-2 px-1.5 py-px font-mono text-[11px] text-ink-2">
                {ids.length}
                <span className="sr-only"> openings</span>
              </span>
            ) : null}
          </NavLink>
          <NavLink to={libraryPath(filters)} className={navClass}>
            Library
          </NavLink>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-line bg-panel text-ink-2 hover:border-line-strong hover:text-ink"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </nav>
      </div>
    </header>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" aria-hidden="true">
      <circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M10 1.8v2.1M10 16.1v2.1M1.8 10h2.1M16.1 10h2.1M4.2 4.2l1.5 1.5M14.3 14.3l1.5 1.5M4.2 15.8l1.5-1.5M14.3 5.7l1.5-1.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        d="M16.5 12.4A6.8 6.8 0 0 1 7.6 3.5a6.8 6.8 0 1 0 8.9 8.9Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function navClass({ isActive }: { isActive: boolean }) {
  return cx(
    "relative whitespace-nowrap rounded-md px-2 py-1.5 text-sm font-medium sm:px-2.5",
    "after:absolute after:inset-x-2 after:-bottom-[11px] after:h-0.5 after:rounded-full",
    isActive ? "text-brass after:bg-brass" : "text-muted hover:text-ink",
  );
}
