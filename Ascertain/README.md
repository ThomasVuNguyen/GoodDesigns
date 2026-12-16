# Ascertain — Solution

A local copy of Ascertain's solution page, `https://www.ascertain.com/solution` ("Solution", "Built for healthcare ROI"), captured on December 16, 2026. The page was last published from Webflow on December 11, 2026.

The live page is a Webflow export. Its HTML already contains the whole visible page, so the local page is that markup as served, with its own runtime kept: Webflow's bundle (IX2 interactions), jQuery, GSAP with its plugins, Lenis, Swiper, Flickity and the page's inline scripts. Every file is saved locally and referenced by a relative path. Nothing was rebuilt, so the geometry is the source's own.

## Run locally

From this folder:

```bash
python3 -m http.server 4250 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:4250/`. In the gallery it is the `ascertain` card, served at `/sites/ascertain/`. Every path is relative, so the page works under that prefix unchanged.

To capture it again from the live site (this replaces `dist/` and `assets-manifest.json`):

```bash
python3 Ascertain/tools/capture.py
```

## Files

- `dist/index.html`: the page markup, copy, the inline page CSS (bouncy tabs, Bunny player, flick cards, depth tiles, step timeline) and the inline page scripts.
- `dist/assets/wf/ascertain-3.webflow.shared.*.css`: the Webflow site stylesheet. Tokens live in `:root`: neutrals (`--neutral-white--whitesmoke` #fbfbfb, `--neutral-black--black-dark` #121211, `--neutral-beige--beige-extra-light` #f6f4f1), `--accent-violet--accent-violet` #9a6eff, teal accents, a type scale (`--font-size--l` 64px down to `--font-size--copytext-small` 16px), `--spacing--025` to `--spacing--10`, and `--width--15` to `--width--80`.
- `dist/assets/wf/js/`: Webflow's bundle and its chunks, laid out as Webflow expects.
- `dist/assets/wf/`: Rhetorik Serif (Light, Regular, Medium), the logos, icons, hero photos, partner logos and portraits, the Lottie file for the menu button, and the favicons.
- `dist/assets/fonts/`: Inter 300–600 from Google Fonts, as woff2, with `inter.css`. This replaces the page's WebFont loader.
- `dist/assets/vendor/`: jQuery, GSAP (Webflow's copy and jsDelivr's), Lenis, Swiper and Flickity.
- `dist/assets/media/`: the product demo video in the "Administrative work, handled end to end" section.
- `assets-manifest.json`: maps every saved file to its source URL.
- `tools/capture.py`: the capture script.
- `screenshots/`: full-page desktop (1280) and mobile (390) captures of the local page.

Reusable classes from the Webflow style system: `default-section` (with the `is-light-violet` and `is-leight-beige` backgrounds), `global-wrapper`, `global-subline-div`, `align-vertically` / `align-horizontally`, `copytext` / `copytext-small`, `box`, `tag`, `button`, and the `faq-*` accordion parts.

## Sections

In order:

1. Violet announcement bar ("Ascertain raises $24M…"), then the header: logo, Who we serve, Solution (underlined), Company, Resources, and Request a Demo.
2. Hero: the "Solution" tag, "Built for healthcare ROI", the subline, and a stack of four photos that cycle in depth (`data-depth-tiles-init`).
3. Process (light violet): "How Ascertain delivers". Four steps (Discovery, Configure, Deploy, Scale) on a vertical line that fills and lights each step as you scroll (`data-step-timeline-init`).
4. Impact: "AI agents that extend your team…", with six cards, each with an icon.
5. FAQs (beige): ten questions in a CMS list, as an accordion.
6. See it live: the looping product video beside "Administrative work, handled end to end." and its button.
7. Partners (beige): "Confidence backed by", a fanned deck of testimonial cards (`data-flick-cards-init`).
8. Dark footer: logo, Pages, Socials and Legal columns, and the "Automate the work that slows healthcare down" card.

## Interactions

- **Hero photo stack**: four photos move through depth positions on a timer.
- **Step timeline**: a scroll-linked fill on the line, and each step brightens as the fill reaches its marker.
- **FAQ accordion** (Webflow IX2): a click opens the answer (88px to 200px for the first item) and the plus turns into a minus. Another click closes it.
- **Testimonial cards**: drag or click to flick through them. The deck wraps around, and the cards are cloned until there are at least 7.
- **Header**: the nav underline draws in on hover. Below 992px a burger opens the full-height Webflow nav overlay, with the Lottie close icon.
- **Footer links**: the underline draws in from the left on hover and leaves to the right.
- **Smooth scroll**: Lenis (`autoRaf`).
- **Text reveals**: headings and sublines reveal through SplitText masks as they scroll into view.

## Breakpoints

Webflow's defaults, from the site stylesheet: 991px (tablet, burger menu), 767px, 479px, plus wider layouts at 1440px and 1920px.

## Links

The page links to itself (`./`). Every other route (Who we serve, Company, Contact, Blog, Careers, Privacy Policy) keeps its public `https://www.ascertain.com/...` destination. The page-transition script ignores absolute links, so they navigate normally.

## Removed from the source

Google Analytics (gtag), Umami, the HubSpot tracking loader, preconnect hints, SRI/crossorigin attributes, and Finsweet Attributes. Finsweet only tags the FAQ list with `fs-list`, and at runtime it would import its modules from jsDelivr. The FAQ is driven by IX2 and works without it.

## Verification

Checked against the live page at 1280×900 and 390×844:

- Full-page heights match: 6443px on desktop and 7163px on mobile.
- A full-page pixel diff differs only in the hero photo stack (it cycles on a timer) and the demo video's current frame.
- The FAQ open and closed heights, the step-timeline fill, the flick-card states after a drag, and the mobile menu's open and closed states read the same on the live page and the local page.
- No console errors, no failed requests, no horizontal overflow, and no request to any non-local host, including under the `/sites/ascertain/` prefix.
- One `<img>` reports as not loaded: a white `arrow-right.svg` with `loading="lazy"` inside an element that is never shown. The live page reports the same image.

## Licensing

The copy, the Ascertain logo, the Rhetorik Serif font files, stock photography (Adobe Stock), partner logos, partner portraits and testimonials, and the product video belong to Ascertain, its partners or their licensors. This copy is for studying design. To reuse the layout publicly, replace those with your own content and a licensed serif, and keep the structure, tokens and scripts.
