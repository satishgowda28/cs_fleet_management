import { apiRequest } from "../../lib/apiClient";
import { normalizeVehicle, STATUS_TO_API } from "../../lib/normalizeVehicle";
import type { ApiVehicleListResponse } from "../../types/api/vehicle";
import type { Vehicle, VehicleStatus } from "../../types/vehicle";

interface GetVehiclesParams {
  status?: VehicleStatus;
  limit?: number;
}

export async function getVehicles(params: GetVehiclesParams = {}): Promise<Vehicle[]> {
  const query = new URLSearchParams();
  const wireStatus = params.status ? STATUS_TO_API[params.status] : undefined;
  if (wireStatus) query.set("status", wireStatus);
  if (params.limit) query.set("limit", String(params.limit));

  const qs = query.toString();
  const res = await apiRequest<ApiVehicleListResponse>(`/api/vehicles${qs ? `?${qs}` : ""}`);
  return res.data.map(normalizeVehicle);
}
