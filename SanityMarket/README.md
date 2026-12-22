# Sanity Market · Homepage

A local capture of Sanity's merch shop, made for design study.

- **Reference:** https://sanity.market/
- **Page title:** Sanity Market
- **Captured:** 2026-12-21
- **Run:** from the repository root, `python3 -m http.server 4351 --bind 127.0.0.1 --directory SanityMarket/dist`, then open `http://127.0.0.1:4351/`. In the gallery it is the `sanity-market` card, served at `/sites/sanity-market/`.
- **Rebuild:** `python3 SanityMarket/tools/capture.py` fetches the live page again and rewrites `dist/` and `assets-manifest.json`. Set `CAPTURE_CACHE=<dir>` to reuse downloads between runs.

## How it is built

sanity.market is a Shopify Hydrogen store (React Router 7, React 18, Tailwind v4) with its layout in Sanity. The server HTML holds the whole page and React hydrates it. The capture keeps that HTML and runs the site's own client code from local files. Only the server is replaced:

- **`tools/shim.js`** (copied to `dist/shim.js`) answers the cart calls in React Router's wire format, using a cart kept in `localStorage`. It also blocks outside hosts and sends links for uncaptured routes to the live site.
- **`tools/capture.py`** lists every patch to the site's files in its header.

## Files

- `dist/index.html`: the server-rendered page and its streamed loader data.
- `dist/assets/`: the client chunks and two stylesheets.
- `dist/data/root.js`: the root loader's response without the cart, which the shim appends.
- `dist/media/`: the 15 product photos, each at 800px and 1600px (WebP).
- `dist/images/`: the halftone dot tile (`grid-bg.png`), footer logo, social icons, favicon and share image.
- `dist/fonts/`: Waldenburg and IBM Plex Mono.
- `assets-manifest.json`: maps every saved file to its source URL.
- `screenshots/`: full-page desktop (1280) and mobile (390) captures of the local page.

## Sections

1. **Product grid:** 15 product tiles and one black Enable Debugging tile, all square, two columns on desktop and one on mobile. Each product is a cut-out photo on a flat color.
2. **Cart panel:** the right third on desktop, a halftone yellow panel with Hats, Clothing, Accessories and Goods slots. On mobile it is a 40px bar.
3. **Bottom bar:** the Sanity wordmark, squiggle and Shop®, then Collections and About, then the cart total and Checkout. It sticks to the bottom of the screen.
4. **Footer:** a full-screen blue panel with social links, the squiggle, the newsletter form, policy links and the country picker.

## Interactions

- **Tile hover (desktop):** shows the size buttons, or Add to cart for one-size items. Picking a size swaps the row for an orange size chip and Add to cart. The chip goes back to the sizes. Sold-out items say so.
- **Cart:** items land in their category's slot, which scrolls sideways when full. The x removes a line. The total and the terms note update, and the cart survives a reload.
- **Mobile cart:** the bar opens to a full-height panel and the plus turns into an x.
- **Enable Debugging:** overlays each tile with its Shopify id, category and raw data, and adds a cart readout with Clear Cart and a Product Age Analysis panel.
- **Country picker:** opens upward, closes on an outside click, and opens the chosen storefront on the live site.
- **Checkout:** opens the store's real Shopify checkout with the same items.

## Responsive breakpoints

- **800px:** one column to two, and the cart bar becomes the side panel.
- **1200px:** the footer goes from stacked to three columns.

## Tokens and reusable parts

The tokens live in `:root` of `dist/assets/tailwind-*.css`:

- **Colors:** `--color-brand-yellow` #ff0, `-blue` #0052ff, `-liteblue` #027ffd, `-green` #3fea00, `-orange` #f50, `-red` #f00.
- **Fonts:** `--font-sans` (Waldenburg), `--font-mono` (IBM Plex Mono).
- **Halftone:** `images/grid-bg.png` repeated at `background-size: 5px`.

The product tile and its size picker are in `ProductForm-*.js`. The cart, header and footer are in `root-*.js`.

## Checks (2026-12-21)

Run at desktop 1280×900 and mobile 390×844, at the root and on a copy rewritten for the gallery's `/sites/sanity-market/` prefix:

- **Visual match:** compared screen by screen with the live page, at most 0.04% of pixels differ, all inside photos. Scroll heights match: 4353px and 6846px.
- **Browser health:** no console errors, broken images or horizontal overflow, and no request leaves the local host. The one console warning ("Storefront client does not have query method available") also appears on the live site.
- **Interactions:** tested all of those listed above.

## Known differences

- Only the homepage is captured. Products, Collections, About and the policy pages open on the live site.
- The newsletter form sends nothing and shows no confirmation.
- Prices and stock are frozen at capture time.
- After a reload, a filled cart appears a moment after the page does.

## Reuse

Sanity's name, logos, product photos and copy belong to Sanity, and Waldenburg is a commercial typeface. Replace them before using this layout anywhere public or commercial.
