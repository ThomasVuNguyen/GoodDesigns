# The Browser Company · Careers

A local recreation of The Browser Company's careers page, `https://www.thebrowser.company/careers` ("Careers - The Browser Company"), captured on November 28, 2026.

The live page is a Next.js app: it renders on the server, then hydrates with framer-motion, a Lottie player, and a client fetch of `/api/jobs`. The local page is the browser-rendered DOM saved after a full scroll. It keeps the source's generated Tailwind stylesheet and stores every asset locally. One small script (`script.js`) replaces the framework runtime.

## Run locally

From this folder:

```bash
python3 -m http.server 4237 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:4237/`. In the gallery it is the `the-browser-company-careers` card, served at `/sites/the-browser-company-careers/`. Every path is relative, so the page works under that prefix without rewriting.

## Files

- `dist/index.html`: page markup and copy. The jobs list is the two roles open at capture time, saved as static markup.
- `dist/styles.css`: the source's generated stylesheet, unchanged except for the `@font-face` rules. It keeps only the faces this page renders, pointed at `assets/fonts/`. Tokens live in `:root` and `.dark`: `--background`, `--text`, `--primary`, the `--white` / `--blue` palette, and the type classes `.heading`, `.h2`, `.paragraph`, `.paragraph-small-caps`, `.mono`, `.mono-link` and `.button-link`.
- `dist/local.css`: runtime states that framer-motion drove on the source: reveal, FAQ height, menu wipe and stagger, and the Menu/Close label. It also holds the two easing tokens from the source's motion presets.
- `dist/script.js`: every interaction (below).
- `dist/assets/lottie/`: the six Lottie marks used on this page, each in a black (light theme) and a white (dark theme) file. They were extracted from the `JSON.parse` data in the source `_app` chunk.
- `dist/assets/vendor/lottie_svg.min.js`: lottie-web 5.13.0, the version the source loads.
- `dist/assets/fonts/`, `dist/assets/icons/`: EB Garamond (latin and latin-ext, 400/600, roman and italic), ABC Diatype Mono, Ivar Text, and the favicons.
- `dist/assets/manifest.json`: maps each asset to its role and source URL.
- `screenshots/`: desktop, mobile, dark theme, and the open mobile menu.

## Sections

In order:

1. Theme toggle, fixed top left (1000px and up).
2. Animated seal and nav (Company Values, Jobs, Newsletter, @browsercompany), then the Dia Browser and Arc Browser links. Below 1000px this becomes the seal, a "Jobs" label, and a fixed Menu button.
3. "Build the future of the Internet." intro.
4. "Open Roles", the Talent Pools note, and two roles grouped by department.
5. "Frequently Asked Questions", six numbered questions between double rules.
6. The closing note, the careers email, and the Meet Dia / Get Arc buttons.
7. The animated footer strip: globe, BC/NY, coin, typed wordmark, and the typed copyright (800px and up).

## Interactions

`script.js` implements:

- **Lottie marks.** The seal loops at 0.5× speed and plays at 2× while hovered. The five footer marks autoplay on a loop. Changing the theme swaps each mark to its white or black file. The seal inside the menu is always white.
- **Theme.** The toggle switches `body.dark` and writes the `bcny-dark-mode` cookie (31 days), as the source does. Without the cookie, the page follows `prefers-color-scheme`, including live changes. A short inline script applies the theme before first paint. `theme-color` follows: `#EEEEE7` in light, `#1B1B1B` in dark.
- **Pixel trail.** With a fine pointer, the cursor fills 10px grid cells in `#0C50FF`. Each cell fades out over 500ms on a full-viewport canvas.
- **Mobile menu (below 1000px).** The blue sheet wipes down with `clip-path` over 0.4s using `cubic-bezier(.87,0,.13,1)`. The seal, links and browser buttons then fade in at 0.40s, 0.45s and 0.50s. The button label cross-fades between Menu and Close, and its width follows the label. The header text turns white. Page scroll is locked and focus moves to the home link. Escape, a link click, or widening past 800px closes the menu and returns focus to the button.
- **FAQ.** Only one answer is open at a time. The height animates over 0.4s with `cubic-bezier(.77,0,.175,1)`. The "Open" hint appears on hover with a fine pointer, or always under touch, and hides while its answer is open. "Close" inside an answer collapses it. `aria-expanded`, `aria-hidden` and `inert` follow the state.
- **Reveal.** Each element framer-motion faded in starts transparent once JS runs. It fades in over 0.4s, 50ms apart, when it first enters the viewport. Without JS, or with reduced motion, everything is visible immediately.

The hover states come from the source stylesheet: dotted boxes around mono links, solid underlines, solid button borders, and the job arrow turning −45°.

Breakpoints come from the source stylesheet: 400px (footer padding), 800px (two-column role rows, desktop footer and button labels), and 1000px (desktop header, theme toggle, no mobile menu).

## Verification

Checked at 1280×900 and 390×844 against fresh screenshots of the live page, with requests to `thebrowser.company` blocked.

- Document heights match exactly: 2106px on desktop, 3104px on mobile.
- A full-page pixel diff shows differences only in the two looping animations, the seal and the footer marks, which were caught on different frames.
- Dark theme, the open FAQ (with the hover hint), the open mobile menu and the pixel trail were compared state for state. The open FAQ diff is 0 pixels. FAQ answer heights match (479px for question 2).
- No broken images, horizontal overflow, console errors, failed requests, or requests to any non-local host.

## Known differences

- The roles are static: the two postings listed on November 28, 2026. The source fetches `/api/jobs` on load.
- Links to the rest of the site (home, Company Values) open the live site. "Jobs" points to this page. Job postings, Talent Pools, the newsletter, X, Dia and Arc keep their public URLs.
- Sanity visual-editing, the `arcnet-script.js` analytics, and the stylesheet's unused faces (Nunito, Inter, Source Serif, Archivo, Permanent Marker, non-Latin subsets) are not included.

## Licensing

The copy, the seal and footer marks, the Lottie animations, the Dia and Arc icons, and the Ivar Text and ABC Diatype Mono fonts belong to The Browser Company and their type foundries. They are kept here for private design study only. Before publishing anything derived from this page, replace the branding, copy, animations and licensed fonts with material you are allowed to use. EB Garamond is under the SIL Open Font License, and lottie-web is MIT.
