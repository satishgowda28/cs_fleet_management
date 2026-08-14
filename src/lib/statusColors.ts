import type { VehicleStatus } from "../types/vehicle";

export const STATUS_DOT_COLOR: Record<VehicleStatus, string> = {
  delivered: "bg-green-500",
  idle: "bg-amber-500",
  enRoute: "bg-blue-500",
  default: "bg-gray-400",
};

export const STATUS_LABEL: Record<VehicleStatus, string> = {
  delivered: "Delivered",
  idle: "Idle",
  enRoute: "En Route",
  default: "Unknown",
};
