# Playbit

A local copy of Playbit's homepage, `https://playbit.app/` ("Playbit — Make software for your people"), captured on December 1, 2026.

The live page is hand-written static HTML with two stylesheets and one small script. No framework renders it. The local page is that same markup, saved as served. The only changes are the asset paths, now relative and local, and the links. Nothing was rebuilt, so the geometry is the source's own.

## Run locally

From this folder:

```bash
python3 -m http.server 4241 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:4241/`. In the gallery it is the `playbit` card, served at `/sites/playbit/`. Every path is relative, so the page works under that prefix unchanged.

## Files

- `dist/index.html`: the page markup and copy.
- `dist/assets/site.css`: the shared site stylesheet, unchanged apart from its `url(...)` paths. Tokens live in `:root`: `--green`, `--blue` (both Display P3) and `--gutter` (80px, 40px at 1000px and below, 24px at 600px and below). Shared components: `.wrap`, `.measure`, `.button`, `.site-header`, `.site-footer`, `.wave`, `.answers` and `.subscribe-form`.
- `dist/assets/home.css`: the homepage stylesheet, also unchanged apart from paths. It sets `--window-shadow` on `.home` and the 1200px container. Its components are `.section-intro` (the label column plus body column that every band uses), `.app-window`, `.phone-screen`, `.device-pair`, `.sharing-steps`, `.card-table`, `.command-examples` and `.code-samples`.
- `dist/assets/home/ideas.js`: the source script, unchanged.
- `dist/assets/`: fonts (Inter variable, JetBrains Mono NL 400/500), the Playbit marks, the wave mask, and the product screenshots and illustrations.
- `dist/assets/manifest.json`: maps each asset to its role and source URL.
- `screenshots/`: full-page desktop (1280) and mobile (390) captures of the local page.

## Sections

In order:

1. Green opening: header (mark, Docs), "Make software for your people." with the Download for Mac button.
2. "Build your own ___", where the faded word cycles through 20 app ideas.
3. "Personal software needs a better foundation": seven features in a definition list.
4. Sharing steps: a `pb` terminal, then the copy-link and join-session screenshots.
5. Volumes (yellow): the three-device row, the Playbit for Mac browser, Finder and iOS Files.
6. Sessions (brown): the Friday and Sunday card tables with player names placed over the seats, "Joining a session", and Family Notes on Mac and iPhone.
7. Development (light blue): the Rust and OCaml command panel, "Live development", the by-hand and AI-agent Scorekeeper examples, and the app window.
8. Questions & answers: ten answers.
9. Newsletter sign-up (orange), the coral band, then the blue footer.

Each coloured band has a wavy top edge. It comes from `.wave::before`, masked with `wave.svg`.

## Interactions

- **App idea rotation** (`ideas.js`): the word changes every 3.5s. It pauses while the tab is hidden and stays still with `prefers-reduced-motion`.
- **Links**: hover underlines with a 4px offset. A focused link gets a 2px `currentColor` outline. The skip link drops in from above on focus and jumps to `#main`.
- **Newsletter form**: native validation (email is required). It still posts to Playbit's Mailchimp list, as the source form does.

## Breakpoints

From the source stylesheets: 1000px (40px gutter, footer stacks), 900px, 800px, 700px (single column), 600px (24px gutter, stacked features and answers) and 480px (code samples stack).

## Verification

Checked against the live page at 1280×900 and 390×844, with reduced motion on so the rotating word holds still:

- Full-page heights match: 7790px on desktop, 10815px on mobile.
- Pixel diffs (pixelmatch, threshold 0.1) are 0 pixels at 1280 and 390, and at 1440, 1000, 900, 800, 700, 600, 480 and 360.
- No broken images, no horizontal overflow, no console errors, no failed requests. The local page makes no request to any non-local host, including under the `/sites/playbit/` prefix.
- The rotation advanced through city builder game → recipe box → word puzzle. Hover, skip link focus and the `#main` jump work.

## Known differences

- Docs, About, Help and both Download for Mac buttons open the live site (`https://playbit.app/...`). The header and footer marks link to this page.
- `og:image` points to the local `assets/home/social.png`.

## Licensing

The copy, the Playbit marks, the product screenshots and the card table illustrations belong to Playbit. They are kept here for private design study only. Before publishing anything derived from this page, replace them with material you are allowed to use. Inter and JetBrains Mono are under the SIL Open Font License.
