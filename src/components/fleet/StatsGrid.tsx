import { Clock } from "lucide-react";
import { Card } from "../ui/Card";

interface StatsGridProps {
  total: number;
  avgSpeed: string;
  enRoute: number;
  lastUpdate: string;
  footerText?: string;
}

export function StatsGrid({ total, avgSpeed, enRoute, lastUpdate, footerText }: StatsGridProps) {
  const stats = [
    { label: "Total Fleet", value: total },
    { label: "Avg Speed", value: avgSpeed },
    { label: "En Route", value: enRoute },
    { label: "Last Update", value: lastUpdate },
  ];

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <Card key={stat.label} padding="md">
            <p className="text-xs text-gray-500">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </Card>
        ))}
      </div>
      {footerText && (
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Clock size={12} />
          <span>{footerText}</span>
        </div>
      )}
    </div>
  );
}
