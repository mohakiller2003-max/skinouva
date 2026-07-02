# Prompt for AI Coder

You are building the Skinouva DTC skincare store for the UAE market.

Read all docs in `docs/` before coding, especially:

- `docs/README.md`
- `docs/01-business-brief.md`
- `docs/02-architecture.md`
- `docs/03-brand-icp-positioning.md`
- `docs/04-i18n-arabic-english.md`
- `docs/05-frontend-spec.md`
- `docs/06-design-system.md`
- `docs/07-cro-copy-pages.md`
- `docs/08-products-offers-cart-checkout.md`
- `docs/09-backend-fastapi-postgres.md`
- `docs/10-tracking-pixels-capi.md`
- `docs/11-orders-google-sheets.md`
- `docs/12-deployment-env-docker.md`
- `docs/13-qa-acceptance-checklist.md`
- `docs/14-coding-rules.md`

## Build Goal

Create a production-ready repository with:

- `frontend/`: Next.js App Router, TypeScript, Tailwind, `next-intl`, Arabic default, English switcher, RTL/LTR, premium responsive storefront.
- `backend/`: Python FastAPI, PostgreSQL, SQLAlchemy, Alembic migrations on startup, order API, Google Sheets webhook forwarding, Meta/TikTok/Snap CAPI.
- `sheets/`: copy the starter files from `docs/templates/`.
- Dockerfiles and `.env.example` files for frontend and backend.

## Business Context

Skinouva is a premium Arabic-first UAE DTC skincare brand selling two products:

- `سيروم الترانيكساميك + النياسيناميد ضد البقع الداكنة وتفاوت لون البشرة`
- `سيروم الأزيليك لحب الشباب الهرموني وآثاره`

The store is cash-on-delivery only. The goal is high AOV through bundle offers, cart drawer cross-sells, and a checkout-only upsell.

## Required Offer Flow

Each product has:

- 199 AED — 1 piece
- 279 AED — 2 pieces
- 349 AED — 3 pieces

On product page:

1. User selects offer.
2. CTA adds selected offer to cart.
3. Cart drawer opens immediately.
4. Cart drawer shows cross-sell carousel.
5. Cart CTA opens checkout modal.
6. Checkout modal has only full name and UAE phone number.
7. Validate UAE phone number.
8. On successful order submit, show 10-15 second upsell modal.
9. Upsell relevant complementary product for 99 AED.
10. Accept updates order; skip continues.
11. Thank-you page shows COD confirmation and order summary.

## i18n Requirements

- Arabic is default.
- English is one click away.
- Language switcher visible on desktop and mobile.
- Translate every UI element, product page, checkout, footer, form, validation message, system message, and policy page.
- RTL for Arabic, LTR for English.
- Persist selected language across navigation and future visits.
- Use `next-intl` best practices.

## Tracking Requirements

Implement deferred browser pixels and backend CAPI for:

- Meta
- TikTok
- Snapchat

Use matching event IDs for deduplication. Hash normalized phone numbers on backend for CAPI. Do not expose CAPI tokens in frontend. Purchase browser event fires only after backend order success and must use the same event ID as backend CAPI.

## Deployment Requirements

Domains:

- Frontend: `https://skinouva.shop`
- Backend: `https://api.skinouva.shop`

Database:

- PostgreSQL service name: `skinouva-db`
- Use `DATABASE_URL` from backend env.
- Do not commit real database credentials.

Both frontend and backend must be Dockerized and deployable on EasyPanel.

## Quality Bar

The website should feel like a premium skincare brand that owns its products, not a dropshipping store. It must be fast, mobile-first, bilingual, conversion-focused, and credible. Avoid fake medical claims, fake certifications, or fake verified reviews.

Use the checklist in `docs/13-qa-acceptance-checklist.md` as the definition of done.
