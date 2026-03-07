# Risk Assessment Generator

Risk Assessment Generator is a production-oriented Next.js + TypeScript web app for creating, revising, auditing, and exporting risk assessments with a configurable risk matrix.

## Tech stack

- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS
- **Backend:** Next.js Route Handlers (TypeScript)
- **DB:** PostgreSQL
- **ORM:** Prisma
- **Auth:** NextAuth (credentials), RBAC via role permission map
- **Exports:** Excel (`exceljs`) and PDF (`jspdf`)
- **DevOps:** Docker + Docker Compose + GitHub Actions deployment workflow (Hostinger VPS)

---

## Phase 1 implementation status

1. ✅ Scaffolded application and architecture folders
2. ✅ Designed PostgreSQL schema with Prisma
3. ✅ Implemented authentication + role model
4. ✅ Built admin master-data modules (hazards, controls, departments, roles)
5. ✅ Built configurable risk matrix module (DB-driven)
6. ✅ Built create/edit/view pages for risk assessments
7. ✅ Implemented line-item risk calculations
8. ✅ Added revision and audit-log persistence hooks
9. ✅ Added Excel export endpoint and import endpoint scaffold
10. ✅ Added PDF export with template GUI scaffold
11. ✅ Added Docker support
12. ✅ Added GitHub Actions workflow for Hostinger VPS deployment
13. ✅ Wrote setup guide and folder structure

---

## Folder structure (clean architecture inspired)

- `app/`
  - Route pages and API handlers (presentation + delivery layer)
- `domain/`
  - Core entities and repository contracts (enterprise rules)
- `application/`
  - Use cases and orchestration logic
- `infrastructure/`
  - Prisma repository implementations, import/export adapters
- `lib/`
  - Shared platform concerns (`auth`, `db`, `validation`, `services`)
- `prisma/`
  - Schema + seed script
- `docker/`
  - Docker Compose orchestration
- `.github/workflows/`
  - CI/CD pipeline for Hostinger VPS

---

## Setup

### 1) Prerequisites

- Node.js 20+
- PostgreSQL 16+
- npm 10+

### 2) Environment variables

Copy `.env.example` to `.env` and set secrets:

```bash
cp .env.example .env
```

Required vars:

- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`

### 3) Install + DB bootstrap

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

### 4) Run

```bash
npm run dev
```

Visit `http://localhost:3000`.

Default seeded admin:

- Email: `admin@riskgen.local`
- Password: `ChangeMe123!`

> Change the default password immediately in production.

---

## Docker run

```bash
docker compose -f docker/docker-compose.yml up -d --build
```

---

## Hostinger VPS deployment

### Hostinger build notes

- Docker Compose file omits the deprecated `version` field to avoid warnings in newer Compose runtimes.
- The Docker image runs a multi-stage build (`npm ci` + `prisma generate` + `next build`) for reproducible production builds.
- Ensure runtime env vars are configured in Hostinger: `DATABASE_URL`, `NEXTAUTH_URL`, and `NEXTAUTH_SECRET`.

---


Workflow file: `.github/workflows/deploy-hostinger.yml`

Set repository secrets:

- `HOSTINGER_HOST`
- `HOSTINGER_USER`
- `HOSTINGER_SSH_KEY`

Push to `main` to trigger deployment.

---

## Notes

- Risk matrix thresholds are persisted in `RiskMatrixSetting`; no hardcoded matrix table is required.
- Validation is enforced with Zod for assessment creation.
- Errors return structured JSON payloads from API handlers.
- Revision/audit tables are written during assessment creation and are ready for extension during update/approval flows.


### Troubleshooting stale Hostinger builds

If Hostinger build logs still show old instructions such as `RUN npm install` at `Dockerfile:6`, trigger a fresh redeploy after pulling latest `main` and ensure the compose build section points at the repository root Dockerfile (`dockerfile: Dockerfile` with `context: ..`).
