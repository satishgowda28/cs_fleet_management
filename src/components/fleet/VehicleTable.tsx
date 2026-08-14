import { LiveIndicator } from "./LiveIndicator";
import { VehicleTableRow } from "./VehicleTableRow";
import type { Vehicle } from "../../types/vehicle";
import type { WebSocketStatus } from "../../hooks/service/useWebSocket";

const COLUMNS = ["Vehicle", "Driver", "Status", "Speed", "Destination", "ETA", "Last Update", "Location"];

interface VehicleTableProps {
  vehicles: Vehicle[];
  liveStatus: WebSocketStatus;
  onRowClick?: (vehicle: Vehicle) => void;
}

export function VehicleTable({ vehicles, liveStatus, onRowClick }: VehicleTableProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-gray-900">Vehicles ({vehicles.length})</h2>
        <LiveIndicator variant="inline" status={liveStatus} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200">
              {COLUMNS.map((col) => (
                <th
                  key={col}
                  className="whitespace-nowrap px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-500"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {vehicles.map((vehicle) => (
              <VehicleTableRow key={vehicle.id} vehicle={vehicle} onClick={onRowClick} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
