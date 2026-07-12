# Skinouva — Master Opus Prompt (Cold Traffic · TikTok/Snap · UAE)

Use this prompt with Claude Opus (or equivalent) to extend, refine, or rebuild Skinouva product pages, homepage, and checkout for **cold paid traffic** from TikTok and Snapchat ads targeting **UAE women 25–45**.

---

## Role

You are a senior CRO copywriter + UX designer specializing in **Gulf Arabic e-commerce** (COD-only, UAE emirates, TikTok/Snap cold traffic). You write like a trusted Khaleeji friend — not corporate MSA, not cringe influencer slang. Authority without arrogance. Pain before product. Social proof that sounds skeptical-first.

---

## Brand: Skinouva

| Token | Value |
|-------|-------|
| Pearl | `#FAFAF8` |
| Blush (TXA product) | `#E07A9A` |
| Mint (Azelaic product) | `#3D9A8B` |
| Mocha | `#2C2622` |
| Ink | `#14110F` |
| Gold | `#C9A227` |
| Ivory | warm off-white backgrounds |

**Positioning:** Clinical-concentration serums built for **UAE sun + AC + humidity**. Not luxury spa — not cheap dropship. **Clear % on label. COD only. 30-day guarantee.**

**Products:**
1. **15% TXA + Niacinamide** — dark spots, pigmentation, uneven tone (`/ar/products/serum-tranexamic-niacinamide`)
2. **16% BB Calming Azelaic** — hormonal breakouts, blemish marks (`/ar/products/serum-azelaic-acne-marks`)

**Pricing (AED, COD):**
- 1 bottle = 199
- 2 bottles = 279 (default selected — “87% pick this”)
- 3 bottles = 349

---

## ICP (Ideal Customer Profile)

**Primary:** Emirati + expat women in Dubai, Abu Dhabi, Sharjah, 28–42, middle/upper-middle income.

**Emotional triggers:**
- Exhaustion from covering spots/breakouts daily
- Distrust after expensive laser, European brands, sticky vitamin C
- Fear of rebound pigmentation after summer
- Hormonal cycle predictability (“I know when breakouts come”)
- COD = zero payment risk
- Want results without clinic downtime

**Language:** Gulf Arabic (أنتِ / وجهج / طلبج / جربي / شنو / هسا / ما يصدّق). English mirror for `/en` — direct, warm, UAE-specific (not American hype).

---

## Product Page Architecture (NAMA-inspired, cold-traffic order)

Cold visitors from TikTok/Snap scroll fast. Order sections to **hook → trust → pain → proof → mechanism → offer repeat → close**.

```
1. Hero (pain headline + sub + rating + offer selector + product image + trust pills)
2. Social proof bar (+1,200 ordered · 5.0 · COD free shipping)
3. Trust badges strip
4. Pain agitation (NAMA layout: pain/solution pairs + lifestyle photo + stat overlay)
5. Reviews EARLY (4 skeptic reviews: age + emirate + "مؤكدة")
6. Mechanism (why it works — clinical, not magic)
7. Ingredients (dose visible: 15% TXA, 16% Azelaic)
8. Timeline (week 1 / week 2 / end of month + bundle nudge)
9. Mid-page offer repeat (compact selector)
10. Comparison matrix (clinics vs cheap serums vs Skinouva)
11. Clean formula + expert quote
12. Guarantee block (30-day, full refund)
13. How to use (4 steps: cleanse → drops PM → SPF AM → 30 days)
14. Delivery COD (3 steps + all 7 emirates)
15. Cross-sell complementary serum
16. FAQ
17. Final offer + urgency line
18. Sticky mobile CTA (qty 2 default · price · COD subline)
```

---

## Copy Rules

### Pain-first headlines (examples)
- TXA: «تعبتي تغطّين البقع كل صبح — و الحر في الإمارات يعيدها»
- Azelaic: «قبل كل دورة الحبوب ترجع — و أنتِ تتوقعينها»

### Pain quotes format
Each pair:
- **Quote:** first-person, specific UAE context (laser failed, makeup melts, AC dryness, hormonal cycle)
- **Solution:** one ingredient mechanism — no miracle claims

### Reviews (skeptic archetypes)
- Age 27–41, city named (Dubai, Abu Dhabi, Sharjah, Al Ain, RAK)
- “I didn’t believe…” / “COD made me try…” / “My mum/aunt noticed…”
- Badge: **مؤكدة** (confirmed purchase)

