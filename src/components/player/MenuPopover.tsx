import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../../lib/cx.ts";

export interface MenuItem {
  key: string;
  label: ReactNode;
  detail?: ReactNode;
  selected: boolean;
  onSelect: () => void;
}

interface MenuPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Accessible name of the trigger, e.g. "Playback speed: 1x". */
  label: string;
  title: string;
  trigger: ReactNode;
  triggerClassName?: string;
  items: readonly MenuItem[];
  align?: "left" | "right";
}

/**
 * A control-bar button that opens a small menu above it, like the speed and
 * episode menus on a video player. Arrow keys move between items, Escape and
 * a click outside close it.
 */
export function MenuPopover({
  open,
  onOpenChange,
  label,
  title,
  trigger,
  triggerClassName,
  items,
  align = "right",
}: MenuPopoverProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const selected = menuRef.current?.querySelector<HTMLElement>('[aria-checked="true"]');
    (selected ?? menuRef.current?.querySelector<HTMLElement>("[role=menuitemradio]"))?.focus();

    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && rootRef.current?.contains(event.target)) return;
      onOpenChange(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open, onOpenChange]);

  const close = () => {
    onOpenChange(false);
    triggerRef.current?.focus();
  };

  const onMenuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const options = [...(menuRef.current?.querySelectorAll<HTMLElement>("[role=menuitemradio]") ?? [])];
    const index = options.indexOf(document.activeElement as HTMLElement);
    let target: HTMLElement | undefined;
    if (event.key === "ArrowDown") target = options[(index + 1) % options.length];
    else if (event.key === "ArrowUp") target = options[(index - 1 + options.length) % options.length];
    else if (event.key === "Home") target = options[0];
    else if (event.key === "End") target = options[options.length - 1];
    else if (event.key === "Escape" || event.key === "Tab") {
      if (event.key === "Escape") event.preventDefault();
      event.stopPropagation();
      close();
      return;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      // Keep the player's move-stepping shortcuts out of an open menu.
      event.stopPropagation();
      return;
    } else {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    target?.focus();
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        title={title}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => onOpenChange(!open)}
        className={triggerClassName}
      >
        {trigger}
      </button>
      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={title}
          onKeyDown={onMenuKey}
          className={cx(
            "player-pop absolute bottom-full z-40 mb-3 max-h-[min(18rem,60cqh)] w-max min-w-44 max-w-[min(18rem,calc(100cqw-1.5rem))] overflow-auto rounded-xl border border-white/10 bg-player-surface/95 p-1.5 text-left shadow-2xl shadow-black/60 backdrop-blur",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          <p className="px-2.5 pb-1 pt-1.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-white/55">
            {title}
          </p>
          {items.map((item) => (
            <button
              key={item.key}
              type="button"
              role="menuitemradio"
              aria-checked={item.selected}
              tabIndex={-1}
              onClick={() => {
                item.onSelect();
                close();
              }}
              className={cx(
                "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm outline-none",
                "hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none",
                item.selected ? "text-player-accent" : "text-white/90",
              )}
            >
              <span className="w-3.5 shrink-0 text-center" aria-hidden="true">
                {item.selected ? "•" : ""}
              </span>
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {item.detail ? <span className="shrink-0 text-xs text-white/55">{item.detail}</span> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
