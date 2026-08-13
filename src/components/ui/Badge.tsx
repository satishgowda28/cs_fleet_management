import { type HTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
import type { VehicleStatus } from "../../types/vehicle";

const BADGE_STATUS_CLASSES: Record<VehicleStatus, string> = {
  delivered: "bg-green-100 text-green-800",
  idle: "bg-amber-100 text-amber-800",
  enRoute: "bg-blue-100 text-blue-800",
  moving: "bg-blue-100 text-blue-800",
  default: "bg-gray-100 text-gray-800",
};

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide",
  {
    variants: {
      status: BADGE_STATUS_CLASSES,
    },
    defaultVariants: {
      status: "default",
    },
  }
);

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  status?: VehicleStatus;
}

export function Badge({ className, status, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ status, className }))} {...props} />;
}
