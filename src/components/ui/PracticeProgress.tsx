import { cx } from "../../lib/cx.ts";

/** "2 / 3 lines practiced" as a small badge, or a compact bar for lists. */
export function PracticeProgress({
  done,
  total,
  variant = "badge",
}: {
  done: number;
  total: number;
  variant?: "badge" | "bar";
}) {
  const complete = total > 0 && done >= total;
  const text = `${done} / ${total} lines practiced`;
  if (variant === "bar") {
    return (
      <div>
        <p className="text-sm text-ink-2">{text}</p>
        <div
          role="progressbar"
          aria-label="Lines practiced"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          className="mt-1.5 flex gap-1"
        >
          {Array.from({ length: total }, (_, index) => (
            <span
              key={index}
              className={cx("h-1.5 flex-1 rounded-full", index < done ? "bg-good" : "bg-panel-3")}
            />
          ))}
        </div>
      </div>
    );
  }
  if (done === 0) return null;
  return (
    <span
      className={cx("inline-flex items-center gap-1 text-xs", complete ? "text-good" : "text-ink-2")}
      title={text}
    >
      {complete ? (
        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
          <path d="m2.5 6.5 2.3 2.2L9.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
      {done}/{total} lines
      <span className="sr-only"> practiced</span>
    </span>
  );
}
