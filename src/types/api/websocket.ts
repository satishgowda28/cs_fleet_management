import type { ApiVehicle } from "./vehicle";

// Confirmed via live connection: { type: "initial_data", data: ApiVehicle[], timestamp, message }
// on connect. Periodic push type string is unconfirmed (server pushes every ~3min) — any message
// with a `data` array is treated as a full fleet snapshot regardless of `type`.
export interface ApiWebSocketMessage {
  type: string;
  data: ApiVehicle[];
  timestamp: string;
  message?: string;
}
