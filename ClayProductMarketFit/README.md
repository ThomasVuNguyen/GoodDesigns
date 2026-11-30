# Clay · How to find product-market fit

A local copy of Clay's "How to find product-market fit" lead magnet from the Not My Business episode on Town. It includes the landing page, `https://makes.clay.com/product-market-fit`, and the playbook its email gate unlocks, `https://makes.clay.com/product-market-fit/playbook`. Both pages were captured on November 30, 2026. The page title is "How to find product-market fit | Clay".

The live site is an Astro server render. Each page has one React island (`client:load`) that renders the gate dialog, the playbook, the ICP tool and the framer-motion animations. The capture keeps the rendered HTML, the generated Tailwind stylesheet and the original island bundles. It changes only what can't run without Clay's servers.

## Run locally

From this folder:

```bash
python3 -m http.server 4251 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:4251/product-market-fit/`. The site root redirects there.

To see the unlocked playbook without the gate, open the landing page, click "Read the full playbook" and enter any well-formed email. To lock it again, run `localStorage.removeItem('clay_playbook_unlock_town_v1')` in the browser console.

In the gallery this is the `clay-product-market-fit` card, with `"entry": "/product-market-fit"`. Every internal path stays root-absolute, as on the live site (`/_ploy_static/…`, `/assets/…`, `/product-market-fit/playbook`). The gallery build prefixes them with `/sites/clay-product-market-fit` because those folders exist in `dist/`. Nothing is rewritten by hand.

## Recapture

```bash
python3 -I ClayProductMarketFit/tools/capture.py [cache-dir]
```

`tools/capture.py` fetches both pages and follows every island module through its relative imports. It saves each remote asset under `dist/assets/` and writes `dist/assets/manifest.json`. It then strips the trackers and applies the three backend patches below. Every removal and patch must match exactly once, or the script stops. If Clay ships a new build, the script fails instead of quietly producing a half-working copy.

## Files

- `dist/product-market-fit/index.html`: the landing page as served, minus the tracking scripts.
- `dist/product-market-fit/playbook/index.html`: the playbook page as served, minus the tracking scripts.
- `dist/index.html`: a redirect to the landing page. The live site has nothing at `/`.
- `dist/_ploy_static/_astro/`: the island bundles (React 19, framer-motion, lucide icons) and `Layout.Cpme4xaB.css`, the generated Tailwind stylesheet. Only the three patched modules differ from the source.
- `dist/assets/fonts/`, `dist/assets/ploy/`: Roobert VF (roman and italic), Roobert Mono VF, the noise and clay-overlay textures, the hand-drawn NMB art (mug, bubble, asterisk, arrow, flower, scribble, tape), the blue letter band, the series logo and banner, and the OG image.
- `dist/assets/img/clay-primary-logo.avif`: the footer logo.
- `dist/assets/manifest.json`: maps each asset to its role and source URL. Hashed upload prefixes are dropped from the file names.
- `tools/capture.py`: the capture script.
- `screenshots/`: the local renders. The landing and playbook pages are at 1280×900 and 390×844. The locked playbook, the gate dialog and the ICP tool's offline state are at 1280×900.

## Reusable parts

The design tokens live in `Layout.Cpme4xaB.css`:

- The `--ploy-*` and `--color-ploy-*` custom properties: the oat neutrals, text colors, the tangarine accent and borders.
- The type utilities `.type-h3`, `.type-h4`, `.type-p` and `.type-p-tight`, with their `text-h*` and `text-body*` sizes.
- The component classes `.clay-btn`, `.clay-btn-oat`, `.clay-btn-full`, `.clay-btn-sm`, `.clay-input` and `.clay-label`.

Per-episode colors are set inline as `--pb-cream`, `--pb-light-blue`, `--pb-dark-blue`, `--pb-pink` and `--pb-orange`, from the `episode.palette` prop. All copy is data: the `props` JSON on each page's `<astro-island>`. The component code lives in `page.CTC1ZPb_.js` (landing), `full-page.BzGvw4Rp.js` (playbook) and `episode-theme.wp6fFbry.js` (shared hero, frame rules, gate dialog and footer).

## Sections

Landing page, in order:

1. The NMB logo, with the hand-drawn mug, speech bubble, asterisk, tape, arrow and flower around it.
2. Split hero. The blue panel has the shrug, the title, the subhead and the "Read the full playbook" button. The white preview card has the series line, a "3 steps" pill, three steps (the third blurred) and the lock overlay with "Read the free full playbook".
3. Three "What's inside" cards: Find your first users, How long it took nine companies, Ask the coach.
4. "What product-market fit looks like": two paragraphs, a black CTA, and the blue "Before and after product-market fit" table.
5. Footer: Clay logo, © 2026 Clay, Privacy policy, Terms of service.

