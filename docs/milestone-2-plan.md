# Milestone 2 Plan: Database Schema & Authentication

This plan prepares Milestone 2 without implementing unrelated future features prematurely.

## 1. Authentication Strategy & Trade-Offs

**Selected Strategy:** HTTP-only cookie-based access + refresh sessions with explicit CSRF double-submit / `X-CSRF-Token` protection (and `SameSite=Lax`).

- **Why HTTP-only cookies over `localStorage` JWTs:** Prevents XSS scripts from reading session tokens while keeping browser `credentials: "include"` ergonomics seamless.
- **Trade-offs:** Requires `CORS_ORIGINS` allowlisting with `allow_credentials=True` and CSRF token validation on state-changing routes (`POST`, `PUT`, `PATCH`, `DELETE`).
- **Password hashing:** `bcrypt` via `passlib` / direct `bcrypt` (cost factor >= 12) with constant-time verification.
- **Password reset:** Time-limited, single-use, hashed reset tokens stored in PostgreSQL (`password_reset_tokens`) with safe non-enumerating responses on request.

## 2. Initial Relational Tables (PostgreSQL + Alembic)

1. `users`: `id (UUID PK)`, `email (unique, indexed)`, `password_hash`, `full_name`, `is_active`, `is_verified`, `created_at`, `updated_at`
2. `career_profiles`: `id (UUID PK)`, `user_id (FK -> users.id ON DELETE CASCADE, unique)`, `headline`, `summary`, `location`, `country_code`, `target_roles (JSONB)`, `work_preferences (JSONB)`, `skills (JSONB)`, `links (JSONB)`, `created_at`, `updated_at`
3. `user_sessions`: `id (UUID PK)`, `user_id (FK -> users.id ON DELETE CASCADE)`, `refresh_token_hash (unique)`, `user_agent`, `ip_address`, `expires_at`, `revoked_at`, `created_at`
4. `password_reset_tokens`: `id (UUID PK)`, `user_id (FK -> users.id ON DELETE CASCADE)`, `token_hash (unique)`, `expires_at`, `used_at`, `created_at`

## 3. Endpoints (Under `/api/v1`)

- `POST /auth/register` — create account & initial `career_profiles` row in one DB transaction
- `POST /auth/login` — verify password, issue HTTP-only session cookies + CSRF token
- `POST /auth/logout` — revoke active session & clear cookies
- `POST /auth/refresh` — rotate refresh token safely
- `POST /auth/password-reset/request` & `POST /auth/password-reset/confirm`
- `GET /users/me` & `PATCH /users/me` & `DELETE /users/me` (consolidates `/auth/me` and `/users/me` cleanly; account deletion cascades user-owned records and deletes stored files)
- `GET /profile` & `PUT /profile` — read/update authenticated user's `career_profiles`

## 4. Verification Plan for Milestone 2

- Generate and review initial Alembic migration against PostgreSQL.
- Add Pytest tests for registration, duplicate email rejection, login/logout, CSRF rejection on unsafe methods, token rotation, ownership isolation, and account deletion cascade.
- Add frontend React Hook Form + Zod auth/profile forms, protected routes, and Vitest + Testing Library tests.
