import { cn } from "../../lib/utils";
import type { WebSocketStatus } from "../../hooks/service/useWebSocket";

interface LiveIndicatorProps {
  status: WebSocketStatus;
  variant?: "pill" | "inline";
  className?: string;
}

const STATUS_TEXT: Record<WebSocketStatus, { pill: string; inline: string }> = {
  open: { pill: "Live Updates Active", inline: "Live" },
  connecting: { pill: "Connecting…", inline: "Connecting" },
  closed: { pill: "Connection Lost", inline: "Offline" },
  error: { pill: "Connection Error", inline: "Offline" },
  disconnected: { pill: "Live Updates Unavailable", inline: "Offline" },
};

const STATUS_COLOR: Record<WebSocketStatus, string> = {
  open: "text-green-600",
  connecting: "text-yellow-600",
  closed: "text-gray-500",
  error: "text-red-600",
  disconnected: "text-red-600",
};

const DOT_COLOR: Record<WebSocketStatus, string> = {
  open: "bg-green-600",
  connecting: "bg-yellow-500",
  closed: "bg-gray-400",
  error: "bg-red-600",
  disconnected: "bg-red-600",
};

function StatusDot({ status }: { status: WebSocketStatus }) {
  if (status !== "open") {
    return <span className={cn("h-2 w-2 rounded-full", DOT_COLOR[status])} />;
  }
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
    </span>
  );
}

export function LiveIndicator({ status, variant = "inline", className }: LiveIndicatorProps) {
  if (variant === "pill") {
    return (
      <div
        className={cn(
          "flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm font-medium",
          STATUS_COLOR[status],
          className
        )}
      >
        <StatusDot status={status} />
        {STATUS_TEXT[status].pill}
      </div>
    );
  }

  return (
    <span className={cn("flex items-center gap-1.5 text-sm font-medium", STATUS_COLOR[status], className)}>
      <StatusDot status={status} />
      {STATUS_TEXT[status].inline}
    </span>
  );
}
