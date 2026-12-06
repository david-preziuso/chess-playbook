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
          "pointer-events-none invisible absolute bottom-full z-30 mb-2 w-64 rounded-lg border border-line bg-panel-2 p-2.5 text-left text-[11px] font-normal normal-case leading-snug tracking-normal text-ink opacity-0 shadow-lg transition-opacity",
          "group-hover/tip:visible group-hover/tip:opacity-100 group-focus-within/tip:visible group-focus-within/tip:opacity-100",
          align === "right" ? "right-0" : "left-0",
        )}
      >
        {text}
      </span>
    </span>
  );
}
