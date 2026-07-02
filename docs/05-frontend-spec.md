# Frontend Spec

## App Structure

Recommended structure:

```text
frontend/
  app/
    [locale]/
      layout.tsx
      page.tsx
      collection/page.tsx
      products/[slug]/page.tsx
      about/page.tsx
      contact/page.tsx
      thank-you/page.tsx
      policies/
  src/
    components/
    features/cart/
    features/checkout/
    features/i18n/
    features/tracking/
    data/products.ts
    lib/
    messages/
```

## Header

Logo concept:

- On the right in Arabic layout: a simple `S` inside a clean circle using the main brand color.
- Next to it: elegant text lockup.
- Arabic brand name: `سكينوفا`
- Below it: `Skinouva`
- Style: luxurious, clean, minimal, premium skincare.

Header items:

- Logo
- Home
- Collection
- About Us
- Contact Us
- Language switcher
- Cart button with item count
- Mobile menu button

Arabic layout should feel natural for RTL. English layout should mirror into LTR.

## Footer

Include:

- Brand lockup and short positioning statement
- Quick links
- Product links
- Policies
- Contact information
- COD and UAE delivery badges
- Social links placeholders: TikTok, Snapchat, Instagram
- Language switcher or current language links

## Home Page Sections

1. Premium hero
   - Arabic-first promise
   - Product pair visual placeholder
   - CTA to collection
   - Secondary CTA to best-selling serum
   - Trust strip: COD UAE, fast delivery, selected ingredients, secure order

2. Problem-aware section
   - Dark spots, uneven tone, acne marks, hormonal breakouts
   - Use empathetic language, not fearmongering

3. Two-product collection preview
   - Product cards with star rating placeholder, headline, subheading, offer anchor, CTA

4. Ingredient authority
   - Tranexamic, niacinamide, azelaic acid
   - Explain benefits cosmetically

5. Why Skinouva
   - UAE-focused, simple routines, premium feel, COD convenience

6. Social proof
   - Reviews, UGC placeholders, creator video placeholders

7. Routine education
   - Morning/evening guidance and consistency expectations

8. Final CTA
   - Bundle-led CTA

## Collection Page

Purpose:

- Make the store feel curated, not crowded.
- Use the two products everywhere without making the catalog look thin.

Sections:

- Collection hero: `روتين مركز لمظهر بشرة أصفى وأكثر توازنًا`
- Product cards
- Compare concerns table/cards
- Bundle/value block
- FAQ

Product card requirements:

- Product image placeholder
- Star rating: `4.8/5` placeholder until real reviews
- Emotional headline
- Scientific subheading
- Offer preview
- Scarcity line: `كمية محدودة لهذا الأسبوع` / `Limited weekly stock`
- CTA: `اختاري العرض` / `Choose Offer`

## Product Page Template

Each product page must be a long-form landing page with:

- Hero with offer selector above the fold
- Star rating/social proof
- Sticky mobile CTA
- Product benefit bullets
- Ingredient science
- Alternating text/image sections on desktop
- How to use
- Who it is for
- What to expect timeline
- Bundle selector
- Reviews and UGC placeholders
- FAQ
- Final offer block

Desktop section pattern:

- Section 1: text on right, image on left in Arabic
- Section 2: image on right, text on left
- Mirror appropriately in English

## Cart Drawer

Triggered when:

- User clicks product CTA after selecting an offer.
- User clicks cart icon.

Includes:

- Order items
- Quantity/offer info
- Subtotal
- Free or fast delivery message if applicable
- Trust badges
- Cross-sell carousel
- Checkout CTA

Cross-sell logic:

- If cart contains Tranexamic serum, cross-sell Azelaic serum.
- If cart contains Azelaic serum, cross-sell Tranexamic serum.
- If both are in cart, cross-sell 3-piece upgrade or routine bundle.

## Checkout Modal

Cash on delivery only.

Fields:

- Full name
- UAE phone number

Validation:

- Name is required, minimum 2 words recommended.
- Phone must be a valid UAE mobile number.
- Accept formats like `05XXXXXXXX`, `9715XXXXXXXX`, `+9715XXXXXXXX`.
- Normalize to E.164 for backend/tracking: `+9715XXXXXXXX`.

Checkout CTA should:

- Submit to backend.
- Show loading state.
- Prevent duplicate submissions.
- Fire browser `Purchase` or equivalent only when backend confirms the order.

## Upsell Modal

After valid checkout submission:

- Show for 10-15 seconds.
- Offer relevant complementary product for `99 AED`.
- Include accept and skip actions.
- If accepted, update backend order and thank-you order summary.
- Do not block thank-you forever; user can skip clearly.

## Images

Use premium sample placeholders until final assets are provided.

Recommended:

- Soft beige/cream backgrounds
- Minimal serum bottle mockups
- Macro skin texture abstract images
- UAE lifestyle flatlays

Do not use random low-quality dropshipping images.
