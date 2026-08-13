import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";

interface StatusFilterOption {
  value: string;
  label: string;
  count: number;
  dotClassName?: string;
}

interface StatusFilterPanelProps {
  options: StatusFilterOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function StatusFilterPanel({ options, value, onChange, className }: StatusFilterPanelProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <Button
            key={opt.value}
            type="button"
            variant="outline"
            size="md"
            onClick={() => onChange(opt.value)}
            className={cn(
              "w-full justify-between font-normal",
              selected && "border-blue-600 bg-blue-50 text-blue-700"
            )}
          >
            <span className="flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", opt.dotClassName ?? "bg-gray-400")} />
              {opt.label}
            </span>
            <span className="text-xs text-gray-500">{opt.count}</span>
          </Button>
        );
      })}
    </div>
  );
}