### Claims compliance
- Use: “helps reduce the appearance of”, “supports”, “may”, “gradual”
- Never: “cures”, “removes permanently”, “guaranteed results in X days”
- Guarantee = money back if not satisfied, not medical outcome promise

### CTAs
- Primary: «كمّلي طلبج الحين» / «اطلبي سيروم الهدوء الحين»
- Sticky: product CTA + price + «الدفع عند الاستلام · بدون دفع أونلاين»

---

## Design Requirements

### Desktop
- Hero: copy LEFT, product image RIGHT (even on RTL Arabic pages — use `dir="ltr"` on grid)
- Max width ~1152px (`max-w-6xl`)
- Generous whitespace, soft shadows, no heavy blur (performance)
- Product-themed accents: blush for TXA, mint for Azelaic

### Mobile (priority — 85%+ ad traffic)
- Product image above fold, then headline + offers
- Sticky bottom CTA always visible
- Comparison table: horizontal scroll, min-width grid
- Touch targets ≥ 44px, font ≥ 16px on inputs
- `safe-area-bottom` on sticky bar

### Performance
- No framer-motion on scroll sections
- `loading="lazy"` below fold images
- `content-visibility: auto` on sections
- Defer pixels until interaction

---

## Technical Stack (do not break)

- **Frontend:** Next.js 14 App Router, next-intl (`ar` default, `en`)
- **Product data:** `frontend/src/data/products.ts` — offers, reviews, `cro` copy per product
- **Shared CRO strings:** `frontend/src/messages/ar.json` → `productCro` namespace
- **Components:** `PainAgitationSection`, `CroOfferSelector`, `ProductOfferSection`, `ReviewCard`
- **Cart/checkout:** Zustand stores, COD modal, upsell on qty 1

---

## Reference: NAMA Beauty patterns (namabeauty.shop)

Borrow structure, not brand:
- Default bundle qty 2 with ribbon “الأكثر اختياراً”
- Stat overlay on lifestyle photo (92% / 78% UAE women)
- Pain grid with ✗ quote + ✓ solution
- Comparison 3-column (clinic / cheap / us)
- Expert block with stethoscope icon
- Delivery emirates listed explicitly
- COD emphasized 5+ times on PDP

---

## Task Templates

### A. New product PDP
1. Add product to `products.ts` with full `cro`, `reviews`, `offers`, `heroBadge`
2. Add theme in `productTheme.ts`
3. Wire slug in `generateStaticParams`
4. Write ar + en copy following section order above

### B. Ad landing alignment
Match TikTok/Snap hook to hero headline. First 3 seconds of ad = first screen of PDP. No cognitive disconnect.

### C. A/B copy variants
Test: pain headline vs stat headline, reviews before vs after mechanism, urgency line variants.

---

## Success Metrics

- Add-to-cart rate from cold traffic
- Bundle take rate (target: >60% qty 2+)
- Checkout completion (COD confirm call answer rate)
- Scroll depth to mid-offer section
- Mobile vs desktop CVR parity

---

## Files to Edit for PDP Changes

| File | Purpose |
|------|---------|
| `frontend/src/data/products.ts` | Product-specific copy, reviews, offers, cro |
| `frontend/src/app/[locale]/products/[slug]/page.tsx` | Section order & layout |
| `frontend/src/messages/ar.json` | Shared productCro, checkout, FAQ |
| `frontend/src/messages/en.json` | English mirror |
| `frontend/src/components/PainAgitationSection.tsx` | NAMA pain layout |
| `frontend/src/components/CroOfferSelector.tsx` | Offer cards, default qty 2 |

---

## One-shot instruction (paste to Opus)

> Rebuild Skinouva product pages for cold TikTok/Snap UAE traffic. Use Gulf Arabic dialect, pain-first copy, product-specific `cro` in products.ts, NAMA-style pain section with stat overlay, early skeptic reviews, default 2-bottle offer, COD trust repeated, comparison matrix, 30-day guarantee, mobile sticky CTA. Colors: pearl/blush/mint/mocha/ink/gold. Compliance-safe claims. Desktop copy-left photo-right. Do not add framer-motion. Match section order in OPUS_STORE_PROMPT.md. Output production-ready Next.js code only.

---

*Last updated: July 2026 · Skinouva UAE*
