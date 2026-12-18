# CLAUDE.md — richagoyalsikri.com upgrade

Read this whole file before doing anything in this repo.

## Who you're working with
- **Ankita Khanna** (Black Prism Designs). She's a designer, not a developer. Keep explanations short and plain, don't use jargon, and show her the result, not the code.
- **Client:** Richa Goyal Sikri, a luxury jewellery journalist, gemologist and author of *No Stone Unturned*.
- **Repo:** https://github.com/sahas-arora/Richa. It's owned by Sahas Arora, the original developer. Ankita is a collaborator through the **blackprisms** GitHub account. The site is deployed on **Vercel**.
- **Stack (as briefed; check it in package.json):** React + TypeScript + Vite, with Lenis smooth scroll.

## The brief, in one line
**Upgrade, don't redesign.** Keep the fonts, colours, content and overall look. Make it feel modern through scroll and motion (Framer Motion, plus WebGL only where it earns its place). Rebuild the inner pages to match the approved wireframes.

### Hard rules
1. **Homepage and its animation stay exactly as they are.** Don't touch them unless Ankita explicitly asks.
2. **Keep all existing content and images.** Don't delete copy or articles. If the live site and a wireframe disagree on content, ask first.
3. **Git: never commit to `main`, never push to `main`, never merge into `main` locally.** All work happens on a feature branch. `main` only changes through a Pull Request merged on GitHub.com. A hook in `.claude/hooks/protect-main.sh` enforces this. Don't disable it.
4. **Work one page at a time:** build it → show the preview at desktop, iPad and phone widths → get Ankita's OK → commit → next page.
5. **Before editing anything in a new session, run `git status` and `git branch`** and tell Ankita which branch you're on.

## Git workflow (do this for her; she shouldn't need to type git commands)
- Start: `git checkout main && git pull`, then `git checkout -b upgrade/<page-name>` (e.g. `upgrade/global-shell`, `upgrade/profile`). Use one branch per page, or one `upgrade/site-v2` branch if she prefers. Ask her once and stick to it.
- Commit small, with clear messages ("Profile: new hero + timeline section").
- Push: `git push -u origin <branch>`.
- Open the PR with `gh pr create --base main` (gh is installed and logged in as blackprisms). If gh isn't available, give her the GitHub "Compare & pull request" link.
- Tell her the PR link. If Vercel posts a preview URL on the PR, give her that too, so she can review on her phone.
- After a PR is merged on GitHub: `git checkout main && git pull`, then branch again for the next page.
- If a push fails on authentication, don't try workarounds. Ask her to run `gh auth login` then `gh auth setup-git` in Terminal (she's logged in as **blackprisms**), and check with `gh auth status`.
- Before the first commit, check that `git config user.name` / `user.email` match the blackprisms GitHub account. If they don't, ask her before setting them (repo-local only, never `--global`).

## Running the site locally
- `npm install` once, then `npm run dev` (check package.json scripts). Use the Code tab's preview pane, and set `.claude/launch.json` if needed.
- Check every page at **1440px (desktop), 820px (iPad) and 390px (phone)**. Those are the three artboard widths.
- Before any commit, run `npm run build`, and run lint if it exists. Don't commit a broken build.

