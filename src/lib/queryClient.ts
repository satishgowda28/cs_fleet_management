import { QueryClient } from "@tanstack/react-query";

// refetchOnWindowFocus off: the WebSocket already pushes live vehicle/statistics
// data into this cache, so a focus-triggered refetch would just be a redundant
// REST call racing the socket.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});
