# Design System

## Visual Direction

Skinouva should feel like a premium skincare brand:

- Clean
- Minimal
- Soft
- Feminine
- Scientific
- Trustworthy
- Local to UAE without visual cliches

Use generous whitespace, calm colors, rounded components, elegant typography, and restrained motion.

## Colors

Recommended palette:

- Pearl: `#F8F3EC`
- Warm ivory: `#FFFDF8`
- Sand: `#E7D6C4`
- Soft taupe: `#B79F8A`
- Deep mocha text: `#3C302A`
- Muted rose: `#C89A8C`
- Sage accent: `#9DAF9B`
- Gold accent: `#B8945E`
- Error: `#B94A48`
- Success: `#4E7D5A`

Use gold sparingly for authority badges and best-value markers.

## Typography

Arabic:

- Use `Noto Kufi Arabic`, `IBM Plex Sans Arabic`, or `Tajawal`.
- Prefer a refined Arabic font with good legibility on mobile.

English:

- Use `Inter`, `Geist`, or `Manrope`.

Logo text:

- Arabic brand text should feel elegant and modern.
- English `Skinouva` can use a premium serif-like or modern sans display style if performance allows.

## Layout

Global:

- Max content width: `1180px` or `1200px`
- Section vertical padding desktop: `72-112px`
- Section vertical padding mobile: `48-72px`
- Border radius: `20-28px` for cards, `999px` for pills
- Use soft shadows, not heavy ecommerce shadows

Responsive:

- Mobile-first CSS
- Sticky bottom CTA on product pages
- Header must stay usable on small screens
- Cart drawer should occupy full width on mobile and right/left side on desktop depending on direction

## Components

Create reusable components:

- `Logo`
- `LanguageSwitcher`
- `Header`
- `MobileMenu`
- `Footer`
- `ProductCard`
- `OfferSelector`
- `TrustBadges`
- `ReviewCard`
- `IngredientCard`
- `CartDrawer`
- `CheckoutModal`
- `UpsellModal`
- `SectionShell`
- `ImagePlaceholder`
- `FaqAccordion`
- `PixelDeferredLoader`

## Logo Details

Logo mark:

- Circle with `S`
- Main brand color: muted rose or deep mocha
- Clean, not playful

Lockup:

- Arabic: `سكينوفا`
- English below: `Skinouva`
- Keep both visible in logo because bilingual trust matters.

## UI Style

Buttons:

- Primary: deep mocha background, ivory text
- Secondary: transparent/ivory with mocha border
- Offer CTA: strong but premium, not neon

Badges:

- `الدفع عند الاستلام`
- `توصيل داخل الإمارات`
- `مختار بعناية`
- `أفضل قيمة`

Forms:

- Large touch-friendly inputs
- Clear Arabic labels
- Phone field can visually hint `05XXXXXXXX`
- Validation message directly under field

Motion:

- Use subtle fade/slide only.
- Avoid aggressive popups and shaking animations.
- Cart drawer and modal animations should be under 250ms.

## Accessibility

- All dialogs must trap focus.
- Buttons need clear focus states.
- Color contrast must be readable.
- Do not rely on color alone for offer selection.
- Inputs must have labels, not just placeholders.
