# Dia Lately 1.56 · Make yourself at home

A local capture of one Dia release-notes issue, made for the GoodDesigns gallery.

- **Reference:** https://www.diabrowser.com/release-notes/1-56-make-yourself-at-home (this page only)
- **Page title:** `Dia Browser | Make yourself at home`
- **Captured:** 2026-11-06 (Next.js pages router, Tailwind, Sanity images, Mux video)
- **Viewports checked:** desktop 1280×900, mobile 390×844
- **Run:** `python3 -m http.server 4173 --directory DiaMakeYourselfAtHome/dist` from the repository root, then open http://localhost:4173/

This is a rendered-page capture. `tools/capture.mjs` loads the live page in Chromium, scrolls it and pages through the Past Issues carousel so every lazy image is loaded, then saves the DOM without Next.js scripts. `tools/localize.mjs` downloads the stylesheet, fonts, images, Mux posters and videos, and rewrites every reference to `dist/assets/`. A small `script.js` then puts back the behaviour the React runtime used to provide. The page makes no runtime requests to diabrowser.com, cdn.sanity.io, Mux or Google.

## Structure

```
DiaMakeYourselfAtHome/
  README.md
  tools/capture.mjs        live page -> rendered HTML (+ mobile-menu states for reference)
  tools/localize.mjs       rendered HTML -> dist/ with local assets and assets/manifest.json
  screenshots/             local full-page renders at 1280 and 390
  dist/
    index.html             captured markup and copy
    local.css              transitions for the menu, plus scroll-reveal states
    script.js              mobile menu, trailer button, Past Issues arrows, reveals, video autoplay
    assets/css/site.css    the site's Tailwind build, with font and image URLs made local
    assets/fonts/          ABC Oracle, ABC Favorit Mono, 205TF Exposure, Quadrant, Ammer, SF Pro Text
    assets/images/         header painting, Sanity images (author avatars, signatures, past-issue covers)
    assets/posters/        Mux poster frames
    assets/video/          the two feature videos as MP4 (Mux "highest" rendition, scaled to 1200 px tall)
    assets/manifest.json   every saved file -> its source URL
```

To rebuild:

```bash
node DiaMakeYourselfAtHome/tools/capture.mjs https://www.diabrowser.com/release-notes/1-56-make-yourself-at-home /tmp/cap-a
node DiaMakeYourselfAtHome/tools/localize.mjs /tmp/cap-a.html DiaMakeYourselfAtHome/dist \
  --map /release-notes/1-49-0-microsoft-tools=/sites/dia-microsoft-tools/
```

`localize.mjs` overwrites `index.html` and `assets/`. It leaves `local.css` and `script.js` alone.

## Sections (top to bottom)

1. **Header:** a tilted painted "postcard" with the floating nav pill (Dia mark, What's New, Apps, Security). On mobile it becomes a white pill with a + button that opens a full-height sheet: three large links, Join the Waitlist, and Watch the trailer video.
2. **Masthead:** THE DIA LATELY • NOVEMBER 5TH • 2026, the "Make yourself at home" headline in ABC Oracle, and the intro paragraph.
3. **Every link goes where it belongs:** autoplaying Link Rules video, copy, and a "Shipped by Marco" signature.
4. **Dial up the decor:** autoplaying profile-colour video, copy, and a "Shipped by Christine" signature.
5. **What else is new:** three rows (Settings pane, Toasts, Gray theme on Mac), each with avatar and handwritten signature, then the changelog link.
6. **Past Issues:** a snap-scrolling carousel of nine earlier issues with previous/next arrows.
7. **Footer:** Product, Resources, Company and Connect columns, The Browser Company seal, and the copyright row.
8. **Fixed bottom switch:** The Dia Lately / Changelog pill.

## Interactions

- **Mobile menu:** the pill grows to `100svh - 20px`, the + turns into ×, and the items un-blur in sequence. The × button or Escape closes it.
- **Watch the trailer video:** opens the Dia trailer on YouTube in a new tab.
- **Past Issues arrows:** each click scrolls one card. "Earlier issues" is disabled at the start and "More issues" at the end, as on the live page.
- **Scroll reveals:** the ten blocks that fade in on the live page start hidden only when they're below the fold. They fade in once they enter the viewport. With reduced motion they're shown at once.
- Hover states (nav opacity, card fade, footer links) come from the original CSS.

## Responsive behaviour

The breakpoints are the site's own Tailwind breakpoints (`600`, `800`, `1000`, `1400`). Below 800 px the painted header narrows to a strip and the desktop nav pill is replaced by the mobile pill. Feature text then stacks under its video, and the Past Issues arrows are hidden in favour of swipe.

## Verification

At 1280×900 and 390×844 the local page and the live page both measure 5233 px and 4412 px tall. Side-by-side diffs show no layout differences: the only changed pixels are video frames, which depend on playback time. The checks found no broken images, no horizontal overflow and no console errors. Nothing is requested from outside localhost.

## Known differences

- Videos are progressive MP4s, not Mux HLS streams. The 4K source is scaled to 1200 px tall, which is still more than the ~1000 CSS px they display at.
- The trailer button opens YouTube instead of an in-page player.
- Links to other Dia pages open on diabrowser.com. The "Your tool kit, in Dia." past-issue card links to the sibling clone at `/sites/dia-microsoft-tools/`, so it only resolves inside the gallery.
- The page uses native scrolling. The live site's Lenis smooth scrolling is not included.

## Licensing

Dia, The Browser Company, their copy, artwork, product imagery, signatures and the ABC/205TF typefaces belong to their owners. This capture is for private design study inside this gallery. Replace the branding, copy, fonts and media before you publish anything based on it.