Playbook page, in order:

1. The same NMB header art and a full-width blue hero with "Find your first users".
2. A sticky contents rail (desktop) and the jump chips: Pick who you build for, Test your ideas, Know when it's working, Ask the coach.
3. Step 1 and the ICP tool, with the "Exploring an idea" / "I have a company" tabs. After the tool come "What makes a good first user" and "Talk to 20 to 40 people before you build".
4. Step 2: the nine-company time-to-fit bar chart, the Town card, and "When you might want to change course".
5. Step 3: the 40% test with its score chart, "Ask people to pay", and "See who comes back on their own".
6. "Stuck? Ask the coach" and the embedded chatbot.
7. The footer.

While the playbook is locked, the Step 2 chart and the Step 3 tests are blurred behind "See how long it took them" and "See the three tests" cards. The locked jump chips and contents entries show a lock icon.

## Interactions

All of these run on the original bundles:

- **Email gate.** It opens from every CTA on the landing page, and from locked chips, contents entries and lock cards on the playbook. It fades in over 0.18s and slides up 16px over 0.22s. Focus moves to the email field. Escape, the close button or a backdrop click dismisses it. An empty field shows "Enter your email." A malformed one shows "Enter a valid email address."
- **Unlock.** A valid email is stored in `localStorage` as `clay_playbook_unlock_town_v1`. The landing page then navigates to `/product-market-fit/playbook`, keeping the query string. When the gate opens from the playbook, the page unlocks in place and scrolls to the section that asked for it. Once unlocked, the landing CTAs become plain links to the playbook.
- **ICP tool.** The tabs switch between a textarea and a website field. The field is validated ("Describe what you're building and who it's for." / "Enter your company's website, like acme.com."). Submitting while locked opens the gate first.
- **Contents and chips** scroll smoothly to each step, or jump instantly when reduced motion is on.
- **Hover states** and the rotating selection colors (ube, dragonfruit, pomegranate, blueberry, lemon, lime, slushie) come from the source CSS and the inline head script.

Breakpoints come from the source stylesheet: `sm` 40rem, `md` 48rem, `lg` 64rem and `xl` 80rem. The split hero and the three-column cards start at `lg`. The playbook's contents rail starts at `lg`, and the header doodles at `xl`.

## Verification

Checked at 1280×900 and 390×844 against fresh captures of the live pages, with the consent manager and analytics blocked on both:

- Full-page pixel diff: 0 pixels differ on the landing page (desktop and mobile) and on the playbook (locked desktop, unlocked desktop, unlocked mobile). Heights match: 1792 and 2781 for the landing page, 4654 for the locked playbook, 7470 and 9808 for the unlocked playbook.
- The open gate and its empty-email error state: 0 pixels differ.
- The gate opens, focuses, closes on Escape and on backdrop click, and opens from the preview card and the locked jump chips, all as on the live page.
- Locally only: unlock, the redirect to the playbook, unlocked landing links, and the ICP tool's error state.
- Tested again under the gallery's `/sites/clay-product-market-fit/` prefix: no failed requests, and unlock navigates within the prefix.
- No broken images and no horizontal overflow. No console errors, except a CSP notice that the chatbase iframe logs on the live page too. No request leaves localhost except the chatbase coach iframe.

## Known differences

- **Lead capture.** The gate posts nothing. On the live site it sends the email to `/_ploy/form-submit` and `/api/playbooks/submit`. Here both functions return success at once, so any well-formed email unlocks the playbook.
- **ICP research.** It needs Clay's backend (`/api/playbooks/first-users`). Locally the run fails at once, and the tool shows its own "We couldn't finish the research this time." state. The live progress steps, the company list and the B2B note are not reproduced.
- **Coach.** "Ask the coach" is Clay's live chatbase embed (`www.chatbase.co/chatbot-iframe/…`), loaded from chatbase as on the live site. It is the only external request.
- **Removed scripts.** The Transcend consent manager and its cookie banner are gone. So are Segment, Rewardful, Claydar, Clay CDP, Ploy experiments and analytics, and the attribution script that writes UTM cookies.
- **Unchanged links.** Citation links (CB Insights, Startup Genome, First Round) and Clay's signup, privacy and terms links keep their public URLs. The canonical and `og:url` tags still name makes.clay.com.

## Licensing

The copy, the Not My Business art and branding, the Clay logo, the Roobert typefaces and the page code belong to Clay, Not My Business and their foundries. They are kept here for private design study only. Before publishing anything derived from this page, replace the branding, copy, illustrations and the licensed Roobert fonts with material you are allowed to use. React and lucide are MIT-licensed, and so is framer-motion.
