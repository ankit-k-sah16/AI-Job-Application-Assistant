from collections.abc import Generator
from pathlib import Path

from fastapi.testclient import TestClient
import pytest
from sqlalchemy.orm import Session

from app.core.config import Settings
from app.db.base import Base
from app.db.session import create_db_engine, create_session_factory, get_db
from app.main import create_app


@pytest.fixture
def test_settings(tmp_path: Path) -> Settings:
    """Provide isolated test settings backed by an in-memory SQLite database."""
    return Settings(
        app_env="test",
        debug=False,
        secret_key="test-secret-key-not-for-production-use-at-least-32-chars",
        database_url="sqlite+pysqlite:///:memory:",
        storage_root=tmp_path / "storage",
        cors_origins=["http://localhost:5173"],
    )


@pytest.fixture
def db_session(test_settings: Settings) -> Generator[Session, None, None]:
    """Create a fresh SQLite test database session per test."""
    engine = create_db_engine(test_settings.database_url)
    Base.metadata.create_all(bind=engine)
    session_factory = create_session_factory(engine)
    session = session_factory()
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)
        engine.dispose()


@pytest.fixture
def client(test_settings: Settings, db_session: Session) -> Generator[TestClient, None, None]:
    """Provide a FastAPI TestClient wired to the isolated test DB session."""
    app = create_app(test_settings)

    def override_get_db() -> Generator[Session, None, None]:
        yield db_session

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()
