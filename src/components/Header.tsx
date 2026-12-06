import { NavLink } from "react-router-dom";
import { useTheme } from "../hooks/useTheme.ts";
import { cx } from "../lib/cx.ts";

export function Header() {
  const { theme, toggle } = useTheme();
  return (
    <header className="no-print sticky top-0 z-30 border-b border-line/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <NavLink to="/" end className="flex items-center gap-2.5">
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
            className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm font-medium text-ink hover:border-brass"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}

function navClass({ isActive }: { isActive: boolean }) {
  return cx(
    "rounded-full px-3 py-1.5 text-sm font-medium",
    isActive ? "bg-brass-soft text-ink" : "text-muted hover:text-ink",
  );
}
