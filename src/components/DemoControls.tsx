import { cx } from "../lib/cx.ts";

interface DemoControlsProps {
  playing: boolean;
  ply: number;
  total: number;
  speed: number;
  onPlayPause: () => void;
  onBack: () => void;
  onForward: () => void;
  onReset: () => void;
  onEnd: () => void;
  onSpeed: (seconds: number) => void;
}

function ControlButton({
  children,
  onClick,
  disabled,
  primary,
  label,
}: {
  children: string;
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cx(
        "rounded-full border px-3 py-1.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40",
        primary
          ? "border-brass bg-brass text-on-brass hover:brightness-110"
          : "border-line bg-panel text-ink hover:border-brass",
      )}
    >
      {children}
    </button>
  );
}

export function DemoControls({
  playing,
  ply,
  total,
  speed,
  onPlayPause,
  onBack,
  onForward,
  onReset,
  onEnd,
  onSpeed,
}: DemoControlsProps) {
  const atStart = ply === 0;
  const atEnd = ply >= total;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <ControlButton
          primary
          onClick={onPlayPause}
          label={playing ? "Pause" : atEnd ? "Play from the start" : "Play"}
        >
          {playing ? "Pause" : "Play"}
        </ControlButton>
        <ControlButton onClick={onBack} disabled={atStart} label="Step back">
          Back
        </ControlButton>
        <ControlButton onClick={onForward} disabled={atEnd} label="Step forward">
          Forward
        </ControlButton>
        <ControlButton onClick={onReset} disabled={atStart} label="Reset to the start">
          Reset
        </ControlButton>
        <ControlButton onClick={onEnd} disabled={atEnd} label="Jump to the end">
          End
        </ControlButton>
      </div>
      <label className="block text-sm text-muted">
        <span className="mb-1 flex items-center justify-between">
          <span>Seconds per move</span>
          <span className="font-mono text-ink">{speed.toFixed(1)}s</span>
        </span>
        <input
          type="range"
          min={0.5}
          max={3}
          step={0.1}
          value={speed}
          aria-valuetext={`${speed.toFixed(1)} seconds per move`}
          onChange={(event) => onSpeed(Number(event.target.value))}
          className="w-full accent-[var(--accent)]"
        />
      </label>
      <p className="text-xs text-muted">Arrow keys step · space plays and pauses</p>
    </div>
  );
}
