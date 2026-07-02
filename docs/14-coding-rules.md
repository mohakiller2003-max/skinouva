# Coding Rules

## General

- Keep implementation simple, typed, and production-oriented.
- Do not hardcode visible UI strings in components.
- Do not commit real secrets.
- Keep pricing constants server-side and mirror them frontend-side only for display.
- Backend must always recalculate totals.
- Treat Arabic as the primary language.

## Frontend Rules

- Use TypeScript everywhere.
- Use Next.js App Router.
- Use `next-intl` for translations.
- Use Tailwind for styling and design tokens.
- Use accessible dialog/drawer primitives.
- Use Zustand for cart and checkout state.
- Use Zod schemas for form validation.
- Use `next/image` for images.
- Use logical CSS and RTL-aware classes.
- Defer all marketing pixels.
- Never expose CAPI tokens in frontend code.

## Backend Rules

- Use Pydantic models for request and response validation.
- Use SQLAlchemy models and Alembic migrations.
- Use server-side product and pricing definitions.
- Validate and normalize UAE phone numbers server-side.
- Hash identifiers only on backend for CAPI.
- Do not let sheet or tracking failures break a successfully stored order.
- Add structured logging without leaking raw personal data in tracking logs.
- Run migrations at container startup.

## Copy and Claims Rules

- Use premium, calm Arabic.
- No fake medical claims.
- No fake certifications.
- No fake verified reviews.
- Use "helps improve the appearance of" style claims.
- Keep COD reassurance close to checkout CTAs.

## Testing Rules

Minimum:

- Unit tests for UAE phone normalization.
- Unit tests for backend price recalculation.
- Unit tests for upsell validation.
- Basic frontend tests for language switcher and checkout validation if test setup is added.

Manual:

- Full Arabic order flow.
- Full English order flow.
- Language switch during cart flow.
- Pixel/CAPI dedup verification in platform tools.
