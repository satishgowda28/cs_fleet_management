import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { normalizeVehicle } from "../../api/normalize/vehicle";
import { computeStatistics } from "../../lib/computeStatistics";
import type { ApiWebSocketMessage } from "../../types/api/websocket";
import type { Vehicle, VehicleStatus } from "../../types/vehicle";

const WS_URL = "wss://case-study-26cf.onrender.com";
const BASE_RECONNECT_DELAY_MS = 1000;
const MAX_RECONNECT_DELAY_MS = 30000;
const MAX_RECONNECT_ATTEMPTS = 5;

export type WebSocketStatus = "connecting" | "open" | "closed" | "error" | "disconnected";

export function useWebSocket() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<WebSocketStatus>("connecting");

  useEffect(() => {
    let ws: WebSocket;
    let reconnectTimeout: ReturnType<typeof setTimeout>;
    let attempt = 0;
    let stopped = false;

    const connect = () => {
      ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        attempt = 0;
        setStatus("open");
      };

      ws.onerror = () => setStatus("error");

      ws.onclose = () => {
        if (stopped) return;
        if (attempt >= MAX_RECONNECT_ATTEMPTS) {
          setStatus("disconnected");
          return;
        }
        setStatus("closed");
        const delay = Math.min(BASE_RECONNECT_DELAY_MS * 2 ** attempt, MAX_RECONNECT_DELAY_MS);
        attempt++;
        reconnectTimeout = setTimeout(connect, delay);
      };

      ws.onmessage = (event) => {
        let raw: ApiWebSocketMessage;
        try {
          raw = JSON.parse(event.data);
        } catch {
          return;
        }
        if (!Array.isArray(raw.data)) return;

        const vehicles = raw.data.map(normalizeVehicle);

        const matches = queryClient.getQueriesData<Vehicle[]>({ queryKey: ["vehicles"] });
        for (const [key] of matches) {
          const params = (key[1] ?? {}) as { status?: VehicleStatus; limit?: number };
          let next = vehicles;
          if (params.status) next = next.filter((v) => v.status === params.status);
          if (params.limit) next = next.slice(0, params.limit);
          queryClient.setQueryData(key, next);
        }

        queryClient.setQueryData(["statistics"], computeStatistics(vehicles));
      };
    };

    connect();

    return () => {
      stopped = true;
      clearTimeout(reconnectTimeout);
      ws.close();
    };
  }, [queryClient]);

  return { status };
}
