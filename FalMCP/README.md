# fal MCP

A local capture of fal's MCP landing page. The hero has a stack of looping generated videos (a peony, a colour field and an inset still) that you can drag, with procedural pixel dust around it. Below it are a nine-client picker that rewrites the setup steps and demo card for each app, three link rows, the "What your agent can do with fal" cards, an examples player with sound, the FAQ with "See more", a cyan CTA band and fal's pink footer.

- **Reference:** https://fal.ai/mcp
- **Page title:** fal MCP — fal, Creative infrastructure for Generative Media
- **Captured:** 2026-12-11 (America/New_York)
- **Run:** from the repository root, `python3 -m http.server 8893 --directory FalMCP/dist`, then open `http://localhost:8893/`.
- **Rebuild from the live site:** `python3 FalMCP/tools/capture.py`

## Structure and reuse

fal.ai/mcp is a Webflow page. Its server HTML already holds the whole visible page, so the capture keeps that markup and the original runtime rather than rebuilding it.

- `dist/index.html` — the Webflow markup with its inline page styles and scripts. The page's own CSS lives in inline `<style>` blocks prefixed `mcpwf-` (hero, client tabs, cards, examples, FAQ). The shared site styles are in `assets/wf/fal-staging.shared.*.min.css`.
- `dist/assets/wf/` — the files the page loads from Webflow's CDN: the stylesheet, the Focal, Focal Text and HAL Timezone fonts, the hero and example videos with their posters, the card images and the client poster SVGs. The animated SVGs embed further images, which are saved here too. `assets/wf/js/` is Webflow's bundle with its lazy `achunk` files. The bundle finds them next to itself, so the folder keeps its layout.
- `dist/assets/fal-js/` — fal's module runtime from `fal-ai.github.io`: `early.js`, `main.js` and every chunk `main.js` can import. Each chunk is selector-gated, so only the ones whose elements exist on this page run: nav sweep, logo, contrast, fade-ins, generative bars, mobile menu, footer reveal and hover, auth CTA, copyright year. `webflow/text-selection-v2.js` is fal's text-selection styling.
- `dist/assets/vendor/` — jQuery 3.5.1 (Webflow's copy) and GSAP 3.15 with ScrollTrigger.
- `assets-manifest.json` — maps every saved file to its source URL.
- `tools/capture.py` — rebuilds `dist/`. Webflow republishes often and changes file hashes, so re-run the script rather than patching files.

The capture script changes the original in these places:

- The DataGrail consent manager and the `marketing-analytics.js` loader it gates are removed, so PostHog never starts.
- `integrity`/`crossorigin` attributes and preconnect hints are dropped. The scripts are the same bytes, served locally.
- The footer's "Your Privacy Choices" would wait forever for the consent banner. It links to fal's privacy policy instead.
- Every CDN URL in the HTML, CSS, JS and SVG files is rewritten to a relative local path. Links to `/mcp` stay on this page. Other fal routes open on fal.ai.

## Interactions

All of these run on the original code and were checked against the live page:

- The Products and Resources dropdowns (hover), the sticky nav's contrast change and the mobile menu.
- The hero video stack: autoplay, pixel reveal, procedural dust and drag (desktop only, as on the live page).
- The nine client tabs (ChatGPT, Claude, Grok Bot, Cursor, Replit, Muse, Instinct, Coding agents, Any MCP client). Each one swaps the steps, server URL or command box with its copy button, and the animated demo card.
- The examples list. It switches the player and its model labels, and has the "Sound off/on" toggle.
- The FAQ: each `<details>` opens with a plus/minus, and "See more/See less" reveals the other eight questions.
- The footer's link reveal and hover colours.

Breakpoints are Webflow's: 991px (tablet), 767px (mobile landscape) and 479px (mobile).

## Verification (2026-12-11)

Desktop is 1280 × 900 and mobile is 390 × 844 @2x, in Chrome.

- Full-page heights match the reference exactly: 4,952px on desktop and 7,359px on mobile. Side-by-side screenshots line up section by section. The only differences are the consent panel (removed), the randomized dust and the frame each looping video happens to be on.
- The Products dropdown, the Claude and Coding agents tabs, the Voiceover example, the FAQ after "See more", and the mobile menu open and closed all match the live page.
- With every non-localhost request blocked, there are 0 console errors, 0 failed requests, 0 broken images and no horizontal overflow at both sizes. Video load states match the reference: the examples marked `preload="none"` wait for their turn there as well.

## Known differences

- No consent panel, and analytics and session recording are off.
- Signed-in state: the auth CTA script reads fal's `__fal_signed_in` cookie, which never exists on another host, so the buttons always show their signed-out labels.

fal's name, marks, copy, videos and artwork belong to fal. The example media also show third-party model names. Focal, Focal Text and HAL Timezone are commercial typefaces. Replace them with licensed material before publishing a derivative or using it commercially.
