import { Battery, Clock, Fuel, Gauge, MapPin, Navigation, Phone, Truck, User } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Badge } from "../ui/Badge";
import { ProgressBar } from "../ui/ProgressBar";
import { DetailField } from "./DetailField";
import { STATUS_LABEL } from "../../lib/statusColors";
import { formatDateTime } from "../../lib/formatDateTime";
import type { Vehicle } from "../../types/vehicle";

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export function VehicleDetailModal({ vehicle, onClose }: VehicleDetailModalProps) {
  return (
    <Modal open={vehicle !== null} onClose={onClose} className="max-h-[min(90vh,600px)]">
      {vehicle && (
        <div className="p-4 pr-10">
          <div className="mb-4 flex items-center gap-2">
            <Truck size={18} className="text-gray-400" />
            <div>
              <h2 className="text-base font-bold text-gray-900">{vehicle.vehicleNumber}</h2>
              <p className="text-xs text-gray-500">
                {vehicle.driverName} • {STATUS_LABEL[vehicle.status]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <DetailField
              label="Status"
              value={<Badge status={vehicle.status}>{STATUS_LABEL[vehicle.status]}</Badge>}
            />
            <DetailField
              icon={<Gauge size={14} />}
              label="Current Speed"
              value={`${vehicle.currentSpeed} mph`}
            />
            <DetailField icon={<User size={14} />} label="Driver" value={vehicle.driverName} />
            <DetailField icon={<Phone size={14} />} label="Phone" value={vehicle.driverPhone} />
            <DetailField icon={<MapPin size={14} />} label="Destination" value={vehicle.destination} />
            <DetailField
              icon={<Navigation size={14} />}
              label="Location"
              value={`${vehicle.currentLocation.lat.toFixed(6)}, ${vehicle.currentLocation.lng.toFixed(6)}`}
            />
            <DetailField
              icon={<Battery size={14} />}
              label="Battery Level"
              value={
                <div className="space-y-1">
                  <span>{vehicle.batteryLevel}%</span>
                  <ProgressBar value={vehicle.batteryLevel} />
                </div>
              }
            />
            <DetailField
              icon={<Fuel size={14} />}
              label="Fuel Level"
              value={
                <div className="space-y-1">
                  <span>{vehicle.fuelLevel}%</span>
                  <ProgressBar value={vehicle.fuelLevel} />
                </div>
              }
            />
            <DetailField
              icon={<Clock size={14} />}
              label="Last Updated"
              value={formatDateTime(vehicle.lastUpdated)}
              className="col-span-2"
            />
          </div>
        </div>
      )}
    </Modal>
  );
}
