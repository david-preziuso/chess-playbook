import { useEffect, useRef, useState } from "react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  /** Wait this long after the last keystroke before calling onChange. */
  debounceMs?: number;
}

export function SearchInput({ value, onChange, debounceMs = 0 }: SearchInputProps) {
  const [draft, setDraft] = useState(value);
  const [synced, setSynced] = useState(value);
  // Follow outside changes (Clear all, a link) without fighting the user's typing.
  if (value !== synced) {
    setSynced(value);
    setDraft(value);
  }

  const latest = useRef(onChange);
  useEffect(() => {
    latest.current = onChange;
  });

  useEffect(() => {
    if (draft === value) return;
    const timer = window.setTimeout(() => latest.current(draft), debounceMs);
    return () => window.clearTimeout(timer);
  }, [draft, value, debounceMs]);

  return (
    <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-2 focus-within:border-brass">
      <SearchIcon />
      <span className="sr-only">Search openings</span>
      <input
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Search by name, ECO, or move…"
        className="w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
      />
    </label>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-muted" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
