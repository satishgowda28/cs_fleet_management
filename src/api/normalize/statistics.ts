import type { ApiStatistics } from "../../types/api/statistics";
import type { Statistics } from "../../types/statistics";

export function normalizeStatistics(raw: ApiStatistics): Statistics {
  return {
    total: raw.total,
    idle: raw.idle,
    enRoute: raw.en_route,
    delivered: raw.delivered,
    avgSpeed: raw.average_speed,
    lastUpdated: raw.timestamp,
  };
}
