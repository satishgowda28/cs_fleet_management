import { useQuery } from "@tanstack/react-query";
import { getVehicles } from "../../api/vehicles";
import type { VehicleStatus } from "../../types/vehicle";

interface UseVehiclesParams {
  status?: VehicleStatus;
  limit?: number;
}

export function useVehicles(params: UseVehiclesParams = {}) {
  return useQuery({
    queryKey: ["vehicles", params],
    queryFn: () => getVehicles(params),
  });
}
