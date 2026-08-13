import { Menu, Truck } from "lucide-react";
import { Button } from "../ui/Button";

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 lg:px-6">
      {onMenuClick && (
        <Button
          variant="ghost"
          size="sm"
          aria-label="Open menu"
          onClick={onMenuClick}
          className="px-1.5 lg:hidden"
        >
          <Menu size={20} />
        </Button>
      )}
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-green-600 text-white">
          <Truck size={18} />
        </span>
        <div>
          <h1 className="text-base font-bold leading-tight text-gray-900">Fleet Tracking Dashboard</h1>
          <p className="text-xs text-gray-500">Real-time vehicle monitoring • LogiNext Case Study</p>
        </div>
      </div>
    </header>
  );
}
