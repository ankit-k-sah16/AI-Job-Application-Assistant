# ApplyAI Architecture Overview

## Pattern: Modular Monolith

ApplyAI starts as a modular monolith to avoid premature microservice overhead while enforcing strict internal boundaries:

1. **Frontend Presentation & API Communication (`frontend/src/`):** React + TypeScript strict SPA communicating solely through `/api/v1` via a typed `apiRequest` client (`src/lib/api-client.ts`) and TanStack Query hooks.
2. **HTTP Routing & Validation (`backend/app/api/`):** FastAPI routers under `/api/v1` validate inputs/outputs using Pydantic v2 schemas and delegate business logic to `services/`.
3. **Configuration & Logging (`backend/app/core/`):** `pydantic-settings` loads environment variables from `.env`, validates production security invariants (`SECRET_KEY`, `DEBUG`), and configures safe logging without payload leakage.
4. **Database Layer (`backend/app/db/`, `backend/app/models/`, `backend/migrations/`):** Synchronous SQLAlchemy 2.x with `psycopg` 3 and deterministic `MetaData` naming conventions for clean Alembic migrations.
   - **Trade-off note (Sync vs. Async SQLAlchemy):** Sync SQLAlchemy 2.x (running inside FastAPI's threadpool for sync endpoints) was chosen over async SQLAlchemy for Milestone 1–4 simplicity, full compatibility with Alembic, `pdfplumber`, `python-docx`, and `scikit-learn`, and reduced session-detachment complexity. Async migration remains straightforward later if high-concurrency I/O bottlenecks appear.
5. **Security Boundaries:**
   - Secrets (`SECRET_KEY`, `DATABASE_URL`, `GROQ_API_KEY`) live strictly in backend environment variables.
   - `frontend/` only reads `VITE_*` variables (`VITE_API_BASE_URL`).
   - Unhandled exceptions and DB readiness failures return sanitized JSON errors without exposing stack traces, credentials, or hostnames.
