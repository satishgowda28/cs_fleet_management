import { Button } from "../ui/Button";

export function ReconnectBanner() {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700 lg:px-6">
      <span>Live updates lost after several attempts to reconnect.</span>
      <Button variant="primary" size="sm" onClick={() => window.location.reload()}>
        Refresh
      </Button>
    </div>
  );
}
