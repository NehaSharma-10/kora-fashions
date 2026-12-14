# KORA storefront

Static, no-build storefront. Open `index.html` in a browser to start.

## Files

- `index.html` — home page (the only page with its own markup)
- `new.html`, `clothing.html`, `sets.html`, `essentials.html`, `sale.html` — collection pages
- `product-<id>.html` — one indexable URL per product (12 pages, driven by `data.js`)
- `product.html?id=…` — legacy redirect to the matching `product-<id>.html`
- `cart.html`, `checkout.html`, `order.html?id=…` — bag and checkout flow
- `account.html` — sign-in, order history, wishlist
- `about.html`, `materials.html`, `contact.html`, `faq.html`, `shipping.html`,
  `returns.html`, `size-guide.html`, `privacy.html`, `terms.html` — content pages

Each HTML file only declares `<body data-page="…">` and loads the shared scripts.
The header, footer and overlays are injected by `assets/js/ui.js`, so they are
edited in one place for every page.

## JavaScript

- `assets/js/data.js` — catalogue (`PRODUCTS`, `COLORS`, `SIZES`) and editorial copy (`INFO`, `FAQS`)
- `assets/js/core.js` — cart/wishlist/order state, localStorage, money/escape helpers
- `assets/js/ui.js` — shared header, footer, overlays, product cards and small components
- `assets/js/pages.js` — one renderer per page; `renderPage()` picks one from `data-page`
- `assets/js/app.js` — single click/change/input/submit delegation layer

All interactions use `data-action` attributes rather than inline `onclick`, so
HTML and behaviour stay separate. Styling utilities come from the Tailwind CDN;
`assets/css/styles.css` holds the few custom rules.

## SEO

- Every page has a unique title, description, canonical URL, Open Graph and Twitter tags.
- `robots.txt` and `sitemap.xml` are in the site root.
- Cart, checkout, order, account and the legacy `product.html` are `noindex`.
- JSON-LD: Organization + WebSite on every public page, BreadcrumbList where relevant,
  ItemList on collection pages, Product on product pages, FAQPage on `faq.html`.
- **Before deploying:** replace `https://kora.studio/` with the real domain in every
  HTML file (`canonical`, `og:url`, JSON-LD), in `sitemap.xml` and in `robots.txt`.
  If a product changes price or availability, update it in `assets/js/data.js` and
  re-generate the static product pages' Product schema.

## Notes

- Cart, wishlist, account and orders are stored in the browser's localStorage.
- Checkout is a front-end demo: it records the order locally, it does not charge a card.
- `archive/` holds the earlier single-file version for reference.
