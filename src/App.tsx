import { lazy, Suspense } from "react";
import { Truck } from "lucide-react";
import { Header } from "./components/fleet/Header";
import { ReconnectBanner } from "./components/fleet/ReconnectBanner";
import { Sidebar } from "./components/fleet/Sidebar";
import { LiveIndicator } from "./components/fleet/LiveIndicator";
import { StatusFilterPanel } from "./components/fleet/StatusFilterPanel";
import { StatsGrid } from "./components/fleet/StatsGrid";
import { VehicleTable } from "./components/fleet/VehicleTable";
import { STATUS_DOT_COLOR } from "./lib/statusColors";
import { useVehicles } from "./hooks/service/useVehicles";
import { useStatistics } from "./hooks/service/useStatistics";
import { useWebSocket } from "./hooks/service/useWebSocket";
import { useLayout } from "./context/LayoutContext";
import { useFleet } from "./context/FleetContext";
import type { VehicleStatus } from "./types/vehicle";

const VehicleDetailModal = lazy(() =>
  import("./components/fleet/VehicleDetailModal").then((m) => ({ default: m.VehicleDetailModal }))
);

function App() {
  const { sidebarOpen, openSidebar, closeSidebar } = useLayout();
  const { filterValue, setFilter, selectedVehicleId, selectVehicle, clearSelectedVehicle } = useFleet();
  const { status: liveStatus } = useWebSocket();

  const vehiclesQuery = useVehicles({
    status: filterValue === "all" ? undefined : (filterValue as VehicleStatus),
    limit: 100,
  });
  const statisticsQuery = useStatistics();
  const stats = statisticsQuery.data;
  const selectedVehicle = vehiclesQuery.data?.find((v) => v.id === selectedVehicleId) ?? null;

  return (
    <div className="flex h-screen flex-col bg-gray-50">
      <Header onMenuClick={openSidebar} icon={<Truck size={18} />}>
        <div>
          <h1 className="text-base font-bold leading-tight text-gray-900">Fleet Tracking Dashboard</h1>
          <p className="text-xs text-gray-500">Real-time vehicle monitoring • LogiNext Case Study</p>
        </div>
      </Header>
      {liveStatus === "disconnected" && <ReconnectBanner />}
      <div className="flex flex-1 min-h-0">
        <Sidebar open={sidebarOpen} onClose={closeSidebar}>
          <div className="space-y-4">
            <LiveIndicator variant="pill" status={liveStatus} />
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Filter by Status
              </h3>
              <StatusFilterPanel
                value={filterValue}
                onChange={setFilter}
                options={[
                  {
                    value: "all",
                    label: "All",
                    count: stats?.total ?? 0,
                    dotClassName: STATUS_DOT_COLOR.default,
                  },
                  {
                    value: "idle",
                    label: "Idle",
                    count: stats?.idle ?? 0,
                    dotClassName: STATUS_DOT_COLOR.idle,
                  },
                  {
                    value: "enRoute",
                    label: "En Route",
                    count: stats?.enRoute ?? 0,
                    dotClassName: STATUS_DOT_COLOR.enRoute,
                  },
                  {
                    value: "delivered",
                    label: "Delivered",
                    count: stats?.delivered ?? 0,
                    dotClassName: STATUS_DOT_COLOR.delivered,
                  },
                ]}
              />
            </div>
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Fleet Statistics
              </h3>
              {stats ? (
                <StatsGrid
                  total={stats.total}
                  avgSpeed={`${Math.round(stats.avgSpeed)} mph`}
                  enRoute={stats.enRoute}
                  lastUpdate={new Date(stats.lastUpdated).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                />
              ) : (
                <p className="text-sm text-gray-500">
                  {statisticsQuery.isError ? "Failed to load statistics." : "Loading statistics…"}
                </p>
              )}
            </div>
          </div>
        </Sidebar>

        <main className="min-w-0 flex-1 overflow-y-auto p-4">
          {vehiclesQuery.isLoading && <p className="text-sm text-gray-500">Loading vehicles…</p>}
          {vehiclesQuery.isError && (
            <p className="text-sm text-red-600">Failed to load vehicles. Please try again.</p>
          )}
          {vehiclesQuery.data && (
            <VehicleTable
              vehicles={vehiclesQuery.data}
              liveStatus={liveStatus}
              onRowClick={(vehicle) => selectVehicle(vehicle.id)}
            />
          )}
        </main>
      </div>

      {selectedVehicle && (
        <Suspense fallback={null}>
          <VehicleDetailModal vehicle={selectedVehicle} onClose={clearSelectedVehicle} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
