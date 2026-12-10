import { SystemStatusPanel } from "@/features/health/SystemStatusPanel";
import { env } from "@/lib/env";

export function SystemStatusPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">System Status</h1>
        <p className="mt-1 text-sm text-slate-600">
          Verify frontend-to-backend communication against{" "}
          <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs">{env.apiBaseUrl}</code>.
        </p>
      </div>

      <SystemStatusPanel />
    </div>
  );
}
