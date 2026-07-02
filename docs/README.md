# Skinouva Store Documentation

This folder is the build brief for a premium DTC skincare store for the UAE market.

Skinouva is Arabic-first and fully bilingual. Arabic is the default experience, English is available with one click, and the entire layout must switch between RTL and LTR automatically.

## Target Deliverable

The AI coder should deliver a production-ready repository with:

- `frontend/`: Next.js storefront, bilingual UI, premium responsive design, tracking pixels, cart drawer, checkout modal, upsell flow, thank-you page.
- `backend/`: Python FastAPI API, PostgreSQL persistence, order validation, webhook forwarding to Google Sheets, Meta/TikTok/Snap server-side events.
- `sheets/` or equivalent: Google Apps Script webhook file and CSV templates from `docs/templates/`.
- Docker support for both frontend and backend.
- `.env.example` files for EasyPanel deployment.
- Backend database migrations that run automatically on backend start.

## Read In This Order

1. `01-business-brief.md`
2. `02-architecture.md`
3. `03-brand-icp-positioning.md`
4. `04-i18n-arabic-english.md`
5. `05-frontend-spec.md`
6. `06-design-system.md`
7. `07-cro-copy-pages.md`
8. `08-products-offers-cart-checkout.md`
9. `09-backend-fastapi-postgres.md`
10. `10-tracking-pixels-capi.md`
11. `11-orders-google-sheets.md`
12. `12-deployment-env-docker.md`
13. `13-qa-acceptance-checklist.md`
14. `14-coding-rules.md`
15. `ai-coder-prompt.md`

## Important Security Note

Do not commit live credentials. Use placeholders in `.env.example`. Put the real PostgreSQL URL, pixel tokens, webhook secrets, and API keys only in EasyPanel environment variables.
