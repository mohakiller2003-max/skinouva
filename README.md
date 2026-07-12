# Skinouva — UAE DTC Skincare Store

**سكينوفا** | Premium bilingual skincare store for the UAE market.

## Structure

```
frontend/    Next.js App Router storefront (Arabic default, English switcher, RTL/LTR)
backend/     Python FastAPI API (PostgreSQL, Alembic, CAPI, Google Sheets)
sheets/      Google Apps Script webhook + CSV templates
docs/        Build brief and architecture documentation
```

## Quick Start

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env with real DATABASE_URL and API keys
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
cp .env.example .env.local
# Edit .env.local with real API URL and pixel IDs
npm install
npm run dev
```

### Docker (production)

```bash
# Backend
docker build -t skinouva-backend ./backend
docker run -p 8000:8000 --env-file backend/.env skinouva-backend

# Frontend
docker build -t skinouva-frontend ./frontend
docker run -p 3000:3000 --env-file frontend/.env.local skinouva-frontend
```

## Features

- **Arabic-first bilingual**: `/ar` default, `/en` English, RTL/LTR auto-switch
- **Products**: Tranexamic+Niacinamide Serum & Azelaic Serum
- **Offer ladder**: 199 / 279 / 349 AED per product
- **Cart cross-sells**: complementary product suggestions
- **Checkout**: Name + UAE phone COD only
- **Upsell**: 99 AED post-checkout complementary product (10-15s window)
- **Tracking**: Meta CAPI, TikTok Events API, Snapchat CAPI (server-side)
- **Deferred pixels**: Meta, TikTok, Snapchat browser pixels load after idle
- **Google Sheets**: Every order forwarded via Apps Script webhook
- **Migrations**: Alembic runs on container startup

## Security

- No real secrets committed — use `.env.example` placeholders only
- CAPI tokens never exposed to frontend
- Phone hashed server-side before CAPI
- CORS restricted to production domains

## Deployment (EasyPanel)

- `skinouva-frontend` → `skinouva.shop`
- `skinouva-backend` → `api.skinouva.shop`
- `skinouva-db` → PostgreSQL service (internal URL in backend env only)

### Frontend service (required settings)

Use **GitHub source** on branch `main`, then either:

**Option A (recommended — repo root context)**  
- Build method: **Dockerfile**  
- Dockerfile path: `/Dockerfile` (root file — copies `frontend/`)  
- Then **Rebuild** with cache disabled  

**Option B**  
- Dockerfile path: `/frontend/Dockerfile`  
- Build context / base directory: `frontend`  

After deploy, verify:  
`https://skinouva.shop/api/health` → should show `aboutFounder: true`  
`https://skinouva.shop/about-founder.png` → should be **200**, not 404  

See `docs/12-deployment-env-docker.md` for full deployment guide.
