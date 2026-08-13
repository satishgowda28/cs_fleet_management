import { cn } from "../../lib/utils";

interface LiveIndicatorProps {
  variant?: "pill" | "inline";
  className?: string;
}

function PulsingDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
    </span>
  );
}

export function LiveIndicator({ variant = "inline", className }: LiveIndicatorProps) {
  if (variant === "pill") {
    return (
      <div
        className={cn(
          "flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm font-medium text-green-700",
          className
        )}
      >
        <PulsingDot />
        Live Updates Active
      </div>
    );
  }

  return (
    <span className={cn("flex items-center gap-1.5 text-sm font-medium text-green-600", className)}>
      <PulsingDot />
      Live
    </span>
  );
}
