# osud.com — V6.0 mobile-first standalone demo

Open the folder in VS Code and use Live Server on `index.html`, or run `python -m http.server 5500` and visit http://localhost:5500. No build, package installation, upgrade script or previous folder required.

## Features
- Two homepage category buttons; click again or use “সব দেখুন” to clear filtering. All eight original base demo products are shown initially.
- Quick-order bottom sheet (mobile) / modal (desktop): choose size, enter Bangla or English quantity, live subtotal, add to cart or proceed directly to checkout. Direct checkout includes existing cart items.
- Original sample base product names, sizes and prices; additional configurable SKU in `osud-variants.js` (60ml example is illustrative). The product detail page remains optional.
- Persistent cart, max 99 per SKU, S10/A20 (both 10%), delivery inside Dhaka ৳80 / outside ৳130, payment selection, demo confirmation. No backend or real payment.
- Header, footer, cart, checkout and product detail were reconstructed from the accessible V5 code, not a byte-for-byte copy of its CSS/markup. The V5 project is unchanged.

## Images
Original WEBP files were listed on GitHub but could not be downloaded into this environment. The app tries local `assets/<id>.webp`, then the original public GitHub raw URL, then a bundled local illustrative SVG fallback. To use original images offline, copy the eight `.webp` files from the V5 `assets/` folder into this project's `assets/` folder. Google Fonts are optional online resources with system font fallbacks.

## Deploy
Vercel: framework Other, root ./, no build command. Or upload the project contents to a static web host. Hash routes do not need server rewrite rules.

This is a client-preview demo. Replace all sample data, confirm medicine-sale compliance, and implement authenticated backend order handling, inventory, payment verification and production privacy/security before launch.

## Verification
JavaScript syntax checks and in-memory Chromium UI smoke tests passed at 320, 375, 390, 768 and 1440 px: home/category counts, variant selection, quantity price, add to cart, direct checkout, coupon, outside-Dhaka delivery, order confirmation and horizontal overflow on home/checkout. Browser tests used mocked browser storage and local fallback image fixtures because normal browser navigation was restricted in the build environment. Test original image loading, persistence after reload and deployed site on a real phone before client delivery.
