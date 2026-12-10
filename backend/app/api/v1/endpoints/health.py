from datetime import UTC, datetime

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.api.deps import get_app_settings
from app.core.config import Settings
from app.db.session import get_db
from app.schemas.health import HealthResponse, ReadinessResponse
from app.services.health_service import check_database_readiness

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse, status_code=status.HTTP_200_OK)
def get_health(settings: Settings = Depends(get_app_settings)) -> HealthResponse:
    """Return service liveness metadata without hitting external dependencies."""
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.app_env,
        timestamp=datetime.now(UTC),
    )


@router.get(
    "/health/ready",
    response_model=ReadinessResponse,
    responses={
        status.HTTP_503_SERVICE_UNAVAILABLE: {"model": ReadinessResponse},
    },
)
def get_readiness(
    response: Response,
    db: Session = Depends(get_db),
) -> ReadinessResponse:
    """Verify that the application can reach its configured database."""
    db_ok = check_database_readiness(db)
    if not db_ok:
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
        return ReadinessResponse(
            status="not_ready",
            database="unavailable",
            timestamp=datetime.now(UTC),
        )

    return ReadinessResponse(
        status="ready",
        database="connected",
        timestamp=datetime.now(UTC),
    )
