import { MASTER_GAMES } from "../data/usage.ts";
import { formatMoves } from "../lib/notation.ts";
import { formatGames, formatShare, formatSlice, usageBar, usageOf } from "../lib/usage.ts";

export function UsageStat({ openingId, variant = "card" }: { openingId: string; variant?: "card" | "detail" }) {
  const usage = usageOf(openingId);
  const width = `${usageBar(usage)}%`;

  if (variant === "detail") {
    return (
      <section className="rounded-2xl border border-line bg-panel p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-serif text-xl">How often it is played</h2>
          <p className="font-mono text-lg text-brass">{formatShare(usage)}</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
          <div className="h-full rounded-full bg-brass" style={{ width }} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink">
          {formatShare(usage)} of master games reach this opening, the position after {formatMoves(usage.moves)}. That is{" "}
          {formatGames(usage.games)} of {formatGames(MASTER_GAMES)} games.
        </p>
        <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
          <Result label="White" value={formatSlice(usage.white, usage.games)} />
          <Result label="Draws" value={formatSlice(usage.draws, usage.games)} />
          <Result label="Black" value={formatSlice(usage.black, usage.games)} />
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Lichess masters database. The share is games that reached the opening, not the longer main line on the board.
        </p>
      </section>
    );
  }

  return (
    <span className="block">
      <span className="flex items-baseline justify-between gap-2 text-xs">
        <span className="text-muted">Master games</span>
        <span className="font-mono text-ink">{formatShare(usage)}</span>
      </span>
      <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
        <span className="block h-full rounded-full bg-brass" style={{ width }} />
      </span>
    </span>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-panel-2 px-2 py-2">
      <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm text-ink">{value}</dd>
    </div>
  );
}
