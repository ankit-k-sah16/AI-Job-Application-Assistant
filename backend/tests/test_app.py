from fastapi import APIRouter
from fastapi.testclient import TestClient

from app.core.config import Settings
from app.main import create_app


def test_cors_allows_configured_frontend_origin(test_settings: Settings) -> None:
    app = create_app(test_settings)
    with TestClient(app) as client:
        response = client.options(
            "/api/v1/health",
            headers={
                "Origin": "http://localhost:5173",
                "Access-Control-Request-Method": "GET",
            },
        )
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:5173"


def test_unhandled_exception_returns_safe_json_without_internal_details(
    test_settings: Settings,
) -> None:
    app = create_app(test_settings)
    boom_router = APIRouter()

    @boom_router.get("/boom")
    def trigger_boom() -> None:
        raise RuntimeError("secret-db-password-leak")

    app.include_router(boom_router, prefix=test_settings.api_v1_prefix)

    with TestClient(app, raise_server_exceptions=False) as client:
        response = client.get("/api/v1/boom")

    assert response.status_code == 500
    assert response.json() == {"detail": "An unexpected internal error occurred."}
    assert "secret-db-password-leak" not in response.text
