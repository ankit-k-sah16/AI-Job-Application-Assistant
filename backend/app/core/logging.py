import logging
import sys


def configure_logging(level: int = logging.INFO) -> None:
    """Configure application-wide logging without exposing sensitive payloads."""
    logging.basicConfig(
        level=level,
        format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
        stream=sys.stdout,
        force=True,
    )
    # Keep SQLAlchemy engine echo and HTTP client logs concise by default.
    logging.getLogger("httpx").setLevel(logging.WARNING)
