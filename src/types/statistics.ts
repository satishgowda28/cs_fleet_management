// Internal domain shape — see types/api/statistics.ts + api/normalize/statistics.ts
// for the wire format this is translated from.
export interface Statistics {
  total: number;
  idle: number;
  enRoute: number;
  delivered: number;
  avgSpeed: number;
  lastUpdated: string;
}
