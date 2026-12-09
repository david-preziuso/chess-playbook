import { cx } from "../../lib/cx.ts";

interface RepertoireStarProps {
  name: string;
  starred: boolean;
  onToggle: () => void;
  /** "icon": a round icon button. "button": with a text label, for the opening page. */
  variant?: "icon" | "button";
}

/** Adds an opening to My Repertoire, or takes it out. */
export function RepertoireStar({ name, starred, onToggle, variant = "icon" }: RepertoireStarProps) {
  const label = starred ? `Remove ${name} from your repertoire` : `Add ${name} to your repertoire`;
  if (variant === "button") {
    return (
      <button
        type="button"
        aria-pressed={starred}
        onClick={onToggle}
        className={cx(
          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
          starred ? "border-brass bg-brass-soft text-ink" : "border-line bg-panel text-ink-2 hover:border-line-strong hover:text-ink",
        )}
      >
        <StarIcon filled={starred} className={starred ? "text-brass" : "text-muted"} />
        {starred ? "In your repertoire" : "Add to repertoire"}
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={starred}
      aria-label={label}
      title={label}
      onClick={(event) => {
        // The star sits inside a card that is one big link.
        event.preventDefault();
        event.stopPropagation();
        onToggle();
      }}
      className={cx(
        "grid h-8 w-8 place-items-center rounded-full transition-colors",
        starred ? "text-brass hover:bg-brass-soft" : "text-muted hover:bg-panel-2 hover:text-ink",
      )}
    >
      <StarIcon filled={starred} />
    </button>
  );
}

function StarIcon({ filled, className }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cx("h-[18px] w-[18px]", className)} aria-hidden="true">
      <path
        d="m10 2.4 2.3 4.7 5.2.8-3.75 3.65.9 5.15L10 14.27 5.35 16.7l.9-5.15L2.5 7.9l5.2-.8z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
