import { type ReactNode } from "react";
import { cn } from "../../lib/utils";
import { useScrollLock } from "../../hooks/useScrollLock";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function Sidebar({ open, onClose, children }: SidebarProps) {
  useScrollLock(open);

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={onClose} />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-[280px] overflow-y-auto border-r border-gray-200 bg-white p-4 transition-transform duration-200",
          "lg:static lg:inset-auto lg:z-auto lg:h-full lg:translate-x-0 lg:shrink-0 lg:transition-none",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {children}
      </aside>
    </>
  );
}
