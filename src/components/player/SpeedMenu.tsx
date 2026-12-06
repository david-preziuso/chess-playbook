import { formatRate } from "../../lib/playerText.ts";
import { SPEED_RATES, secondsPerMove, type SpeedRate } from "../../lib/storage.ts";
import { MenuPopover } from "./MenuPopover.tsx";

interface SpeedMenuProps {
  rate: SpeedRate;
  onRate: (rate: SpeedRate) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  buttonClassName: string;
}

export function SpeedMenu({ rate, onRate, open, onOpenChange, buttonClassName }: SpeedMenuProps) {
  return (
    <MenuPopover
      open={open}
      onOpenChange={onOpenChange}
      label={`Playback speed: ${formatRate(rate)}`}
      title="Speed"
      trigger={<span className="min-w-[2.4rem] font-mono text-[0.8rem] font-semibold tabular-nums">{formatRate(rate)}</span>}
      triggerClassName={buttonClassName}
      items={SPEED_RATES.map((option) => ({
        key: String(option),
        label: option === 1 ? "1x · Normal" : formatRate(option),
        detail: `${Number(secondsPerMove(option).toFixed(2))}s / move`,
        selected: option === rate,
        onSelect: () => onRate(option),
      }))}
    />
  );
}
