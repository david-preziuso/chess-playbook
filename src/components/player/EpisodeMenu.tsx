import { fullMoveCount } from "../../lib/playerText.ts";
import type { StudyLine } from "../../types.ts";
import { EpisodesIcon } from "./icons.tsx";
import { MenuPopover } from "./MenuPopover.tsx";

interface EpisodeMenuProps {
  lines: readonly StudyLine[];
  lineId: string;
  onSelect: (id: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  buttonClassName: string;
}

/** The main line and its variations, listed like the episodes of a series. */
export function EpisodeMenu({ lines, lineId, onSelect, open, onOpenChange, buttonClassName }: EpisodeMenuProps) {
  const current = lines.find((line) => line.id === lineId);
  return (
    <MenuPopover
      open={open}
      onOpenChange={onOpenChange}
      label={`Episodes: ${current?.name ?? "Main line"}`}
      title="Episodes"
      trigger={<EpisodesIcon className="text-[1.3rem]" />}
      triggerClassName={buttonClassName}
      items={lines.map((line, index) => {
        const count = fullMoveCount(line.moves);
        return {
          key: line.id,
          label: (
            <>
              <span className="mr-1.5 font-mono text-xs text-white/45">{index + 1}</span>
              {line.name}
            </>
          ),
          detail: `${count} ${count === 1 ? "move" : "moves"}`,
          selected: line.id === lineId,
          onSelect: () => onSelect(line.id),
        };
      })}
    />
  );
}
