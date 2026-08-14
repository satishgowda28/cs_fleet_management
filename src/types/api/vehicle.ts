// Wire format — matches the live API exactly (confirmed against real
// GET /api/vehicles / GET /api/vehicles/{id} responses). Only api/ should
// import this; everything else uses the normalized types/vehicle.ts shape.
export interface ApiVehicle {
  id: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  status: string;
  destination: string;
  currentLocation: { lat: number; lng: number };
  speed: number;
  lastUpdated: string;
  estimatedArrival: string | null;
  batteryLevel: number;
  fuelLevel: number;
}

export interface ApiVehicleListResponse {
  success: true;
  data: ApiVehicle[];
  total: number;
  timestamp: string;
}

export interface ApiVehicleResponse {
  success: true;
  data: ApiVehicle;
  timestamp: string;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  message: string;
}
