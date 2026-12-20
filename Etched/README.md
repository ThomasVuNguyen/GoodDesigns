# Etched · Homepage

A local capture of Etched's homepage ("Frontier Inference Clusters"), made for design study.

- **Reference:** https://www.etched.com/
- **Page title:** Etched
- **Captured:** 2026-12-19
- **Run:** from the repository root, `python3 -m http.server 4330 --bind 127.0.0.1 --directory Etched/dist`, then open `http://127.0.0.1:4330/`. In the gallery it is the `etched` card, served at `/sites/etched/`. The gallery build rewrites the root-absolute paths for that prefix.
- **Rebuild:** `python3 Etched/tools/capture.py` fetches the live page again and rewrites `dist/` and `assets-manifest.json`. Set `CAPTURE_CACHE=<dir>` to reuse downloads between runs.

## How it is built

etched.com is a Next.js App Router site built with Turbopack and styled with Tailwind v4. Its copy and images come from Sanity. The server HTML holds the whole page, and the React app hydrates it to run everything interactive. The capture keeps that runtime and runs it from local files. Nothing is reimplemented, so the geometry, type and motion are the site's own.

What the capture script changes:

- **Images:** every `cdn.sanity.io` image URL points at one local WebP in `dist/media/`, at up to 2560px wide. The srcset widths all name that one file.
- **next/image:** switched to unoptimized, so the one bundled image (`rail-rack`) loads from its file instead of `/_next/image`.
- **Analytics:** Vercel Analytics and Speed Insights never load.
- **Bot check:** Kasada's bot protection is switched off, so its SDK never loads.
- **Network:** `shim.js` answers the early-access form locally and blocks every other host (see below).
- **Links:** Join Us, Progress and the footer's legal pages open on the live site as plain links, so the router doesn't prefetch routes this capture lacks. The logo links to `#main`, the top of this page.

## Files

- `dist/index.html`: the server-rendered page and its flight data, with `<script src="/shim.js">` added first in `<head>`.
- `dist/_next/static/immutable/chunks/`: the Turbopack runtime, every client chunk the page loads, and the two stylesheets.
- `dist/_next/static/immutable/media/rail-rack.*.png`: the bundled rack render.
- `dist/media/`: the 25 Sanity images, named by their Sanity asset id:
  - the hero photo
  - the rack, liquid-cooled interior, inference card and chip renders that swap in the sticky column
  - the investor logos
  - the PCB line drawing in the footer
  - the early-access dialog's rack
- `dist/fonts/sohne/`, `dist/fonts/sohne-mono/`: Söhne Buch, Kräftig, Halbfett and Söhne Mono Buch (woff2), as the site serves them.
- `dist/favicon*.png`, `dist/favicon.ico`, `dist/apple-icon-276.png`: the icons.
- `dist/shim.js`: copied from `tools/shim.js`.
- `assets-manifest.json`: maps every saved file to its source URL.
- `tools/capture.py`: the capture script.
- `screenshots/`: full-page desktop (1280) and mobile (390) captures of the local page.

### shim.js

- **`/api/contact-submit`:** the early-access dialog posts here, and a static capture has no such endpoint. Nothing is sent: the call answers 503, and the dialog shows its own "Please try again." state.
- **`/api/client-error`:** answers 200, and the report goes nowhere.
- **Vercel script paths:** script tags for `/<16 hex>/script.js` are blocked.
- **Other hosts:** any call answers `{}`, beacons are dropped, and scripts never load.

## Sections

In order:

1. **Header:** the logo mark on the left, then Join Us and Progress. It sits over a dark gradient on the hero. Below 1024px it shows a menu button instead.
2. **Hero:** a full-bleed photo of the rack's cold plates and cabling, seen from below, then "Frontier Inference Clusters".
3. **Two-column article** between the page's vertical grid lines:
   - **Left column (sticky):** a render that changes as you scroll: the rack, then the inside of the rack, the inference card and the chip.
   - **Right column:** "We're building a new category of AI hardware: frontier inference clusters.", then "Designing a New Pareto Frontier" with the LVI and CSM subsections, then "Getting to Gigawatt Scale" and the black Get Access button.
