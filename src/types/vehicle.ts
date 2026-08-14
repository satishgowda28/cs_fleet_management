export const VEHICLE_STATUS = {
  delivered: "delivered",
  idle: "idle",
  enRoute: "enRoute",
  default: "default",
} as const;

export type VehicleStatus = (typeof VEHICLE_STATUS)[keyof typeof VEHICLE_STATUS];

// Internal domain shape. This is deliberately decoupled from the backend's wire
// format (see types/api/vehicle.ts + api/normalize/vehicle.ts) — if the API renames
// a field or a status value, only the normalizer changes, not every component that
// reads a Vehicle. `default` is a fallback for any status the API sends that we
// don't recognize (normalizeVehicle maps unknown values to it instead of throwing).
export interface Vehicle {
  id: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  status: VehicleStatus;
  currentSpeed: number;
  destination: string;
  eta?: string;
  lastUpdated: string;
  currentLocation: { lat: number; lng: number };
  batteryLevel: number;
  fuelLevel: number;
}
