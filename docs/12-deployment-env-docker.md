# Deployment, Env, and Docker

## Domains

- Frontend: `https://skinouva.shop`
- Optional www redirect: `https://www.skinouva.shop` to `https://skinouva.shop`
- Backend: `https://api.skinouva.shop`

## EasyPanel Services

Create services:

- `skinouva-frontend`
- `skinouva-backend`
- `skinouva-db` already exists

### Frontend EasyPanel build (fix deploy stuck on old code)

If live stays old after Git push, the service is usually rebuilding from the wrong path or restarting a cached image.

Set **skinouva-frontend** to:

1. Source: GitHub repo `mohakiller2003-max/skinouva`
2. Branch: `main`
3. Build: **Dockerfile** (not restart-only)
4. Dockerfile file: `/Dockerfile` (repo root — builds `frontend/`)
5. Click **Rebuild** and disable build cache if the option exists

Smoke checks after deploy:

- `GET /api/health` includes `"aboutFounder": true`
- `/about-founder.png` returns 200
- `/products/pack-azelaic-v2.png` returns 200

Alternative: Dockerfile `/frontend/Dockerfile` with build context `frontend`.

## Frontend Docker

Frontend should include:

- Root `Dockerfile` (EasyPanel monorepo) + `frontend/Dockerfile` (subdir context)
- `.dockerignore`
- `.env.example`
- Production build command
- Health-compatible route if EasyPanel needs it

Suggested frontend env:

```env
NEXT_PUBLIC_SITE_URL=https://skinouva.shop
NEXT_PUBLIC_API_URL=https://api.skinouva.shop

NEXT_PUBLIC_META_PIXEL_ID=
NEXT_PUBLIC_TIKTOK_PIXEL_ID=
NEXT_PUBLIC_SNAP_PIXEL_ID=

NEXT_PUBLIC_DEFAULT_LOCALE=ar
```

Do not include CAPI tokens in frontend env.

## Backend Docker

Backend should include:

- `Dockerfile`
- `.dockerignore`
- `entrypoint.sh`
- `.env.example`
- Alembic migrations

Startup must run migrations:

```bash
alembic upgrade head
```

Then start API:

```bash
gunicorn app.main:app -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## Backend Env

Use placeholders in `.env.example`:

```env
APP_ENV=production
API_BASE_URL=https://api.skinouva.shop
FRONTEND_BASE_URL=https://skinouva.shop
DATABASE_URL=postgres://postgres:<password>@skinouva_skinouva-db:5432/Skinouva?sslmode=disable
CORS_ORIGINS=https://skinouva.shop,https://www.skinouva.shop

SHEETS_WEBHOOK_URL=
SHEETS_WEBHOOK_SECRET=

META_PIXEL_ID=
META_ACCESS_TOKEN=
META_TEST_EVENT_CODE=

TIKTOK_PIXEL_ID=
TIKTOK_ACCESS_TOKEN=
TIKTOK_TEST_EVENT_CODE=

SNAP_PIXEL_ID=
SNAP_ACCESS_TOKEN=

LOG_LEVEL=info
```

## CORS

Allow:

- `https://skinouva.shop`
- `https://www.skinouva.shop`

Do not allow wildcard origins in production.

## DNS

Configure:

- `skinouva.shop` to frontend service
- `www.skinouva.shop` redirect to apex
- `api.skinouva.shop` to backend service

## Production Readiness

Before launch:

- Confirm HTTPS works.
- Confirm backend health endpoint works.
- Confirm frontend can submit order to backend.
- Confirm database migration creates tables.
- Confirm Google Sheet receives order.
- Confirm CAPI tokens are valid.
- Confirm no secrets are committed.
- Confirm Arabic default route is live.
- Confirm language switcher persists.
