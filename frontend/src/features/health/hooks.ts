import { useQuery } from "@tanstack/react-query";

import { fetchHealth, fetchReadiness } from "@/features/health/api";

export const healthQueryKeys = {
  liveness: ["system", "health"] as const,
  readiness: ["system", "readiness"] as const,
};

export function useLivenessQuery() {
  return useQuery({
    queryKey: healthQueryKeys.liveness,
    queryFn: ({ signal }) => fetchHealth(signal),
    retry: false,
  });
}

export function useReadinessQuery() {
  return useQuery({
    queryKey: healthQueryKeys.readiness,
    queryFn: ({ signal }) => fetchReadiness(signal),
    retry: false,
  });
}
