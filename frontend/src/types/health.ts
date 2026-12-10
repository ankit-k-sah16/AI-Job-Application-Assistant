export interface HealthStatus {
  status: "ok";
  service: string;
  version: string;
  environment: string;
  timestamp: string;
}

export interface ReadinessStatus {
  status: "ready" | "not_ready";
  database: "connected" | "unavailable";
  timestamp: string;
}
