import { useId } from "react";
import { cx } from "../lib/cx.ts";

interface InfoTipProps {
  label: string;
  text: string;
  align?: "left" | "right";
}

export function InfoTip({ label, text, align = "right" }: InfoTipProps) {
  const id = useId();
  return (
    <span className="no-print group/tip relative z-10 inline-flex">
      <button
        type="button"
        aria-label={label}
        aria-describedby={id}
        title={text}
        className="grid h-4 w-4 place-items-center rounded-full border border-line font-serif text-[10px] italic leading-none text-muted hover:border-brass hover:text-ink"
      >
        i
      </button>
      <span
        id={id}
        role="tooltip"
        className={cx(
          // Hidden (not just invisible) while closed: an invisible box still widens the page on phones.
          "pointer-events-none absolute bottom-full z-30 mb-2 hidden w-56 max-w-[calc(100vw-2rem)] rounded-lg border border-line bg-panel-2 p-2.5 text-left text-[11px] font-normal normal-case leading-snug tracking-normal text-ink shadow-lg",
          "group-hover/tip:block group-focus-within/tip:block",
          align === "right" ? "right-0" : "left-0",
        )}
      >
        {text}
      </span>
    </span>
  );
}
