# Local Development Setup

## Prerequisites

- **Python:** 3.12+ (tested locally with Python 3.14.2)
- **Node.js:** 20+ LTS and `npm`
- **Docker & Docker Compose:** for local PostgreSQL 16 (or a local PostgreSQL 16 installation)

## 1. Environment Configuration

Copy `.env.example` to `.env` at the repository root:

```powershell
Copy-Item .env.example .env
```

Never commit `.env` or real API keys to Git.

## 2. Start PostgreSQL

```powershell
docker compose up -d postgres
docker compose ps
```

Wait until `applyai-postgres` reports `healthy`.

## 3. Backend Setup & Verification

Create a virtual environment (recommended) and install backend dependencies:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Run database migrations (once Milestone 2+ migrations are generated):

```powershell
alembic upgrade head
```

Run the backend test suite (uses isolated in-memory SQLite; no PostgreSQL required):

```powershell
pytest -v
```

Start the FastAPI development server:

```powershell
uvicorn app.main:app --reload --port 8000
```

Verify endpoints:

- Liveness: `GET http://127.0.0.1:8000/api/v1/health`
- Readiness: `GET http://127.0.0.1:8000/api/v1/health/ready`
- OpenAPI docs (non-production): `http://127.0.0.1:8000/docs`

## 4. Frontend Setup & Verification

In a new terminal:

```powershell
cd frontend
npm install
npm run typecheck
npm test
npm run build
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:8000`.
