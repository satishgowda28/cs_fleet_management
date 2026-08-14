import { apiRequest } from "../../lib/apiClient";
import { normalizeStatistics } from "../../lib/normalizeStatistics";
import type { ApiStatisticsResponse } from "../../types/api/statistics";
import type { Statistics } from "../../types/statistics";

export async function getStatistics(): Promise<Statistics> {
  const res = await apiRequest<ApiStatisticsResponse>("/api/statistics");
  return normalizeStatistics(res.data);
}
