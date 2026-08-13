export type Level = "danger" | "warning" | "good";

export const LEVEL_THRESHOLDS = { danger: 20, warning: 50 } as const;

export function getLevel(value: number): Level {
  if (value <= LEVEL_THRESHOLDS.danger) return "danger";
  if (value < LEVEL_THRESHOLDS.warning) return "warning";
  return "good";
}

export const LEVEL_COLOR: Record<Level, string> = {
  danger: "bg-red-500",
  warning: "bg-amber-500",
  good: "bg-green-500",
};
