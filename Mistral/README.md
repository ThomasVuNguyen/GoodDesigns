# Mistral · Homepage and the Mistral 5 launch post

Local captures of two mistral.ai pages, made for design study. They link to each other.

- **References:** https://mistral.ai/ and https://mistral.ai/news/mistral-5/
- **Page titles:** "Mistral | #1 in Sovereign AI: Frontier Open Models You Own" and "Mistral 5. Nano and Flash"
- **Captured:** 2026-12-21
- **Run:** from the repository root, `python3 -m http.server 4341 --bind 127.0.0.1 --directory Mistral/dist`, then open `http://127.0.0.1:4341/` or `http://127.0.0.1:4341/news/mistral-5/`. In the gallery they are the `mistral` and `mistral-5` cards, served at `/sites/mistral/` and `/sites/mistral/news/mistral-5/`.
- **Rebuild:** `python3 Mistral/tools/capture.py` fetches the live pages again and rewrites `dist/` and `assets-manifest.json`. Set `CAPTURE_CACHE=<dir>` to reuse downloads between runs.

## How it is built

mistral.ai is an Astro site styled with Tailwind v4. The server HTML holds the whole page. Small custom elements (`mistral-*`, `global-*`) load their own modules and animate with GSAP, ScrollTrigger, SplitText and matter.js. The capture runs those original modules from local files, so geometry, type and motion are the site's own.

What the capture script changes:

- **Third parties:** Google Tag Manager, the Axeptio cookie banner it loads, and Netlify RUM are removed.
- **Links:** the two pages link to each other with relative URLs. Every other route opens on mistral.ai, including search results and the French and Italian language options.
- **Paths:** `?dpl=` deploy ids are dropped and odd file names are cleaned up. Vite's preload helper and the search icons resolve from their own module, so the site also runs under `/sites/mistral/`.
- **Films:** the four YouTube embeds are local poster pages built from `tools/embed.html`. YouTube loads only after a click on play.

## Files

- `dist/index.html`, `dist/news/mistral-5/index.html`: the two pages.
- `dist/_astro/`: stylesheets, modules and responsive WebP images.
- `dist/cms-media/`: CMS icons, customer logos and the flag GIF.
- `dist/images/`: pixel cats, noise textures and the footer gradient.
- `dist/fonts/`: ALT Mistral, Inter, Space Mono and DM Mono.
- `dist/search-index/en.json`: the site search index.
- `dist/embeds/`: the film poster pages.
- `assets-manifest.json`: maps every saved file to its source URL.
- `screenshots/`: full-page desktop (1280) and mobile (390) captures of the local pages.

## Sections

**Homepage**

1. Header with dropdowns, search and the Start building menu
2. Hero: "Mistral is #1 in Sovereign AI." with pixel sprites and moving blocks
3. Scrolling customer logos
4. "No one else should hold the strings to your…", with words strung on threads
5. "Mistral lets you decide how AI works in your organization.": four illustrated features beside a sticky index
6. "See Sovereign AI at work.": industry tabs with facts and quotes
7. "Go deeper.": Research, Sovereign AI and Cloud
8. Footer with the scroll-driven M and sunset bands

**Mistral 5 post**

1. Hero with the animated pixel cats, date, Back to Blog and Share this post
2. Summary, then the article in ten parts, from "Introducing the NemoChonks" to "What's Next"
3. Seventeen charts, some grouped in tabs
4. The tabbed demo films
5. Sticky Flash and Nano model cards with prices
6. The shared footer

## Interactions

- Header dropdowns on hover, the Start building menu, and the mobile menu
- Search with filters, highlighted matches and Escape to close
- Theme switch (system, light, dark), saved in `localStorage`
- Language menu and the Vibe download menu
- Homepage: sticky index, industry tabs, logo marquee and hero motion
- Post: chart and film tabs, chart download as PNG or SVG, copy link and copy model id, reading progress
- Page transitions between the two pages, including the browser's Back button

## Responsive breakpoints

Tailwind widths: 40rem, 48rem, 64rem (desktop nav and sidebars), 80rem, 96rem and 113rem.

## Tokens and reusable parts

Tokens are CSS variables in `dist/_astro/layout.*.css`:

- **Surfaces:** `--color-surface-brand-primary` #fbfbf8, `-secondary` #f5f4ef, `-tertiary` #ebe9e0, with dark values under `.dark`
- **Lines:** `--color-border-primary` #e4e3de, `--color-border-secondary` #c9c9c4
- **Type classes:** `text-display`, `text-h1` to `text-h6`, `text-body-*`, `text-button-*`, `text-eyebrow`

The most reusable parts are `mistral-block-chart` (it draws from a JSON spec in the page), `mistral-block-tabs`, `mistral-block-card-model` and `global-search`.

## Checks (2026-12-21)

Run at 1280×900 and 390×844, on the local pages and on a copy rewritten for the `/sites/mistral/` prefix:

- **Page heights** match the live site: homepage 6273px and 7097px, post 17234px and 18733px (desktop and mobile).
- **Homepage pixel diff:** 0.07% desktop and 0.05% mobile, from moving parts such as the logo marquee and flag.
- **Post pixel diff:** 1.6% desktop and 0.9% mobile. Nearly all of it is the film: the live YouTube frame came out blank in the full-page screenshot, where the local poster shows. The rest is the animated cats.
- **Browser health:** no console errors, broken images, failed requests or horizontal overflow. Nothing loads from another host until a film is played.
- **Interactions:** dropdowns, search, industry tabs, themes, language menu, chart PNG export, share, film tabs and playback, page transitions and the opening of the mobile menu were tested. The Vibe download menu, SVG export and copy model id were not.

## Known differences

- There is no cookie banner. "Privacy choices" shows the site's own "blocked" message.
- The film posters imitate YouTube's player and differ slightly in type and icons.
- Share this post copies the mistral.ai address, as on the live site.

## Licensing

Mistral's copy, illustrations, logo and ALT Mistral typeface, the customer logos, and the films belong to their owners. This capture is for private design study. Replace them with material you are allowed to publish before any public or commercial reuse.
