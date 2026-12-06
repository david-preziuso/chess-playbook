import { useEffect, useRef } from "react";
import { CloseIcon } from "./icons.tsx";

const SHORTCUTS: ReadonlyArray<{ keys: string[]; action: string }> = [
  { keys: ["Space", "K"], action: "Play or pause" },
  { keys: ["←", "J"], action: "Previous move" },
  { keys: ["→", "L"], action: "Next move" },
  { keys: ["Home"], action: "Go to the start" },
  { keys: ["End"], action: "Go to the end" },
  { keys: ["0–9"], action: "Jump to 0%–90% of the line" },
  { keys: ["Shift <"], action: "Slower" },
  { keys: ["Shift >"], action: "Faster" },
  { keys: ["C"], action: "Captions on or off" },
  { keys: ["F"], action: "Full screen" },
  { keys: ["?"], action: "Show or hide this list" },
];

export function ShortcutsOverlay({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    return () => previous?.focus();
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="player-shortcuts-title"
      className="player-fade absolute inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-full w-full max-w-sm overflow-auto rounded-2xl border border-white/10 bg-player-surface p-4 text-white shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="player-shortcuts-title" className="font-serif text-xl">
            Keyboard shortcuts
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-lg text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-player-accent"
          >
            <CloseIcon />
          </button>
        </div>
        <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1.5 text-sm">
          {SHORTCUTS.map((shortcut) => (
            <div key={shortcut.action} className="contents">
              <dt className="flex gap-1">
                {shortcut.keys.map((key) => (
                  <kbd
                    key={key}
                    className="min-w-7 rounded-md border border-white/20 bg-white/10 px-1.5 py-0.5 text-center font-mono text-xs text-white"
                  >
                    {key}
                  </kbd>
                ))}
              </dt>
              <dd className="text-white/80">{shortcut.action}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
