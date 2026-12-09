import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../../lib/cx.ts";

export interface ChipOption<T extends string> {
  value: T;
  /** Plain text, for the chip and for screen readers. */
  text: string;
  /** Optional richer label for the list, e.g. with a color dot. */
  label?: ReactNode;
}

interface FilterChipProps<T extends string> {
  /** What the chip filters, e.g. "Color". Shown while it is unset. */
  label: string;
  /** What "unset" means in the list, e.g. "Any color". */
  anyText: string;
  value: T | "all";
  options: readonly ChipOption<T>[];
  onChange: (value: T | "all") => void;
}

const MENU_WIDTH = 184;

/**
 * A compact dropdown filter. Neutral while unset; once set it shows the value
 * in the accent style, with an × that clears it. The list is a listbox:
 * arrow keys, Home/End, Enter or Space to choose, Escape to close.
 */
export function FilterChip<T extends string>({ label, anyText, value, options, onChange }: FilterChipProps<T>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const all: ChipOption<T | "all">[] = [{ value: "all", text: anyText }, ...options];
  const selected = options.find((option) => option.value === value);

  const show = () => {
    setActiveIndex(Math.max(0, all.findIndex((option) => option.value === value)));
    setOpen(true);
  };

  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  const choose = (next: T | "all") => {
    onChange(next);
    close(true);
  };

  // The menu is fixed to the viewport, so a horizontally scrolling chip row can't clip it.
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const left = Math.min(Math.max(8, rect.left), window.innerWidth - MENU_WIDTH - 8);
      setPosition({ top: rect.bottom + 6, left });
    };
    place();
    listRef.current?.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && rootRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    const onScroll = (event: Event) => {
      if (event.target instanceof Node && listRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  const onTriggerKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      show();
    }
  };

  const onListKey = (event: KeyboardEvent<HTMLUListElement>) => {
    const last = all.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, activeIndex + 1),
      ArrowUp: Math.max(0, activeIndex - 1),
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      setActiveIndex(moves[event.key]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(all[activeIndex].value);
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    } else if (event.key === "Tab") {
      close(false);
    }
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <div
        className={cx(
          "inline-flex items-stretch rounded-full border text-sm transition-colors",
          selected ? "border-brass bg-brass-soft text-ink" : "border-line bg-panel text-ink-2 hover:border-line-strong",
        )}
      >
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-label={selected ? `${label}: ${selected.text}` : `${label}: any`}
          onClick={() => (open ? close(false) : show())}
          onKeyDown={onTriggerKey}
          className={cx(
            "inline-flex items-center gap-1.5 whitespace-nowrap py-1.5 font-medium",
            selected ? "rounded-l-full pl-3 pr-1.5" : "rounded-full px-3",
          )}
        >
          {selected ? (selected.label ?? selected.text) : label}
          {selected ? null : <Caret />}
        </button>
        {selected ? (
          <button
            type="button"
            onClick={() => onChange("all")}
            aria-label={`Clear ${label.toLowerCase()} filter`}
            title={`Clear ${label.toLowerCase()} filter`}
            className="grid w-7 place-items-center rounded-r-full text-base leading-none text-muted hover:text-ink"
          >
            <span aria-hidden="true">×</span>
          </button>
        ) : null}
      </div>
      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${listId}-${activeIndex}`}
          onKeyDown={onListKey}
          style={{ position: "fixed", top: position?.top ?? 0, left: position?.left ?? 0, width: MENU_WIDTH }}
          className="z-50 rounded-xl border border-line bg-panel p-1 shadow-lg outline-none"
        >
          {all.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                data-index={index}
                role="option"
                aria-selected={isSelected}
                onPointerMove={() => setActiveIndex(index)}
                onClick={() => choose(option.value)}
                className={cx(
                  "flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-sm",
                  index === activeIndex ? "bg-panel-3 text-ink" : "text-ink-2",
                )}
              >
                <span className="inline-flex items-center gap-1.5">{option.label ?? option.text}</span>
                {isSelected ? <Check /> : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

function Caret() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 text-muted" aria-hidden="true">
      <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 12 12" className="h-3 w-3 text-brass" aria-hidden="true">
      <path d="m2.5 6.5 2.3 2.2L9.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