## The wireframes (source of truth for layout)
Folder: `_handoff/wireframes/` (copied from the handoff zip; it isn't shipped, and `_handoff/` is in .gitignore).
Each page has three files: `X.dc.html` (desktop 1440), `XTablet.dc.html` (iPad 820) and `XPhone.dc.html` (phone 390). They were built in a Claude Design canvas, so they don't open standalone in a browser. **Read them as specs**: the inline styles, sizes, spacing, copy and `renderVals()` data arrays are exactly what was approved. Ankita can view them live on the design canvas: https://claude.ai/artifact/DHwnWA8b25Dog2WeZRZP9d

Images in the wireframes appear as `/_blob/<id>`. **`_handoff/ASSET-MAP.md` maps every id to a real file** in `_handoff/assets/`. If the repo already has the same image, reuse the repo's copy. Otherwise copy the file into the repo's public assets folder with a clean name.

| Page | Wireframe files | Notes |
|---|---|---|
| Global shell | `Main.dc.html` | New nav (desktop dropdowns, burger + full-screen menu on iPad/phone) and footer. Build this first. |
| Profile | `Profile*` | Hero "PROFILE", "Where the journey began" timeline, portrait cut-out. |
| Articles | `Articles*` | Filter chips that **scroll to their section** when clicked. Article cards. Data array in the file. New articles use direct images; older ones come from sprites (use the repo's own thumbnails). |
| Services | `Services*` (5 tabs × 3 sizes) | Tabs: Digital Campaigns, Articles, Creative Writing, Masterclasses, Panels. The active tab is solid gold with black text. Digital Campaigns uses a straight photo grid (no tilted images). The Creative Writing stone strip is a transparent image on a transparent background. |
| Appearances | `Appearances*` | Filter tabs, Upcoming line, **Recent (Sept 2026)** with 3 events (photo row with Richa in the centre, link row directly under the photos), then Earlier as hairline rows. |
| The Book | `Book*` | Hero, Media Coverage, Shop the Book. |
| Testimonials | `Testimonials*` | Sean Gilbertson, Alex Popov, Dr. Daniel Nyfeler, Ronny Totah, Feriel Zerouki, and others. |
| Contact | `Contact*` | Form with hairline fields, NDA checkbox, ruby/sapphire images (cropped, no dark frames), emerald hero. |

`canvas.json` lists every board and its title. Ignore it for code.

## Design system (match exactly)
**Colours**
- Background `#121211`, image wells `#1B1A18`
- Gold `#CDAE7D` (the one accent, used everywhere), gold hover `#E9D1AB`
- Text `#E8E2D6` (primary), `#D9D2C4` / `#C9C1B2` (secondary), muted `#A69C88`, placeholder `#6F675A`
- Hairlines `#2A2722` (footer), `#2E2B26` (cards/rows), `#3A352D` (buttons/inputs)

**Type**
- Headings: **AcademyEngraved** (`_handoff/assets/fonts/AcademyEngraved.ttf`; reuse the repo's copy if it has one), weight 400, letter-spacing ~0.05em, uppercase.
- Body: **Outfit** (Google Fonts, 300/400/500).
- Hero `h1`: centred, gold. 72px desktop / 52px iPad / 34px phone.
- Labels: 11–13px, letter-spacing 0.16–0.24em, uppercase, muted.

**Layout**
- Side padding: 64px desktop, 40px iPad, 22px phone.
- Header padding: 30px 64px desktop. iPad and phone use a burger header (44×44 button, gold 3-line icon, `#3A352D` border).
- Hero: full-bleed image pulled up under the header (`margin-top:-90px`), image `brightness(.6–.7)`, gradient `linear-gradient(180deg, rgba(18,18,17,.45) 0%, rgba(18,18,17,0) 35%, #121211 100%)`, title at the bottom centre.
- **Footer on every page.** Desktop: 3 columns (wordmark · email · socials). iPad/phone: stacked and centred, with 44px icon buttons for Instagram/LinkedIn/YouTube.

**Interaction rules (Ankita has corrected these before, so don't drift)**
- Photo hover keeps colour: scale 1.05 + `saturate(1.2) brightness(1.06)`, 1.2s `cubic-bezier(.22,1,.36,1)`. Never greyscale-to-colour.
- Cards (`.card` / `.fcard`): hairline top border, with a **gold line that draws left→right on hover**.
- Link rows (`.lnk`): slide right 18px + faint gold wash + arrow nudges 8px.
- **Solid gold fill + black text on hover only for real CTAs and the active tab/chip.** Everything else gets subtle hovers. Hover must never hide text (watch inline styles overriding hover).
- Images never show baked-in dark frames or notched corners. Crop inside an overflow-hidden wrapper (oversize the image ~114% and centre it).
- All tap targets are at least 44px on touch.

**Motion (the "modern" part)**
- Lenis smooth scroll is already in the repo. Keep it and tune it, don't replace it.
- Framer Motion for: hero Ken Burns (scale 1.12→1 over 9s), title rise (y 40→0, 1.4s), section reveals on scroll (fade + 24–40px rise, staggered children), and hero parallax (image moves at ~0.2× scroll).
- WebGL: only where it clearly adds something, such as a subtle shimmer/distortion on a hero gem image. It must be lazy-loaded and must not block first paint. Propose it to Ankita before building.
- Respect `prefers-reduced-motion`: turn off parallax, Ken Burns and WebGL, and keep simple fades.
- Easing everywhere: `cubic-bezier(.22,1,.36,1)`.

## Build order
1. **Audit (read-only).** Map the repo: routes/pages, components, where styles live, fonts, image folders, how Lenis is wired. Give Ankita a one-screen summary plus a gap list (what each page needs vs today). No edits.
2. **Global shell:** design tokens (CSS variables), fonts, header/nav (desktop + burger), footer, motion utilities (Reveal, Parallax, KenBurns components).
3. Then page by page: Profile → Articles → Services → Appearances → Book → Testimonials → Contact.
4. Final pass: responsive QA at all 3 widths, Lighthouse/performance check, image compression (WebP), alt text.

## Open items (ask Ankita; don't guess)
- Christie's Hong Kong with Pen Mané: exact event wording (coming from Richa via WhatsApp). The wireframe has a placeholder.
- Appearances: event types/dates are assumed (Tiffany 24 Sep 2026; Bordier and Christie's "Sep 2026"). Dates for Doha, GemGenève, Jaipur and Fabergé are TBC.
- Christie's right-hand photo is a Higgsfield (AI) export (`hf_…`). Confirm Richa is OK with publishing it.
- Bordier centre photo shows a William Grant & Sons screen. Confirm that's OK.
- Contact email: `info@richa.com` (in the wireframes) vs `contact.richags@gmail.com`. Confirm which one.
- Tariffs article cover photo: Ankita to supply (rapaport.com blocks downloads; don't try to scrape it).
- Rapaport article dates (3 articles); Shop the Book vendor links; Profile quote/numbers; typos carried over from the live site.

## Event links (Appearances)
- Tiffany & Co × Harper's BAZAAR "Breakfast at Tiffany" (Singapore): https://www.harpersbazaar.com.sg/events/bazaar-bite-club-tiffany-co. The link goes **directly under the photos**.
- Bordier & Cie "Precious Assets" (Singapore): no link.
- Christie's Hong Kong with Pen Mané: https://www.instagram.com/p/DdqdQEeCXas/. The link goes under the photos.
- Event photos: cropped versions are in `_handoff/assets/events-cropped/` (the HK set is already brightened). Originals are in `_handoff/assets/events-original/`.
