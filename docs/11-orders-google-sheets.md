# Orders and Google Sheets Webhook

## Goal

Every successful COD order must be stored in PostgreSQL and forwarded to Google Sheets through a webhook.

Backend remains the source of truth. Google Sheets is for operations and fulfillment visibility.

## Required Files

Create in the final repo:

```text
sheets/google-apps-script-webhook.js
sheets/orders-sheet-template.csv
sheets/products-seed.csv
```

Starter versions are provided in `docs/templates/`.

## Sheet Columns

Use the template in `docs/templates/orders-sheet-template.csv`.

Required columns:

- `created_at`
- `order_number`
- `order_id`
- `status`
- `locale`
- `customer_name`
- `phone_raw`
- `phone_e164`
- `items_summary`
- `subtotal_aed`
- `upsell_total_aed`
- `total_aed`
- `currency`
- `payment_method`
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`
- `fbclid`
- `ttclid`
- `sc_click_id`
- `landing_page`
- `referrer`
- `purchase_event_id`
- `notes`

## Apps Script Webhook

The Google Apps Script should:

- Receive `POST` JSON.
- Verify a shared secret.
- Append order row to `Orders` sheet.
- Return JSON success response.
- Avoid exposing the secret in client code.

Backend should send:

- Either `?secret=<SHEETS_WEBHOOK_SECRET>` on the webhook URL or a JSON field `webhook_secret`
- JSON body with order details

Google Apps Script web apps do not reliably expose custom request headers, so do not depend on header-based secret verification for this webhook.

## Backend Retry Behavior

If sheet webhook fails:

- Keep order in database.
- Mark order `failed_sheet`.
- Log failure status and response body safely.
- Do not fail the customer checkout if database insert succeeded.

Add a future admin/retry endpoint if needed, but not required for MVP.

## Order Confirmation Team Notes

The sheet should make confirmation easy:

- Show phone in both raw and normalized form.
- Show exact product quantities.
- Show total COD amount.
- Show language so confirmation can be Arabic or English.
- Show source/campaign to understand ad quality.

## Security

- Apps Script URL goes only in backend env.
- Secret goes only in backend env and Apps Script properties.
- Do not call the sheet webhook from frontend.
