# Backend FastAPI and PostgreSQL Spec

## Stack

- Python 3.12+
- FastAPI
- Pydantic v2
- SQLAlchemy 2
- Alembic
- PostgreSQL
- HTTPX
- Uvicorn/Gunicorn
- Docker

## Folder Structure

```text
backend/
  app/
    main.py
    core/config.py
    core/security.py
    db/session.py
    db/models.py
    schemas/
    api/routes/
    services/
      orders.py
      sheets.py
      tracking/
    utils/phone.py
  alembic/
  alembic.ini
  Dockerfile
  requirements.txt
  entrypoint.sh
  .env.example
```

## Environment Variables

Create `.env.example` with placeholders only:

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

ORDER_WEBHOOK_TIMEOUT_SECONDS=8
```

The real PostgreSQL password must be configured in EasyPanel only.

## Database Tables

### orders

- `id`: UUID primary key
- `order_number`: human-friendly unique string
- `locale`: `ar` or `en`
- `customer_name`
- `phone_raw`
- `phone_e164`
- `status`: `new`, `upsell_added`, `sent_to_sheet`, `failed_sheet`, `confirmed`, `cancelled`
- `subtotal_aed`
- `upsell_total_aed`
- `total_aed`
- `currency`: default `AED`
- `payment_method`: default `COD`
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`
- `fbclid`
- `ttclid`
- `sc_click_id`
- `client_ip`
- `user_agent`
- `landing_page`
- `referrer`
- `purchase_event_id`
- `created_at`
- `updated_at`

### order_items

- `id`
- `order_id`
- `product_id`
- `product_name_ar`
- `product_name_en`
- `quantity`
- `bundle_price_aed`
- `unit_context`: `bundle` or `upsell`
- `created_at`

### tracking_events

- `id`
- `order_id`
- `event_name`
- `event_id`
- `platform`
- `payload_json`
- `response_json`
- `status`
- `created_at`

## API: Create Order

`POST /orders`

Request:

```json
{
  "locale": "ar",
  "customer": {
    "name": "Customer Name",
    "phone": "0501234567"
  },
  "items": [
    {
      "product_id": "tranexamic-niacinamide-serum",
      "quantity": 2,
      "price_aed": 279
    }
  ],
  "totals": {
    "subtotal_aed": 279,
    "total_aed": 279
  },
  "tracking": {
    "purchase_event_id": "purchase_...",
    "utm_source": "tiktok",
    "ttclid": "...",
    "landing_page": "https://skinouva.shop/ar/products/..."
  }
}
```

Backend must recalculate prices from server-side constants. Never trust frontend totals.

Response:

```json
{
  "order_id": "uuid",
  "order_number": "SKN-10001",
  "total_aed": 279,
  "upsell": {
    "product_id": "azelaic-acne-marks-serum",
    "price_aed": 99
  }
}
```

## API: Accept Upsell

`POST /orders/{order_id}/upsell`

Request:

```json
{
  "product_id": "azelaic-acne-marks-serum",
  "price_aed": 99,
  "event_id": "upsell_..."
}
```

Backend validates:

- Order exists
- Upsell not already added
- Product is complementary
- Price is exactly `99 AED`

## Backend Startup

Container entrypoint should run:

```bash
alembic upgrade head
exec gunicorn app.main:app -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## Health Endpoint

`GET /health`

Return:

```json
{
  "status": "ok",
  "database": "ok"
}
```

## Error Handling

Return localized-safe error codes:

- `INVALID_PHONE`
- `INVALID_PRODUCT`
- `INVALID_OFFER`
- `ORDER_NOT_FOUND`
- `UPSELL_ALREADY_ADDED`
- `SHEET_WEBHOOK_FAILED`
- `TRACKING_PARTIAL_FAILURE`

Frontend maps these to translated messages.
