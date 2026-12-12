# Inspect

A local copy of Ramp's launch page for Inspect, `https://inspect.com/` ("Inspect by Ramp: The Collaborative Cloud Coding Agent"), captured on December 11, 2026. It includes the game the page opens after sign-up, `https://inspect.com/game`.

The page is a Next.js App Router build (Turbopack), served from Ramp's own site. The server HTML holds only the shell. The React app draws the rest, so the capture keeps the original runtime and every chunk the page can load. Nothing is reimplemented.

## Run locally

From this folder:

```bash
python3 -m http.server 4263 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:4263/`. The game is at `http://127.0.0.1:4263/game/`. In the gallery it is the `inspect` card, served at `/sites/inspect/`. The gallery build prefixes the root-absolute paths (`/_next`, `/media`, `/fonts`, `/game`, `/shim.js`), including the Turbopack chunk base and the scene's image paths.

To capture the live page again:

```bash
python3 Inspect/tools/capture.py
```

It rewrites `dist/` and `assets-manifest.json`. Set `CAPTURE_CACHE=<dir>` to reuse downloads between runs.

## Files

- `dist/index.html`: the server-rendered page and its flight data, with `<script src="/shim.js">` added first in `<head>`.
- `dist/_next/static/immutable/chunks/`: the Turbopack runtime, the client chunks and the CSS. The chunks that matter for this page:
  - `2kknrxt_8gh0p.js`: the landing page. It holds the headline and its artwork windows, the workspace scene, the intro timing, the waitlist form and the details step.
  - `23-r68s990usi.js`: the scene's asset table (`painting01`–`painting11`, the illustrations, the cursor nametag, the game art) and the WebGL that paints the letters.
  - `3e67aizejpyoo.js` and `3w1brgk6rkkc7.js`: the 3D completion cartridge and its Play button.
- `dist/media/`: the scene's images, renamed from their cdn.air.inc ids to their roles in the asset table (`painting05.webp`, `cursor-nametag.svg`, `cartridge-still.webp` and so on).
- `dist/fonts/`: Ramp's fonts from assets.ramp.com (Lausanne, IBM Plex Mono, Burgess, Material Icons) and its `fonts.css`, which the game uses.
- `dist/game/`: the game, a Vite build that draws on a canvas. It has two JS and CSS pairs, the console background and its icon.
- `dist/shim.js`: answers the page's tracking calls locally (see below).
- `assets-manifest.json`: maps each saved file to its source URL.
- `tools/capture.py`: makes the capture and applies every change below. `tools/shim.js` is copied into `dist/`.
- `screenshots/`: the local page at 1280 and 390 (full page, reduced motion), plus the details step, the cartridge and the game at 1280.

## The page

One screen, `min-height: max(800px, 100svh)`, over a dark footer with inverted rounded corners.

1. **Eyebrow**: "Introducing Inspect" in IBM Plex Mono, 18/24, uppercase, 0.035em tracking.
2. **Headline**: "A smarter / way to build" in Lausanne 400. It is 168.96px at 1280 (51.48px at 390), with -0.04em tracking and a 0.878 line height. Four letters (m, e, w and u) show paintings through artwork windows with square corner handles.
3. **Description**: "The collaborative, cloud-based coding agent by Ramp."
4. **Form**: "What's your work email?" with "Apply for early access" on solar yellow (`#e4f222`). It is one 500px pill from 992px up. Below that it stacks into two fields.
5. **Workspace scene** (behind and around the copy): teammates' cursors with name tags (Cristina, Mark, Aodan, Nicholas, Emily) fly in. Each one types an `@Inspect` request, sometimes over a painting, a code snippet, a line pattern or a dark starfield. The Inspect avatar types a reply ("I'll trace and summarize the flow."), then the group fades. Requests keep coming from random positions.
6. **Footer**: "© 2026 Ramp · Privacy Policy".

## Interactions

All of these run from the original code:

- **Intro**: the eyebrow, headline, paintings, description and form arrive in sequence. Then the scene starts.
- **Artwork windows**: four buttons ("Artwork window 1–4"). Drag inside a window to move it. It shows the painting through whatever letters it passes over, then springs back. Drag an edge or corner to resize it. Arrow keys move a focused window. The cursor follows the handle: `grab`, `ew-resize`, `ns-resize`, `nwse-resize`, `nesw-resize`.
- **Waitlist form**: client-side validation rejects personal and placeholder domains ("Please enter a valid business email"). A business address opens "Thanks for signing up! To help us prioritize you, tell us about your team." It asks for job title, team size (a Radix select, 1–10 to 1,000+), Slack and GitHub. "Save details" shows "Saving…", then "Thanks for sharing." "Skip for now" leads to "You're on the list." Both end on the 3D cartridge.
- **Play Inspect** (desktop only, as live): the cartridge slides into its console and the page fades to `#1a1919`. Then it opens the game: "Inspect: The Game". It has a sound prompt and arrow-key and Space controls, and a menu on Escape.
- **Reduced motion**: the scene shows one composed still frame instead of animating.

