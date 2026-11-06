# Dia Weekly 1.49 · Your tool kit, in Dia

A local capture of one Dia release-notes issue, made for the GoodDesigns gallery. This is the older "Dia Weekly · Unfiltered" newspaper design, which looks nothing like the 1.56 "Dia Lately" issue (see `../DiaMakeYourselfAtHome`).

- **Reference:** https://www.diabrowser.com/release-notes/1-49-0-microsoft-tools (this page only)
- **Page title:** `Dia Browser | Your tool kit, in Dia.`
- **Captured:** 2026-11-06 (Next.js pages router, Tailwind, Sanity images, Mux video, Lottie)
- **Viewports checked:** desktop 1280×900, mobile 390×844
- **Run:** `python3 -m http.server 4174 --directory DiaMicrosoftTools/dist` from the repository root, then open http://localhost:4174/

This is a rendered-page capture. `tools/capture.mjs` loads the live page in Chromium, tags the elements that fade in on scroll, scrolls the whole page and saves the DOM without Next.js scripts. It then clicks "View All Release Notes" and records the expanded list. `tools/localize.mjs` downloads the stylesheet, fonts, images, posters, videos, the Lottie runtime and the globe animation, and rewrites every reference to `dist/assets/`. `script.js` re-creates the motion that React and Framer Motion used to drive. The page makes no runtime requests to diabrowser.com, cdn.sanity.io, Mux or Google.

## Structure

```
DiaMicrosoftTools/
  README.md
  tools/capture.mjs        live page -> rendered HTML + "View All" before/after markup
  tools/localize.mjs       rendered HTML -> dist/ with local assets and assets/manifest.json
  screenshots/             local full-page renders at 1280 and 390
  dist/
    index.html             captured markup; the expanded issue list sits in <template id="all-issues">
    local.css              clock, marquee, digit-roller and reveal styles
    script.js              masthead collapse, clock, marquee, digits, globe, reveals, View All
    assets/css/site.css    the site's Tailwind build, with font and image URLs made local
    assets/fonts/          ABC Oracle (+ Triple), ABC Favorit Mono, 205TF Exposure, Quadrant, Ammer, SF Pro Text
    assets/images/         Sanity screenshots at each <picture> breakpoint, avatars, and covers for all 43 past issues
    assets/posters/        Mux poster frames
    assets/video/          the two feature videos as MP4 (Mux "highest" rendition)
    assets/vendor/         lottie_light 5.12.2 (from cdnjs)
    assets/lottie/         Dia_ReleaseNotes-Globe.json
    assets/manifest.json   every saved file -> its source URL
```

To rebuild:

```bash
node DiaMicrosoftTools/tools/capture.mjs https://www.diabrowser.com/release-notes/1-49-0-microsoft-tools /tmp/cap-b
node DiaMicrosoftTools/tools/localize.mjs /tmp/cap-b.html DiaMicrosoftTools/dist --viewall /tmp/cap-b.viewall.json \
  --map /release-notes/1-56-make-yourself-at-home=/sites/dia-make-yourself-at-home/ \
  --fetch https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.12.2/lottie_light.min.js=assets/vendor/lottie_light.min.js \
  --fetch https://www.diabrowser.com/lottie/Dia_ReleaseNotes-Globe.json=assets/lottie/globe.json \
  --script assets/vendor/lottie_light.min.js
```

## Sections (top to bottom)

1. **Masthead:** the "Dia Weekly" wordmark (205TF Exposure variable) with the UNFILTERED tag and "NEW FEATURES · EVERY WEEK". On desktop it's flanked by the date (with clock icon), Brooklyn, USA (with Lottie globe), Issue No. 0|4|2 and App Version 1|49|0. On mobile those details become a scrolling marquee strip. The "Reading our release notes in another browser? · Try Dia" card sits underneath.
2. **Your tool kit, in Dia.:** headline, intro, the Thursday Brief video, and the Outlook / Teams / SharePoint paragraph.
3. **Four alternating feature rows:** Teams chatter, clarified · A brighter Outlook · Straight to the SharePoint · September projections workbook card.
4. **Picking up the Slack:** copy and the voice-note recap video.
5. **From the desk of Jane, Tools Lead:** a letter card.
6. **Four numbered beta tools:** Zoom, Salesforce, Figma and Canva, each with app chips and a "built by" signature.
7. **Don't see your tool? Have a note? Let us know.** with the request instructions and email.
8. **Past Issues:** three cards and a "View All Release Notes +" button.
9. **Footer:** link columns, The Browser Company seal, and the copyright row.

## Interactions

- **Masthead collapse:** tied to scroll position, using the values sampled from the live page. On mobile it completes within 75 px: the wordmark scales to 0.57, the tagline fades and lifts, the grey band shrinks to 63 px and its rule fades in, and the Try Dia card moves up to 64 px. On desktop it completes within 300 px: the wordmark scales to 0.57, the metadata row lifts 37 px, and the tagline fades out by 135 px.
- **Clock and marquee:** on mobile the clock icon turns once per second, and the metadata strip loops every 20 s. On desktop the clock stays still, as on the live page.
- **Digit rollers:** each Issue No. and App Version digit rolls up from 0 on load.
- **Globe:** the Lottie animation loops wherever the globe icon appears.
- **Scroll reveals:** the 65 blocks that fade in on the live page start hidden only when they're below the fold. With reduced motion they're shown at once.
- **View All Release Notes +:** replaces the three cards with all 43 captured past issues (No. 044 down to No. 001), fading the new cards in, and removes the button, as on the live page. The page grows from about 6583 to 9816 px at 1280 wide; the live page grows to 9821 px.

## Verification

At 1280×900 and 390×844 the local page and the live page both measure 6638 px and 8510 px tall. Side-by-side diffs show no layout differences: the only changed pixels are video frames. The masthead at 180 px of scroll on mobile matched the live page pixel for pixel. The checks found no broken images, no horizontal overflow and no console errors. Nothing is requested from outside localhost.

## Known differences

- Videos are progressive MP4s, not Mux HLS streams.
- The expanded issue list is a snapshot from 2026-11-06. The live page fetches it from `/api/release-notes`.
- Links to other Dia pages open on diabrowser.com. The "Make yourself at home" card links to the sibling clone at `/sites/dia-make-yourself-at-home/`, so it only resolves inside the gallery.
- Native scrolling replaces Lenis smooth scrolling. The masthead follows the native scroll position directly, without Lenis easing.

## Licensing

Dia, The Browser Company, their copy, artwork, product imagery, signatures, the Lottie globe and the ABC/205TF typefaces belong to their owners. This capture is for private design study inside this gallery. Replace the branding, copy, fonts and media before you publish anything based on it.
