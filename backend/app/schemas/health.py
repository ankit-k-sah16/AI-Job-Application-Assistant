from datetime import datetime
from typing import Literal

from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Liveness response payload for `/api/v1/health`."""

    status: Literal["ok"]
    service: str
    version: str
    environment: str
    timestamp: datetime


class ReadinessResponse(BaseModel):
    """Readiness response payload for `/api/v1/health/ready`."""

    status: Literal["ready", "not_ready"]
    database: Literal["connected", "unavailable"]
    timestamp: datetime
