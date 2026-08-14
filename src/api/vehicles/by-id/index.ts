import { apiRequest } from "../../../lib/apiClient";
import { normalizeVehicle } from "../../../lib/normalizeVehicle";
import type { ApiVehicleResponse } from "../../../types/api/vehicle";
import type { Vehicle } from "../../../types/vehicle";

export async function getVehicleById(id: string): Promise<Vehicle> {
  const res = await apiRequest<ApiVehicleResponse>(`/api/vehicles/${id}`);
  return normalizeVehicle(res.data);
}
