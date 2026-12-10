import { apiRequest } from "@/lib/api-client";
import type { HealthStatus, ReadinessStatus } from "@/types/health";

export function fetchHealth(signal?: AbortSignal): Promise<HealthStatus> {
  return apiRequest<HealthStatus>("/health", { signal });
}

export function fetchReadiness(signal?: AbortSignal): Promise<ReadinessStatus> {
  return apiRequest<ReadinessStatus>("/health/ready", { signal });
}