## Breakpoints

From the page's CSS: `max-width: 600px` (phone layout: smaller headline, stacked form, the scene arranged above and below the copy), 992px (Ramp's `lg`, where the form becomes one pill), a short-landscape rule for `max-height: 500px and min-width: 601px`, and `hover: hover and pointer: fine` for the window handles.

## Reusable parts

- **Tokens**: `.early-access-landing` in `chunks/0-m4n_s76g32s.css` sets `--text-primary: #0c0a08`, `--ink` and `--mono` (IBM Plex Mono). Ramp's base sheet, `chunks/1kxqdtva4m5p9.css`, has `--black: #1a1919`, `--solar: #e4f222`, `--text-hushed: #0c0a0899` and `--white`, the `body-*` type scale, and the Lausanne and Plex `@font-face` rules.
- **Components**: `.hero-copy`, `.eyebrow`, `.headline-row`, `.headline-artwork-frame` (`.is-hovered`, `.is-keyboard`), `.lockup-fill`, `.signup`, `.inspect-intake` and the `.workspace` layers (z-1 to z-4), all in `0-m4n_s76g32s.css`.

## What the capture changes

- **Redirect**: an inline script sends any hostname other than inspect.com to `https://inspect.com/`. Its `redirectToInspect` flag is set to false in the HTML and in the flight data.
- **Trackers**: `shim.js` blocks scripts from other hosts and Vercel Speed Insights. It answers `/api/track` and the game's `/site-api/game/events` with `{}` and drops beacons. That stops Google Tag Manager and every tag it loads (Google Ads, LinkedIn, Bing, HubSpot and others), Segment, Datadog RUM and the Fides consent manager. The AdSense script element and its preload are removed. So is the Chili Piper chat widget, along with Cloudflare's challenge script on both pages and Sentry's trace meta tags.
- **Sign-up**: nothing is sent. Off inspect.com, the page already uses its own preview backend for the waitlist and the details step. That backend accepts any business address. The page also called Ramp's `submitEmailForm` server action to create a marketing contact. A static host has no server actions, so that call is a no-op.
- **Images**: the asset table and the HTML preload hints point to `dist/media/` instead of `cdn.air.inc`.
- **Fonts**: the `assets.ramp.com` font URLs point to `dist/fonts/`.
- **Game link**: Play Inspect opens `/game/` instead of `https://inspect.com/game`.
- **Icon**: the `.ico` link is removed. It returns 404 on the live site too, and browsers fall back to the webp icon after it.

## Verification

Checked against the live page in Chrome, at `/` and under `/sites/inspect/` with the gallery's path rewrite:

- **Pixel diffs** (pixelmatch, threshold 0.1, full page, reduced motion): 0 pixels at 1280×900, 390×844, 1440×900, 1024×768, 768×1024, 600×900, 360×740 and 1280×480. The game's title screen also differs by 0 pixels at 1280 and 390.
- **Animated page**: frame sequences of live and local show the same intro, scene layout, request copy and timing. The scene is random, so frames are compared by eye, not by pixel.
- **Artwork windows**: hover, drag, release and corner resize were driven on live and local, with matching screenshots.
- **Sign-up**: the whole flow ran locally at 1280 and 390: validation, details, select, save, skip, cartridge and the game. It made no request off localhost and no POST.
- **Health**: no broken images, no horizontal overflow, no console errors, no failed requests and no requests to any other host, at both widths and in the gallery path.

## Known differences

- The scene picks requests and positions at random, live and here alike, so two loads never match frame for frame.
- Sign-ups are not recorded. Live, the address joins the waitlist and becomes a Ramp marketing contact.
- Privacy Policy, the game's "Ramp builds with Inspect" banner and its share links open the live sites.
- The flight data still names images for Ramp's site navigation that this page never renders. They are never requested.

## Licensing

The Inspect and Ramp names, the copy, the paintings and illustrations, the cartridge and game art, and the game itself belong to Ramp. Lausanne and Burgess are commercial typefaces licensed to Ramp. This capture is for private design study. Before any public or commercial reuse, replace the brand, copy, art, game and fonts with material you are allowed to publish. IBM Plex Mono is under the SIL Open Font License. The layout, tokens and component structure above are the reusable parts.
