# QA and Acceptance Checklist

## i18n

- Arabic is default at `/` and `/ar`.
- English works at `/en`.
- Language switcher is visible on desktop.
- Language switcher is visible on mobile.
- Switching language keeps the equivalent current page when possible.
- All UI copy is translated.
- Checkout validation messages are translated.
- Footer and policy pages are translated.
- Arabic uses RTL layout.
- English uses LTR layout.
- Selected language persists after refresh.

## Storefront

- Header logo matches the requested concept.
- Home page feels branded and premium.
- Collection page shows both products clearly.
- Each product page has long-form landing-page sections.
- Desktop sections alternate image/text layout.
- Mobile pages are readable and fast.
- Sticky mobile CTA works.
- Product image placeholders are premium and easy to replace later.

## Offers and Cart

- Each product has 199/279/349 AED offers.
- Selected offer adds correct item to cart.
- Product CTA opens cart drawer.
- Cart drawer shows cross-sell carousel.
- Cross-sell logic changes based on cart contents.
- Cart subtotal and total are correct.
- Cart persists across navigation and language switching.

## Checkout and Upsell

- Checkout opens from cart CTA.
- Checkout has only name and phone fields.
- Invalid UAE phone numbers are rejected.
- Valid UAE phone numbers are accepted and normalized.
- Duplicate submit is prevented.
- Successful order shows 10-15 second upsell.
- Upsell price is 99 AED only.
- Accepting upsell updates backend and total.
- Skipping upsell goes to thank-you page.
- Thank-you page shows order summary and COD reassurance.

## Backend

- `GET /health` returns OK and checks database.
- `POST /orders` validates server-side prices.
- `POST /orders` stores order and items.
- `POST /orders` forwards to Google Sheets.
- `POST /orders/{order_id}/upsell` prevents duplicate upsells.
- Alembic migrations run on startup.
- CORS allows only production frontend origins.
- Errors return safe codes.

## Tracking

- Meta Pixel loads deferred.
- TikTok Pixel loads deferred.
- Snap Pixel loads deferred.
- CAPI tokens are never in frontend.
- Purchase browser event fires only after backend order success.
- Browser and server purchase share identical event ID.
- Meta phone hash uses normalized country-code digits.
- TikTok phone hash uses E.164 with `+` where required.
- Snap phone hash removes non-numeric characters and includes country code.
- Pixel/CAPI deduplication is verified in platform test tools.

## Deployment

- Frontend Docker builds.
- Backend Docker builds.
- Backend migrations run on container start.
- Environment examples exist.
- No real secrets are committed.
- `skinouva.shop` works.
- `api.skinouva.shop` works.
- Google Sheets webhook works from backend.

## Performance

- Images use `next/image`.
- Pixel scripts are deferred.
- Initial page load is not blocked by tracking.
- Mobile Lighthouse performance is acceptable.
- Fonts are optimized and not excessive.

## Compliance and Claims

- No fake certifications are displayed.
- No medical claims are made.
- Reviews are not labeled verified unless they are real.
- Policies exist and are linked in footer.
- COD terms are clear.
