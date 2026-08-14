import { Menu } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../ui/Button";

interface HeaderProps {
  icon: ReactNode;
  children: ReactNode;
  onMenuClick?: () => void;
}

export function Header({ icon, children, onMenuClick }: HeaderProps) {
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
          {icon}
        </span>
        {children}
      </div>
    </header>
  );
}
