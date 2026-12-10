import pytest
from pydantic import ValidationError

from app.core.config import DEFAULT_INSECURE_SECRET, Settings


def test_settings_normalizes_api_prefix() -> None:
    settings = Settings(app_env="test", api_v1_prefix="api/v1/")
    assert settings.api_v1_prefix == "/api/v1"


def test_settings_parses_comma_separated_cors_origins() -> None:
    settings = Settings(
        app_env="test",
        cors_origins="http://localhost:5173, https://applyai.example.com ",
    )
    assert settings.cors_origins == ["http://localhost:5173", "https://applyai.example.com"]


def test_production_rejects_default_secret_key() -> None:
    with pytest.raises(ValidationError, match="SECRET_KEY"):
        Settings(app_env="production", debug=False, secret_key=DEFAULT_INSECURE_SECRET)


def test_production_rejects_debug_mode() -> None:
    with pytest.raises(ValidationError, match="DEBUG"):
        Settings(
            app_env="production",
            debug=True,
            secret_key="a-very-secure-random-production-secret-key-over-32-chars",
        )


def test_production_accepts_secure_settings() -> None:
    settings = Settings(
        app_env="production",
        debug=False,
        secret_key="a-very-secure-random-production-secret-key-over-32-chars",
    )
    assert settings.app_env == "production"
    assert settings.debug is False
