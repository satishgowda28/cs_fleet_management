export const VEHICLE_STATUS = {
  delivered: "delivered",
  idle: "idle",
  enRoute: "enRoute",
  moving: "moving",
  default: "default",
} as const;

export type VehicleStatus = (typeof VEHICLE_STATUS)[keyof typeof VEHICLE_STATUS];

// Best-guess shape from the UX screens / Swagger screenshot — confirm against
// GET /api/vehicles response and adjust before wiring up the real API client.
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
