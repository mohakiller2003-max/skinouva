# Technical Architecture

## Repository Shape

Create these top-level folders:

```text
frontend/
backend/
sheets/
docs/
```

`docs/` already contains the implementation brief. The coder should create `frontend/`, `backend/`, and `sheets/`.

## Frontend

Recommended stack:

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- `next-intl` for i18n
- Zustand for cart and checkout state
- React Hook Form + Zod for checkout validation
- Framer Motion for light modal/drawer animation
- Embla Carousel for product/social proof carousels
- Radix UI primitives where useful for accessible dialogs, drawers, tabs, and selects
- Lucide React for icons
- `next/image` for optimized images

Frontend responsibilities:

- Render all public pages.
- Handle Arabic default locale and English switcher.
- Switch `dir`, layout, typography, and alignment by locale.
- Manage cart, offers, cross-sells, checkout modal, 10-15 second upsell, and thank-you navigation.
- Fire deferred browser pixel events with stable `event_id`.
- Submit orders to backend API.

## Backend

Recommended stack:

- Python 3.12+
- FastAPI
- Pydantic v2
- SQLAlchemy 2
- Alembic
- PostgreSQL
- HTTPX
- Uvicorn/Gunicorn
- Docker

Backend responsibilities:

- Validate UAE phone numbers.
- Persist orders, items, upsells, order status, UTM/click IDs, and tracking metadata.
- Generate/accept stable event IDs for deduplication.
- Send order data to Google Sheets webhook.
- Send server-side events to Meta CAPI, TikTok Events API, and Snapchat CAPI.
- Provide health endpoints for EasyPanel.
- Run database migrations on startup.

## Data Flow

1. Visitor lands from TikTok/Snap/Meta ad.
2. Frontend stores UTM parameters and click IDs in first-party storage.
3. Visitor chooses product offer.
4. CTA adds selected offer to cart and opens cart drawer.
5. Cart drawer shows cross-sell and social proof.
6. Cart CTA opens checkout modal.
7. Visitor enters name and UAE phone number.
8. Frontend validates fields and submits order to backend.
9. Backend validates again, stores order, sends sheet webhook, sends server-side events.
10. Frontend shows 10-15 second upsell modal at 99 AED.
11. Visitor accepts or skips upsell.
12. Backend updates order if accepted.
13. Visitor lands on thank-you page with confirmation messaging.

## API Contract Summary

- `GET /health`: returns service status.
- `POST /orders`: creates COD order.
- `POST /orders/{order_id}/upsell`: attaches accepted upsell.
- `POST /tracking/event`: optional endpoint for non-purchase server events if needed.

## Database Name

The EasyPanel PostgreSQL service is named `skinouva-db`. Use the real internal URL only in backend environment variables, not in committed files.
