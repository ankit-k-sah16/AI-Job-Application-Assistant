from fastapi import Request

from app.core.config import Settings


def get_app_settings(request: Request) -> Settings:
    """Resolve the Settings bound to the active FastAPI application instance."""
    settings: Settings = request.app.state.settings
    return settings
