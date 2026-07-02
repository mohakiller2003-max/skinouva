# Arabic and English i18n

## Requirements

- Arabic is the default language.
- English is available with one click.
- Language switcher is visible in desktop header and mobile menu/header.
- Switching language translates every UI element, menu, button, form label, product page, checkout, footer, validation message, system message, and thank-you page.
- Layout switches automatically between RTL for Arabic and LTR for English.
- Selected language persists across navigation and future visits.
- Use a Next.js best-practice i18n solution.

## Recommended Implementation

Use `next-intl` with locale-prefixed routes:

- `/ar` default Arabic route
- `/en` English route

Redirect `/` to `/ar`.

Set:

- Arabic: `lang="ar"`, `dir="rtl"`
- English: `lang="en"`, `dir="ltr"`

Persist selected locale with:

- `NEXT_LOCALE` cookie
- Local storage backup if useful
- Route-aware language switcher that keeps the same page slug when possible

## Message Files

Create:

```text
frontend/src/messages/ar.json
frontend/src/messages/en.json
```

Every visible string must come from message files or localized product data. Do not hardcode copy inside components except non-user-facing constants.

## Localized Content Model

Products should support localized fields:

```ts
type LocalizedText = {
  ar: string;
  en: string;
};

type Product = {
  id: string;
  slug: { ar: string; en: string };
  name: LocalizedText;
  shortHeadline: LocalizedText;
  subheadline: LocalizedText;
  description: LocalizedText;
  ingredients: Array<{
    name: LocalizedText;
    benefit: LocalizedText;
  }>;
  offers: Array<{
    quantity: 1 | 2 | 3;
    priceAed: number;
    badge: LocalizedText;
  }>;
};
```

## Language Switcher UX

Desktop:

- Place in header near menu/cart.
- Display as `العربية | EN` or compact pill.
- Current language is visually active.

Mobile:

- Show in the top mobile header and inside the mobile drawer.
- Must be reachable without opening deep settings.

Behavior:

- Switching from Arabic product page should navigate to matching English product page.
- Switching from English product page should navigate to matching Arabic product page.
- Preserve cart state during language switch.

## RTL/LTR Implementation Rules

- Use logical CSS properties where possible: `ms`, `me`, `ps`, `pe`, `start`, `end`.
- Avoid hardcoded `left` and `right` unless the design truly needs physical placement.
- Tailwind can use `rtl:` and `ltr:` variants if configured.
- Use `dir` on the root HTML element.
- Icons like arrows should flip where direction implies movement.
- Header layout should feel natural in both languages.

## Validation Messages

Arabic examples:

- Name required: `اكتبي الاسم الكامل`
- Phone required: `اكتبي رقم الموبايل`
- Invalid UAE phone: `اكتبي رقم إماراتي صحيح يبدأ بـ 05 أو +971`
- Order submit error: `حدث خطأ بسيط. حاولي مرة ثانية أو تواصلي معنا.`

English examples:

- Name required: `Enter your full name`
- Phone required: `Enter your mobile number`
- Invalid UAE phone: `Enter a valid UAE number starting with 05 or +971`
- Order submit error: `Something went wrong. Please try again or contact us.`

## Acceptance Criteria

- No visible English appears in Arabic mode except brand name `Skinouva`.
- No visible Arabic UI appears in English mode except brand logo lockup if intentionally shown.
- Product names, product claims, offers, validation messages, checkout copy, cart copy, policies, footer, and thank-you content are translated.
- Refreshing the page keeps selected language.
- Navigating to another page keeps selected language.
- Cart contents survive language switching.
