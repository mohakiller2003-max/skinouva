# Tracking, Pixels, and CAPI

## Goal

Implement browser pixels and server-side CAPI for:

- Meta
- TikTok
- Snapchat

Browser pixels must be deferred for speed. Server-side events must use normalized and hashed identifiers where required.

## Core Rules

- Generate a stable `event_id` for each tracked user action.
- Send the same event ID to browser pixel and server CAPI when both represent the same event.
- Deduplication depends on matching event name and event ID.
- Store click IDs and UTM values from landing URLs.
- Do not hash in browser unless a platform-specific browser advanced matching setup explicitly needs it.
- Hash personal identifiers on the backend before CAPI.
- Never log raw personal data in tracking logs.

## Phone Normalization

For UAE phone numbers:

- Frontend accepts: `05XXXXXXXX`, `9715XXXXXXXX`, `+9715XXXXXXXX`
- Backend normalizes to E.164: `+9715XXXXXXXX`
- Meta normalized phone for hashing should remove symbols and `+`: `9715XXXXXXXX`
- TikTok phone should use E.164 with `+` before hashing if the API field expects E.164.
- Snapchat normalized phone should remove non-numeric characters and include country code: `9715XXXXXXXX`

## Meta

Browser:

- Load Meta Pixel after hydration and preferably after consent/idle if consent tooling is added.
- Use `fbq('track', eventName, params, { eventID })`.

CAPI:

- Endpoint: Meta Conversions API.
- Include `event_name`, `event_time`, `event_id`, `action_source`, `event_source_url`, `user_data`, `custom_data`.
- Hash phone with SHA-256 after normalization.
- Include `fbp` and `fbc` cookies when available.

Dedup:

- Browser `eventID` must exactly match server `event_id`.

Purchase custom data:

- `currency: "AED"`
- `value`
- `contents`
- `content_ids`
- `content_type: "product"`
- `order_id`

## TikTok

Browser:

- Defer TikTok Pixel load.
- Use standard ecommerce events: `ViewContent`, `AddToCart`, `InitiateCheckout`, `CompletePayment`.
- Pass `event_id` for deduplication.

Events API:

- Include event name, timestamp, event ID, page URL, user agent, IP, content IDs, value, currency.
- Include `ttclid` if captured from landing URL.
- Hash email/phone if provided. This store only collects phone, so hash normalized phone.
- For phone matching, normalize to E.164 with `+` before hashing when using TikTok matching fields.

Dedup:

- Same event name and same `event_id` across Pixel and Events API.

## Snapchat

Browser:

- Defer Snap Pixel load.
- Use Snap ecommerce events: `VIEW_CONTENT`, `ADD_CART`, `START_CHECKOUT`, `PURCHASE` or closest SDK-supported names.
- Pass client dedup ID / transaction ID according to SDK support.

CAPI:

- Include `pixel_id`, timestamp, event type, event conversion type `WEB`, page URL, user agent, IP when available.
- Include hashed phone number, normalized before SHA-256.
- Include `event_id`/`client_dedup_id`.
- For purchase, include order ID / transaction ID for additional deduplication.

Dedup:

- Use matching event ID across Snap Pixel and CAPI.
- For purchase, also align transaction/order ID.

## Deferred Loading Pattern

Frontend should:

- Render page immediately.
- Queue tracking calls in a lightweight local queue.
- Load pixel scripts after `requestIdleCallback`, route stabilization, or a short timeout.
- Flush queued events after script loaded.
- Always submit server events through backend for confirmed orders.

## Recommended Event IDs

Generate on frontend for UI events:

```ts
const eventId = `${eventName}_${Date.now()}_${crypto.randomUUID()}`;
```

For purchase:

- Generate `purchase_event_id` before submitting checkout.
- Send it in `/orders`.
- Backend stores it and uses it for CAPI purchase.
- Browser fires purchase with the same ID only after backend confirms order creation.

## Events to Implement

View product:

- Browser: yes
- Server: optional

Add to cart:

- Browser: yes
- Server: optional endpoint if desired

Initiate checkout:

- Browser: yes
- Server: optional endpoint if desired

Purchase/order submitted:

- Browser: yes after backend success
- Server: yes from backend

Upsell accepted:

- Browser: custom event
- Server: custom event or purchase update event

## Privacy and Security

- Do not expose CAPI access tokens in frontend.
- CAPI calls happen only on backend.
- Hash phone on backend with SHA-256.
- Keep raw phone only in `orders` table for operations; do not include raw phone in tracking payload logs.
- Add request timeouts and error capture so tracking failures do not block order success.

## Testing

Use platform test tools:

- Meta Test Events with `META_TEST_EVENT_CODE`
- TikTok test event code if available
- Snap Events Manager diagnostics

Verify:

- Browser and CAPI show one deduplicated event, not double-counted events.
- Event IDs match exactly.
- Phone hash format is lowercase SHA-256 hex.
- TikTok phone normalization includes `+` before hashing where required.
- Snap phone normalization removes `+` before hashing.
