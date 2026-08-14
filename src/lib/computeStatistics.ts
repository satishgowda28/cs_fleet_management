import type { Vehicle } from "../types/vehicle";
import type { Statistics } from "../types/statistics";

// Derives fleet-wide stats from a full vehicle snapshot — used when the
// WebSocket pushes vehicles but no separate statistics payload.
export function computeStatistics(vehicles: Vehicle[]): Statistics {
  const total = vehicles.length;
  const idle = vehicles.filter((v) => v.status === "idle").length;
  const enRoute = vehicles.filter((v) => v.status === "enRoute").length;
  const delivered = vehicles.filter((v) => v.status === "delivered").length;
  const avgSpeed = total === 0 ? 0 : vehicles.reduce((sum, v) => sum + v.currentSpeed, 0) / total;

  return {
    total,
    idle,
    enRoute,
    delivered,
    avgSpeed,
    lastUpdated: new Date().toISOString(),
  };
}
