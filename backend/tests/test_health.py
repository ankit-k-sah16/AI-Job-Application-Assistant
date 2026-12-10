from collections.abc import Generator

from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session

from app.core.config import Settings
from app.db.session import get_db
from app.main import create_app


def test_health_endpoint_returns_ok(client: TestClient) -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "ApplyAI"
    assert payload["version"] == "0.1.0"
    assert payload["environment"] == "test"
    assert "timestamp" in payload


def test_readiness_endpoint_returns_ready_when_db_is_reachable(client: TestClient) -> None:
    response = client.get("/api/v1/health/ready")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ready"
    assert payload["database"] == "connected"
    assert "timestamp" in payload


def test_readiness_endpoint_returns_503_safely_when_db_unavailable(
    test_settings: Settings,
) -> None:
    class BrokenSession:
        def execute(self, *_args: object, **_kwargs: object) -> None:
            raise OperationalError("SELECT 1", {}, Exception("sensitive-db-host-5432"))

    app = create_app(test_settings)

    def override_broken_db() -> Generator[Session, None, None]:
        yield BrokenSession()  # type: ignore[misc]

    app.dependency_overrides[get_db] = override_broken_db

    with TestClient(app) as broken_client:
        response = broken_client.get("/api/v1/health/ready")

    assert response.status_code == 503
    payload = response.json()
    assert payload["status"] == "not_ready"
    assert payload["database"] == "unavailable"
    assert "sensitive-db-host-5432" not in response.text
