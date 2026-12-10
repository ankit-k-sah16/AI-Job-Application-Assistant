# ApplyAI

**ApplyAI** is an evidence-based, full-stack AI career assistant platform for organizing job opportunities, analyzing skill gaps transparently, tailoring application documents without fabricating qualifications, and tracking applications across India and international markets.

## Current Milestone Status

- **Milestone 1 (Foundation):** Implemented in repository; backend unit/API tests verified (`13 passed`), frontend build/tests and live PostgreSQL/Alembic verification pending local toolchain setup (`Node.js`, `Docker Desktop`, `alembic`, `psycopg`).
- **Milestone 2 (Database & Authentication):** Planned in [docs/milestone-2-plan.md](docs/milestone-2-plan.md).

## Tech Stack

- **Frontend:** React 19, TypeScript (strict), Vite, Tailwind CSS v4, React Router, TanStack Query, Lucide React, Vitest, React Testing Library
- **Backend:** Python (3.12+ target; verified on 3.14.2), FastAPI, Pydantic v2, SQLAlchemy 2.x, Alembic, Psycopg 3, Pytest, HTTPX
- **Database & Infrastructure:** PostgreSQL 16 (via Docker Compose locally)

## Repository Structure

```text
applyai/
├── backend/
│   ├── app/
│   │   ├── api/v1/endpoints/   # Versioned REST endpoints (/api/v1)
│   │   ├── core/               # Settings and logging
│   │   ├── db/                 # SQLAlchemy Base and session management
│   │   ├── models/             # ORM models (Milestone 2+)
│   │   ├── schemas/            # Pydantic request/response schemas
│   │   ├── services/           # Domain & health services
│   │   ├── repositories/       # Data access layer (Milestone 2+)
│   │   └── ai/                 # AI providers, prompts, validators (Milestone 5+)
│   ├── migrations/             # Alembic migrations
│   └── tests/                  # Pytest + HTTPX test suite
├── frontend/
│   └── src/
│       ├── app/                # Root App and query providers
│       ├── components/         # Shared layout and status components
│       ├── features/           # Feature APIs, hooks, panels
│       ├── lib/                # Env config and typed HTTP client
│       ├── routes/             # Page routes
│       ├── test/               # Vitest + Testing Library setup & tests
│       └── types/              # Strict TypeScript domain types
├── docs/                       # Architecture, local setup, Milestone 2 plan
├── docker-compose.yml          # Local PostgreSQL service
├── .env.example                # Sanitized environment variable template
└── requirements.txt            # References backend/requirements.txt
```

## Quick Start

See [docs/local-setup.md](docs/local-setup.md) for step-by-step installation, database migration, and test instructions.

## Core Principles

- Explainable, evidence-linked recommendations instead of opaque scores.
- Zero fabricated degrees, employers, dates, skills, or metrics.
- Backend-only LLM and database secrets.
- User approval required before any external action.
