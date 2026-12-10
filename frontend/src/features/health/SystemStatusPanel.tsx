import { AlertCircle, CheckCircle2, Database, Loader2, RefreshCw, Server } from "lucide-react";

import { StatusBadge } from "@/components/StatusBadge";
import { useLivenessQuery, useReadinessQuery } from "@/features/health/hooks";
import { ApiError } from "@/lib/api-client";

export function SystemStatusPanel() {
  const liveness = useLivenessQuery();
  const readiness = useReadinessQuery();

  const isRefreshing = liveness.isFetching || readiness.isFetching;

  const handleRefresh = () => {
    void liveness.refetch();
    void readiness.refetch();
  };

  const renderLivenessStatus = () => {
    if (liveness.isPending) {
      return (
        <StatusBadge tone="neutral">
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          Checking API
        </StatusBadge>
      );
    }
    if (liveness.isError) {
      return (
        <StatusBadge tone="error">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Unreachable
        </StatusBadge>
      );
    }
    return (
      <StatusBadge tone="success">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        Online ({liveness.data.environment})
      </StatusBadge>
    );
  };

  const renderReadinessStatus = () => {
    if (readiness.isPending) {
      return (
        <StatusBadge tone="neutral">
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          Checking DB
        </StatusBadge>
      );
    }
    if (readiness.isError) {
      const statusCode = readiness.error instanceof ApiError ? readiness.error.status : null;
      return (
        <StatusBadge tone="error">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {statusCode === 503 ? "Database unavailable" : "Check failed"}
        </StatusBadge>
      );
    }
    return (
      <StatusBadge tone="success">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        Connected
      </StatusBadge>
    );
  };

  return (
    <section
      aria-labelledby="system-status-heading"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="system-status-heading" className="text-lg font-semibold text-slate-900">
            Backend &amp; Database Connectivity
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Live verification against <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">/api/v1/health</code>{" "}
            and <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">/api/v1/health/ready</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          {isRefreshing ? "Refreshing..." : "Refresh check"}
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-800">
              <Server className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              FastAPI Service
            </span>
            {renderLivenessStatus()}
          </div>

          {liveness.isSuccess ? (
            <dl className="mt-3 space-y-1 text-xs text-slate-600">
              <div className="flex justify-between">
                <dt>Service</dt>
                <dd className="font-medium text-slate-800">{liveness.data.service}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Version</dt>
                <dd className="font-medium text-slate-800">{liveness.data.version}</dd>
              </div>
            </dl>
          ) : null}

          {liveness.isError ? (
            <p role="alert" className="mt-3 text-xs text-rose-700">
              Unable to reach the backend API. Start FastAPI on port 8000 and retry.
            </p>
          ) : null}
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-800">
              <Database className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              PostgreSQL Readiness
            </span>
            {renderReadinessStatus()}
          </div>

          {readiness.isSuccess ? (
            <dl className="mt-3 space-y-1 text-xs text-slate-600">
              <div className="flex justify-between">
                <dt>Status</dt>
                <dd className="font-medium text-slate-800">{readiness.data.status}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Database</dt>
                <dd className="font-medium text-slate-800">{readiness.data.database}</dd>
              </div>
            </dl>
          ) : null}

          {readiness.isError ? (
            <p role="alert" className="mt-3 text-xs text-rose-700">
              Database readiness check did not pass. Verify PostgreSQL is running and configured.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
