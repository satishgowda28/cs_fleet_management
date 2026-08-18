import { Badge } from "../ui/Badge";
import { STATUS_LABEL } from "../../lib/statusColors";
import { formatDateTime } from "../../lib/formatDateTime";
import { cn } from "../../lib/utils";
import type { Vehicle } from "../../types/vehicle";

interface VehicleTableRowProps {
  vehicle: Vehicle;
  onClick?: (vehicle: Vehicle) => void;
}

export function VehicleTableRow({ vehicle, onClick }: VehicleTableRowProps) {
  return (
    <tr className="group cursor-pointer hover:bg-gray-50" onClick={() => onClick?.(vehicle)}>
      <td
        className={cn(
          "whitespace-nowrap px-4 py-3 text-sm font-medium text-blue-600",
          "sticky left-0 z-10 border-r border-gray-200 bg-white group-hover:bg-gray-50"
        )}
      >
        {vehicle.vehicleNumber}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">{vehicle.driverName}</td>
      <td className="whitespace-nowrap px-4 py-3">
        <Badge status={vehicle.status}>{STATUS_LABEL[vehicle.status]}</Badge>
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
        {vehicle.currentSpeed} mph
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">{vehicle.destination}</td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
        {vehicle.eta ? formatDateTime(vehicle.eta) : "-"}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
        {formatDateTime(vehicle.lastUpdated)}
      </td>
      <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
        {vehicle.currentLocation.lat.toFixed(4)}, {vehicle.currentLocation.lng.toFixed(4)}
      </td>
    </tr>
  );
}
