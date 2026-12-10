from pathlib import Path

from sqlalchemy import text

from app.db.base import Base, NAMING_CONVENTION
from app.db.session import create_db_engine, create_session_factory


def test_base_has_deterministic_naming_convention() -> None:
    assert Base.metadata.naming_convention == NAMING_CONVENTION
    assert "fk" in Base.metadata.naming_convention
    assert "pk" in Base.metadata.naming_convention


def test_session_factory_executes_query_on_sqlite() -> None:
    engine = create_db_engine("sqlite+pysqlite:///:memory:")
    session_factory = create_session_factory(engine)
    with session_factory() as session:
        result = session.execute(text("SELECT 1")).scalar_one()
    engine.dispose()
    assert result == 1


def test_alembic_files_are_present() -> None:
    backend_root = Path(__file__).resolve().parents[1]
    assert (backend_root / "alembic.ini").is_file()
    assert (backend_root / "migrations" / "env.py").is_file()
    assert (backend_root / "migrations" / "script.py.mako").is_file()
