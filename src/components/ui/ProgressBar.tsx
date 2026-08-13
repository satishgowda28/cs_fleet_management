import { cn } from "../../lib/utils";
import { getLevel, LEVEL_COLOR } from "../../lib/levels";

interface ProgressBarProps {
  value: number;
  className?: string;
}

export function ProgressBar({ value, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const level = getLevel(clamped);
  return (
    <div
      data-level={level}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-gray-200", className)}
    >
      <div className={cn("h-full rounded-full", LEVEL_COLOR[level])} style={{ width: `${clamped}%` }} />
    </div>
  );
}