4. **CTA:** "Build the future of inference →", a full-width link to /join.
5. **Investors:** "We're grateful for the support of our investors and angels, including:", with 16 logos on a light panel.
6. **Angels:** 30 names with their companies, five columns on desktop and two on mobile.
7. **Footer:**
   - the PCB line drawing, rotated 180° at 56% opacity
   - Legal, Privacy Notice, Media Kit and Join Us in Söhne Mono
   - "Etched is faster", the Etched HQ address and a Get Access button

## Interactions

All of these run from the original chunks:

- **Sticky render swap (desktop):** the left column's render changes as each part of the article scrolls past: rack, interior, card, chip.
- **Rack carousel (mobile):** the renders become a swipeable carousel with four bar indicators.
- **Header:** hides when you scroll down and comes back when you scroll up. Links fade to 64% opacity on hover.
- **Get Access** (in the article and the footer): opens the early-access dialog. It has the rack render, "Get early access.", an email field, Submit and a close button, and Escape closes it. In this capture a submit always shows the error state, and nothing is sent.
- **Mobile menu:** a full-screen overlay with Join Us and Progress, "Etched is faster", Get Access and the address, plus a close button.
- **Buttons:** the black fill insets by 1px and the arrow moves 4px right on hover.
- **CTA band:** on hover, the arrow after "Build the future of inference" slides right.

## Responsive breakpoints

From the site's CSS:

- **1024px (`lg`, 64rem):** two columns, sticky renders, grid lines and the nav links. Below 1024px the page is one column, with the carousel and the menu button.
- **768px (`md`, 48rem):** gutter and header padding.
- **`prefers-reduced-motion`:** the site's own rules apply.

## Tokens and reusable parts

The tokens live in `:root` of `_next/static/immutable/chunks/2onb9hfk4vhkt.css`:

- **Colors:**
  - page `--page-shell-bg` #ededed
  - `--paragraph` #000000b3
  - `--line` #0003 (0.5px rules)
  - `--light-fill` #0000000a
  - a `--black-12` … `--black-80` alpha scale
  - `--muted-gray` #979797
- **Layout:** `--gutter-padding` 24px, `--navbar-height` 64px, `--inner-content-width` 700px, `--space-element-gap` 24/32px.
- **Fonts:** `--font-sohne`, `--font-sohne-mono`.

Type classes:

- **Headings:** `type-big-headline`, `type-h1` to `type-h6`.
- **Body:** `type-paragraph-regular`, `-bold` and `-small`.
- **Mono:** `type-subheader`, `type-button`, `type-tiny-text`, `type-footer-mono` (uppercase, tracked).
- **Footer and nav:** `type-footer-display`, `type-nav-link`.

The black button is the `Button` component: an inset fill span plus an arrow span.

## Checks (2026-12-19)

Run on the local page at desktop 1280×900 and mobile 390×844, and also on a copy rewritten for the gallery's `/sites/etched/` prefix:

- **Visual match:** a pixel diff against fresh live screenshots differs on 0.002% of desktop pixels and 0.016% of mobile pixels. All of it is inside photos, from the WebP re-encode. Page heights match the live page: 6100px desktop and 7160px mobile.
- **Browser health:** zero console errors, no horizontal overflow, and no request leaves the local host.
- **Images:** the not-yet-loaded images are the same set the live page reports. They are lazy renders waiting in the sticky column or carousel, and the mobile-only footer drawing on desktop.
- **Interactions:** tested the sticky swap, carousel swipe, the dialog's open, submit-error and Escape states, the mobile menu, the hiding header and the logo jump to top.

## Known differences

- The early-access form can't submit. It shows the site's own error message.
- Join Us, Progress, Terms, Privacy Notice and Media Kit open on etched.com.
- Images are WebP re-encodes at up to 2560px. The live site serves AVIF/WebP at up to 4096px for the hero.

## Licensing

Etched's copy, photography, renders, logo, the investor logos and names, and the Söhne fonts (Klim Type Foundry, commercial license) belong to their owners. This capture is for private design study. Before any public or commercial reuse, replace the copy, imagery, logos and fonts with material you are allowed to publish. Keep the structure and tokens above as the reusable part.
