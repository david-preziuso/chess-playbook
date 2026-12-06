import { NavLink } from "react-router-dom";
import { useTheme } from "../hooks/useTheme.ts";
import { cx } from "../lib/cx.ts";

export function Header() {
  const { theme, toggle } = useTheme();
  return (
    <header className="no-print sticky top-0 z-30 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <NavLink to="/" end className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brass font-serif text-xl leading-none text-on-brass">
            ♞
          </span>
          <span className="font-serif text-[1.15rem] leading-none tracking-tight text-ink">
            Chess Openings
            <span className="mt-1 block font-sans text-[0.68rem] font-medium uppercase tracking-[0.18em] text-muted">
              Cheat sheet
            </span>
          </span>
        </NavLink>
        <nav className="ml-auto flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navClass}>
            Library
          </NavLink>
          <NavLink to="/cheatsheet" className={navClass}>
            Cheat sheet
          </NavLink>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-panel text-ink hover:border-brass hover:text-brass"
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
    "whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-medium sm:px-3",
    isActive ? "bg-brass-soft text-ink" : "text-muted hover:text-ink",
  );
}
