import type { ApiVehicle } from "../../types/api/vehicle";
import type { Vehicle, VehicleStatus } from "../../types/vehicle";
import { VEHICLE_STATUS } from "../../types/vehicle";

const STATUS_FROM_API: Record<string, VehicleStatus> = {
  idle: VEHICLE_STATUS.idle,
  en_route: VEHICLE_STATUS.enRoute,
  delivered: VEHICLE_STATUS.delivered,
};

// Inverse of STATUS_FROM_API, for building request query params from our
// internal status values. "default" has no wire equivalent (fallback-only).
export const STATUS_TO_API: Partial<Record<VehicleStatus, string>> = Object.fromEntries(
  Object.entries(STATUS_FROM_API).map(([wire, internal]) => [internal, wire])
);

export function normalizeVehicle(raw: ApiVehicle): Vehicle {
  return {
    id: raw.id,
    vehicleNumber: raw.vehicleNumber,
    driverName: raw.driverName,
    driverPhone: raw.driverPhone,
    status: STATUS_FROM_API[raw.status] ?? VEHICLE_STATUS.default,
    currentSpeed: raw.speed,
    destination: raw.destination,
    eta: raw.estimatedArrival ?? undefined,
    lastUpdated: raw.lastUpdated,
    currentLocation: raw.currentLocation,
    batteryLevel: raw.batteryLevel,
    fuelLevel: raw.fuelLevel,
  };
}
