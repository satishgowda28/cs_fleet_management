import { type ReactNode } from "react";
import { Card } from "../ui/Card";

interface DetailFieldProps {
  icon?: ReactNode;
  label: string;
  value: ReactNode;
  className?: string;
}

export function DetailField({ icon, label, value, className }: DetailFieldProps) {
  return (
    <Card padding="sm" className={className}>
      <div className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-gray-500">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-1 text-sm font-semibold text-gray-900">{value}</div>
    </Card>
  );
}
