import { useState } from "react";
import { Header } from "./components/fleet/Header";
import { Sidebar } from "./components/fleet/Sidebar";
import { LiveIndicator } from "./components/fleet/LiveIndicator";
import { StatusFilterPanel } from "./components/fleet/StatusFilterPanel";
import { StatsGrid } from "./components/fleet/StatsGrid";
import { VehicleTable } from "./components/fleet/VehicleTable";
import { VehicleDetailModal } from "./components/fleet/VehicleDetailModal";
import { STATUS_DOT_COLOR } from "./lib/statusColors";
import type { Vehicle, VehicleStatus } from "./types/vehicle";

const SAMPLE_VEHICLES: Vehicle[] = [
  {
    id: "1",
    vehicleNumber: "FL-001",
    driverName: "John Smith",
    driverPhone: "+12498303604",
    status: "delivered",
    currentSpeed: 0,
    destination: "Residential Complex A",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.7579, lng: -122.434 },
    batteryLevel: 20,
    fuelLevel: 44,
  },
  {
    id: "2",
    vehicleNumber: "FL-002",
    driverName: "Maria Garcia",
    driverPhone: "+12498303605",
    status: "delivered",
    currentSpeed: 0,
    destination: "Hotel Downtown",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.7455, lng: -122.4885 },
    batteryLevel: 55,
    fuelLevel: 80,
  },
  {
    id: "3",
    vehicleNumber: "FL-003",
    driverName: "David Chen",
    driverPhone: "+12498303606",
    status: "idle",
    currentSpeed: 0,
    destination: "University Campus",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.8524, lng: -122.4413 },
    batteryLevel: 70,
    fuelLevel: 60,
  },
  {
    id: "4",
    vehicleNumber: "FL-004",
    driverName: "Sarah Johnson",
    driverPhone: "+12498303607",
    status: "delivered",
    currentSpeed: 0,
    destination: "Industrial District",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.8053, lng: -122.4895 },
    batteryLevel: 65,
    fuelLevel: 50,
  },
  {
    id: "5",
    vehicleNumber: "FL-005",
    driverName: "Michael Brown",
    driverPhone: "+12498303608",
    status: "idle",
    currentSpeed: 0,
    destination: "Warehouse District",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.7908, lng: -122.3435 },
    batteryLevel: 40,
    fuelLevel: 30,
  },
  {
    id: "6",
    vehicleNumber: "FL-006",
    driverName: "Lisa Wang",
    driverPhone: "+12498303609",
    status: "enRoute",
    currentSpeed: 28,
    destination: "Sports Stadium",
    eta: "12 min",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.8045, lng: -122.5096 },
    batteryLevel: 82,
    fuelLevel: 90,
  },
  {
    id: "7",
    vehicleNumber: "FL-007",
    driverName: "Robert Davis",
    driverPhone: "+12498303610",
    status: "delivered",
    currentSpeed: 0,
    destination: "Business Center East",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.7988, lng: -122.4177 },
    batteryLevel: 58,
    fuelLevel: 65,
  },
  {
    id: "8",
    vehicleNumber: "FL-008",
    driverName: "Jennifer Wilson",
    driverPhone: "+12498303611",
    status: "delivered",
    currentSpeed: 0,
    destination: "Warehouse District",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.7289, lng: -122.4229 },
    batteryLevel: 33,
    fuelLevel: 28,
  },
  {
    id: "9",
    vehicleNumber: "FL-009",
    driverName: "Carlos Rodriguez",
    driverPhone: "+12498303612",
    status: "delivered",
    currentSpeed: 0,
    destination: "Warehouse District",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.7407, lng: -122.3516 },
    batteryLevel: 47,
    fuelLevel: 55,
  },
  {
    id: "10",
    vehicleNumber: "FL-010",
    driverName: "Amanda Martinez",
    driverPhone: "+12498303613",
    status: "moving",
    currentSpeed: 15,
    destination: "Retail Plaza",
    eta: "5 min",
    lastUpdated: "19/08/2025, 14:40:47",
    currentLocation: { lat: 37.8692, lng: -122.4528 },
    batteryLevel: 75,
    fuelLevel: 70,
  },
];

function statusCount(vehicles: Vehicle[], status: VehicleStatus) {
  return vehicles.filter((v) => v.status === status).length;
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterValue, setFilterValue] = useState("all");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const filteredVehicles =
    filterValue === "all"
      ? SAMPLE_VEHICLES
      : SAMPLE_VEHICLES.filter((v) => v.status === filterValue);

  const moving = statusCount(SAMPLE_VEHICLES, "moving") + statusCount(SAMPLE_VEHICLES, "enRoute");
  const avgSpeed = Math.round(
    SAMPLE_VEHICLES.reduce((sum, v) => sum + v.currentSpeed, 0) / SAMPLE_VEHICLES.length
  );

  return (
    <div className="flex h-screen flex-col bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex flex-1 min-h-0">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)}>
          <div className="space-y-4">
            <LiveIndicator variant="pill" />
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Filter by Status
              </h3>
              <StatusFilterPanel
                value={filterValue}
                onChange={setFilterValue}
                options={[
                  {
                    value: "all",
                    label: "All",
                    count: SAMPLE_VEHICLES.length,
                    dotClassName: STATUS_DOT_COLOR.default,
                  },
                  {
                    value: "idle",
                    label: "Idle",
                    count: statusCount(SAMPLE_VEHICLES, "idle"),
                    dotClassName: STATUS_DOT_COLOR.idle,
                  },
                  {
                    value: "enRoute",
                    label: "En Route",
                    count: statusCount(SAMPLE_VEHICLES, "enRoute"),
                    dotClassName: STATUS_DOT_COLOR.enRoute,
                  },
                  {
                    value: "delivered",
                    label: "Delivered",
                    count: statusCount(SAMPLE_VEHICLES, "delivered"),
                    dotClassName: STATUS_DOT_COLOR.delivered,
                  },
                ]}
              />
            </div>
            <div>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Fleet Statistics
              </h3>
              <StatsGrid
                total={SAMPLE_VEHICLES.length}
                avgSpeed={`${avgSpeed} mph`}
                moving={moving}
                lastUpdate="14:40"
                footerText="Updated 3s ago • Next update in ~3 minutes"
              />
            </div>
          </div>
        </Sidebar>

        <main className="min-w-0 flex-1 overflow-y-auto p-4">
          <VehicleTable vehicles={filteredVehicles} onRowClick={setSelectedVehicle} />
        </main>
      </div>

      <VehicleDetailModal vehicle={selectedVehicle} onClose={() => setSelectedVehicle(null)} />
    </div>
  );
}

export default App;
