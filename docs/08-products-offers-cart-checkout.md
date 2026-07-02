# Products, Offers, Cart, and Checkout

## Product IDs

Use stable IDs:

- `tranexamic-niacinamide-serum`
- `azelaic-acne-marks-serum`

## Offers

For each product:

| Quantity | Price |
| --- | ---: |
| 1 piece | 199 AED |
| 2 pieces | 279 AED |
| 3 pieces | 349 AED |

Offer selector display:

- 1 piece: starter
- 2 pieces: popular
- 3 pieces: best value

Arabic labels:

- `قطعة واحدة`
- `قطعتان`
- `3 قطع`
- `الأكثر طلبًا`
- `أفضل قيمة`

English labels:

- `1 Piece`
- `2 Pieces`
- `3 Pieces`
- `Most Popular`
- `Best Value`

## Product Page CTA Behavior

Each product page CTA must:

1. Read selected offer.
2. Add product and selected bundle to cart.
3. Open cart drawer immediately.
4. Show cross-sell carousel in cart.

CTA examples:

- Arabic: `أضيفي العرض للسلة`
- English: `Add Offer to Cart`

## Cart Drawer Cross-Sells

Show relevant product as cross-sell:

- If selected product is Tranexamic serum: show Azelaic serum.
- If selected product is Azelaic serum: show Tranexamic serum.
- If cart has both: show a bundle upgrade or extra quantity upgrade.

Cross-sell card:

- Product image
- Short concern-based headline
- Star rating
- Offer teaser
- CTA to add 1 piece or open product page

Recommended cross-sell CTA:

- Arabic: `أضيفيه للروتين`
- English: `Add to Routine`

## Checkout Modal

Fields:

- Full name
- Phone number

Do not ask for address initially unless logistics requires it. If delivery company requires address, add city/area as optional phase 2. For the current brief, use only name and phone.

Form requirements:

- Validate on frontend and backend.
- Accept only UAE mobile numbers.
- Normalize phone to E.164 format before backend storage/tracking.
- Use anti-duplicate submission lock.
- Capture locale, cart, total, UTM parameters, click IDs, page URL, user agent where available.

Valid examples:

- `0501234567`
- `+971501234567`
- `971501234567`

Invalid examples:

- Landline numbers
- Too short/too long
- Non-UAE numbers
- Random repeated digits if anti-fraud validation is added later

## Backend Phone Normalization Rule

Normalize to:

`+9715XXXXXXXX`

Suggested Python behavior:

- Strip whitespace and separators.
- If starts with `05` and length is 10, convert to `+9715XXXXXXXX`.
- If starts with `9715` and length is 12, convert to `+9715XXXXXXXX`.
- If starts with `+9715` and length is 13, accept.
- Reject all other formats.

## Upsell Flow

After order submit succeeds:

- Show upsell modal for 10-15 seconds.
- Use complementary product.
- Price: `99 AED`.
- This is the only place where a product is discounted.

Arabic upsell headline:

`عرض خاص بعد الطلب فقط`

Arabic upsell body:

`أضيفي السيروم المكمل لروتينك بسعر 99 درهم فقط قبل تأكيد الطلب النهائي.`

English upsell headline:

`Special offer after checkout only`

English upsell body:

`Add the complementary serum to your routine for only 99 AED before final confirmation.`

Actions:

- Accept: update order total and items.
- Skip: continue to thank-you page.

## Thank-You Page

Must include:

- Order confirmation message
- COD reminder
- Order summary
- Phone number used
- Delivery/confirmation note
- Social proof or next-step reassurance

Arabic message:

`تم استلام طلبك بنجاح. فريق التأكيد قد يتواصل معك على الرقم المسجل قبل التوصيل.`

English message:

`Your order has been received successfully. Our confirmation team may contact you on the registered number before delivery.`

## High AOV Rules

- Default preselect 2-piece or 3-piece only if ethically clear; recommended: preselect 2-piece as popular and visually emphasize 3-piece best value.
- Show per-piece value for bundles.
- Explain why 2-3 pieces make sense: consistency over weeks.
- Use cart drawer to suggest complementary routine.
- Offer the 99 AED upsell only after valid order submission.

## System Events

Track these events:

- `ViewContent`
- `AddToCart`
- `InitiateCheckout`
- `Purchase`
- `UpsellViewed`
- `UpsellAccepted`
- `UpsellSkipped`

Use matching `event_id` for browser pixel and CAPI when both are fired for the same action.
