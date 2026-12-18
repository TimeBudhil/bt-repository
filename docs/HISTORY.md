# bt-portfolio: History

Append-only, newest at bottom. Not read by default; grep by ID.

## 2026-12-07: Requirements gathered, architecture decided (D1–D11)

- **D1:** Fresh repo porting `../portfolio`'s architecture and content. Its layers, section registry and loaders already deliver the modularity wanted, and a fresh repo drops the routes and cards A8 removes. Rejected: copy the repo and restyle in place; a fresh architecture.
- **D2:** React 19 + Vite + TS + Tailwind v4. Matches `../portfolio` and the A8 prototype, so the glass header and blob loop port directly. Rejected: Astro + React islands; Next.js static export.
- **D3:** One main page + `/thoughts/:slug` + 404. VISUAL-IDENTITY is a single-page design, but thought titles need somewhere to link. Rejected: one page only; keeping the old Overview/explore/archive route set.
- **D4:** In-repo TS + Markdown/txt, zod-validated. Content errors surface at dev/build time, with no service to run. Rejected: MDX; headless CMS.
- **D5:** Vitest only. Keep it lean for a solo static site; check accessibility and visuals by hand with Lighthouse. Rejected: Vitest + Playwright/axe; lint + typecheck only.
- **D6:** Design tokens for every visual value, with dark mode as Stretch. Makes a palette swap a token-only change and turns a future dusk theme into one token block. Rejected: tokens with dark mode in scope; no token layer.
- **D7:** Vercel hosting, Route 53 domain, canonical https://www.budhilthijm.com. Vercel gives free preview deploys and SPA rewrites; the domain is already in Route 53. Rejected: Cloudflare Pages; Netlify; GitHub Pages.
- **D8:** Main page shows featured projects only. A8 has no archive, and the flag keeps the other projects in the data for later. Rejected: show all projects.
- **D9:** Reduced motion freezes the blobs completely. Safest for vestibular sensitivity. Rejected: keep scroll-follow as in the M4 prototype.
- **D10:** Mobile header collapses to BT + a menu button opening a glass sheet. Five links don't fit the pill at 375px. Rejected: links scrolling sideways inside the pill.
- **D11:** GitHub Actions runs `npm run check` on PRs and blocks merges. Makes updates go live more easily: a green PR merges and Vercel deploys it. Rejected: no CI, relying on Vercel's build.

## 2026-12-07: Decisions for phase 01 (D12, D13, D14, D15)

- **D12:** Pure-function test seams only (parseX, parseContent, registry selectors, blobPosition, link helpers, contrast, colour-literal scan). Budhil will run an end-to-end pass by hand once everything is built; keeps the tests fast and simple. Rejected: pure functions + jsdom renders; jsdom renders for everything.
- **D13:** Section entries hold their component directly. The main page is now the landing page, so lazy section bodies would only add a loading step and hurt LCP; thought pages stay lazy (R7.4). Rejected: keeping `../portfolio`'s lazy `loadComponent`.
- **D14:** Native `<dialog>` for the mobile glass sheet. `showModal()` gives focus trap, Esc and inert background with no dependency. Rejected: Radix Dialog.
- **D15:** System sans stack. No font download, which helps N1.1/N1.2, and it matches A8. Rejected: self-hosted Inter.

## 2026-12-07: Amended D11 (D11)

- **D11:** now: GitHub Actions runs `npm run check` on every PR; a `main` branch ruleset requires the `check` job with no bypass, so every change, phase branches included, reaches `main` through a PR; Vercel only builds and deploys. The check only runs on pull requests, so a required check blocks direct pushes; merging through PRs keeps main protected and runs the check on every phase.
- **D11 old text:** GitHub Actions runs `npm run check` on every PR and blocks merging; Vercel only builds and deploys.

## 2026-12-07: Amended N3.1 (N3.1)

- **N3.1:** now: Works in the latest two versions of Chrome, Safari and Firefox, plus iOS Safari (Edge deferred) | criterion: Manual pass of the main page and a thought page in each; iOS Safari may be the Xcode simulator. Edge isn't installed here and isn't needed for now; it shares Chromium with Chrome, which passed. iOS Safari is covered by the Xcode simulator.
- **N3.1 old text:** Works in the latest two versions of Chrome, Safari, Firefox and Edge, plus iOS Safari | criterion: Manual pass of the main page and a thought page in each

## 2026-12-07: Amended D12 (D12)

- **D12:** now: Phase 01 tests run at pure-function seams, plus a few component render smoke tests (app, routes, rail, hero, site header); the rest of rendered behaviour is checked by a manual end-to-end pass after the build. The render tests pass and catch regressions cheaply, so they stay.
- **D12 old text:** Phase 01 tests run at pure-function seams only; rendered behaviour is checked by a manual end-to-end pass after the build.

## 2026-12-07: Phase 01 Local deployment archived (R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2)

- **R-ids closed:** R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2
- **Decisions:** D1, D2, D3, D4, D5, D6, D8, D9, D10, D11, D12, D13, D14, D15
- **Notable choices:** About section is labelled "Who I am" (user decision); docs updated to match; Header monogram derives from the profile name's initials (profileMonogram), not a hard-coded BT; Every :root token is mapped into @theme and a tokens test enforces it; Tailwind's numeric spacing scale is token-backed via --spacing: var(--space-unit); Colour and raw-length scans guard the tokens; glass-filter displacement-map values are an explained exemption (an SVG data URL can't read CSS variables); ESLint rejects any ../ or ./sub/ relative import; cross-folder imports use @/; Active-section observer re-runs after client navigation by keying SiteHeader on the pathname; Skip link is hidden with opacity until focused, because iOS Safari draws page content under the status bar once scrolled; Left open after review (judgement smells): two header-clearing tokens (--space-header-clear 7rem, --space-scroll-offset 6rem) with no stated difference; calc(100% - 2 * --space-edge) repeated in base.css and site-header; getFeaturedProjects breaks the parseX/getX pairing; ProfileSummary retypes profile fields; blob names matched to paths by index; check-content getters called by string name; lint-rules test recomputes root
- **Branch:** phase/01-local-deployment

## 2026-12-07: Refinement scope, dark theme and header hide (R10, R5.6, N2.4, S1, S7, D6, D16, D17, O1, O2, O3, O4, O5)

- **D16:** The light theme is the default; a header theme toggle switches to dark, remembered per visitor; the OS setting is ignored. No strong reason beyond keeping the current light default; it leaves room for an extensible default (different default pages) to expand on later. Rejected: follow the OS setting plus a toggle; OS setting only.
- **D17:** Fonts, the dark palette, the content-block layout and micro-animations are picked by prototype rounds in `../prototypes` before their rows are written, the way A8 and M4 were picked. Rejected: writing prototype-round and build rows into phase 02 now with O-ids until each round picks.
- **S1:** Moved to R10 (Dark theme): Budhil wants dark mode committed for the refinement phase.
- **S1 old text:** **S1: Dusk theme**: a dark palette following C3's sky (`#4e3f7a` → `#d9877f`), added as one token block per R4.2. _Why stretch:_ not designed yet; the light theme is enough to launch.
- **R10:** Added: R10.1 dark token block, R10.2 light by default, R10.3 header theme toggle, R10.4 choice remembered before first paint.
- **R5.6:** Added: the header pill hides on scrolling down past the hero and reappears on scrolling up.
- **N2.4:** Added: dark-theme text tokens pass AA on dark backgrounds.
- **S7:** Added: interaction sounds, Stretch because Budhil wants them after the visual refinement.
- **D6:** Reworded because dark mode moved into scope.
- **D6 old text:** All visual values are design tokens (CSS custom properties mapped into Tailwind `@theme`); dark mode is Stretch (S1).
- **O1:** Reworded: the font pairing is now picked from a prototype round (D17), and may revise D15.
- **O1 old text:** Headings in sans (A2) or serif (A7)? Default is sans: Budhil decides after seeing the built page; affects R4.1 type tokens only.
- **O2:** Closed: PR #3 (content/personalization) replaced the placeholder bio, projects, endorsements and thoughts with real content.
- **O2 old text:** Real bio, projects, endorsements and thoughts to replace the placeholder content from `../portfolio`: Budhil provides; blocks launch (R9.4), not the build.
- **O3, O4, O5:** Opened: dark palette, content-block layout and micro-animations, each to be picked from a prototype round (D17).

## 2026-12-07: Moved R10.1 to S8 (R10.1, S8)

- **R10.1:** moved to S8. Budhil decided to put off dark mode for the next phase (02 Refinement); no further reason given.
- **R10.1 old text:** The dark theme is one `[data-theme='dark']` token block (R4.2), with no component edits; its values come from the prototype round (O3) | criterion: Setting the attribute recolours the whole page; the token check finds no colour literal outside the tokens file
- **S8:** new, from R10.1: Dark theme tokens: One `[data-theme='dark']` token block (R4.2) recolours the whole page with no component edits; its values come from a prototype round (O3). _Why stretch:_ dark mode was put off from phase 02.

## 2026-12-07: Moved R10.2 to S9 (R10.2, S9)

- **R10.2:** moved to S9. Budhil decided to put off dark mode for the next phase (02 Refinement); no further reason given.
- **R10.2 old text:** The site loads in the light theme by default, whatever the OS colour-scheme setting | criterion: With the OS set to dark, a first visit renders light
- **S9:** new, from R10.2: Light by default: The site loads in the light theme whatever the OS colour-scheme setting. _Why stretch:_ dark mode was put off from phase 02.

## 2026-12-07: Moved R10.3 to S10 (R10.3, S10)

- **R10.3:** moved to S10. Budhil decided to put off dark mode for the next phase (02 Refinement); no further reason given.
- **R10.3 old text:** A theme toggle in the header switches light and dark; it is keyboard-operable and exposes its state | criterion: Clicking it or pressing Enter on it flips `data-theme`; `aria-pressed` matches the theme
- **S10:** new, from R10.3: Theme toggle: A keyboard-operable header toggle switches light and dark and exposes its state with `aria-pressed`. _Why stretch:_ dark mode was put off from phase 02.

## 2026-12-07: Moved R10.4 to S11 (R10.4, S11)

- **R10.4:** moved to S11. Budhil decided to put off dark mode for the next phase (02 Refinement); no further reason given.
- **R10.4 old text:** The visitor's theme choice is remembered and applied before first paint | criterion: After choosing dark, a reload renders dark with no flash of light
- **S11:** new, from R10.4: Remembered theme: The visitor's theme choice is remembered and applied before first paint, with no flash. _Why stretch:_ dark mode was put off from phase 02.

## 2026-12-07: Moved N2.4 to S12 (N2.4, S12)

- **N2.4:** moved to S12. Budhil decided to put off dark mode for the next phase (02 Refinement); no further reason given.
- **N2.4 old text:** Every dark-theme text token passes WCAG AA on every dark background tone | criterion: Vitest contrast test: each text token ≥ 4.5:1 on each dark-theme background token
- **S12:** new, from N2.4: Dark-theme contrast: Every dark-theme text token passes WCAG AA (4.5:1) on every dark background tone. _Why stretch:_ dark mode was put off from phase 02.

## 2026-12-07: Amended O3, D6, D17 (O3, D6, D17)

- **O3:** now: Dark-theme palette: deferred with dark mode (S8–S12). Prototype rounds 5–7 in `../prototypes` got as far as G2 (campfire under twilight), with fireflies (H5) as an option; no pick was made. No longer blocks phase 02. Budhil decided to put off dark mode for the next phase (02 Refinement); no further reason given.
- **O3 old text:** Dark-theme palette: Dusk (C3's sky, `#4e3f7a` → `#d9877f`) or darkened sand? Budhil picks from a prototype round (D17); blocks R10.1's values.
- **D6:** now: All visual values are design tokens (CSS custom properties mapped into Tailwind `@theme`); a dark theme would be one more token block (S8). Budhil decided to put off dark mode for the next phase (02 Refinement); no further reason given.
- **D6 old text:** All visual values are design tokens (CSS custom properties mapped into Tailwind `@theme`); the dark theme is R10.
- **D17:** now: Fonts, the content-block layout and micro-animations (and the dark palette, if S8 is promoted) are picked by prototype rounds in `../prototypes` before their requirement rows are written. Budhil decided to put off dark mode for the next phase (02 Refinement); no further reason given.
- **D17 old text:** Fonts, the dark palette, the content-block layout and micro-animations are picked by prototype rounds in `../prototypes` before their requirement rows are written.

## 2026-12-08: Prototype content-block-layout settled D18 (D18)

- **D18:** Budhil picked K4 in prototype round 18 (`../prototypes`, `?variant=K4`; README Round 18–18e) as the answer to O4, because plain text on a solid band reads cleanly while the blobs stay alive in the margins. Then they tuned it: the band was widened to hold all text, its opacity was tuned from 0.94 to 0.7 and then 0.5, and the glass went to `{"band":0.5,"tint":0.2,"body":1,"blur":4}`. The contact hover was first Cream, then white at the tint, then the glass's own colour. Its flicker was fixed by fading an always-composited layer instead of toggling `backdrop-filter` on hover. Rejected: K0 rail on bare blobs (today), K1 solid sheet per section with glass labels, K2 one paper sheet with a glass side panel, K3 glass frames around solid sheets, K5 K1 with the labels inside the sheet, and K6 K4 with liquid glass contact items. Budhil ruled that liquid glass is only for the header and the Contact me button. O4 is answered by D18; its row closes at the `grill-requirements` pass, like O1.

## 2026-12-08: Prototype micro-animations settled D19 (D19)

- **D19:** Budhil picked `{"hover":"nudge","press":"ripple","reveal":"off","indicator":"slidedot","page":"circle-tl","click":"ring","thought":"sinkscale"}` in prototype round 19 (`../prototypes`, `?variant=AN5`; README Round 19–19c) as the answer to O5. They chose it from presets AN0 off, AN1 Calm, AN2 Lively, AN3 Glassy and AN4 Playful and a live per-category panel. Along the way they asked for a sliding dot rather than a static one, a click-anywhere burst (they compared sparkle, ring, confetti, splash and stars; ring is the default), a circle from the upper left for page transitions with a terracotta spill when going back (circle-click, spill, spill-click and wipe were also tried), and a press on thought rows. They also asked that the leftover highlight on thought titles be removed. Rejected per category: hover fade/underline/lift; press scale/squish/burst; reveal fade/rise/stagger/label; indicator pill/underline/static dot; page fade/slide/vt and the other circle variants. O5 is answered by D19; its row closes at the `grill-requirements` pass, like O1 and O4.

## 2026-12-08: Added S13, S14 (S13, S14)

- **S13:** new: Click animation toggle: the visitor can switch between click-anywhere animations. Budhil asked for it during the O5 round.
- **S14:** new: Hidden achievements and easter eggs. Budhil asked for it during the O5 round.

## 2026-12-08: Second grill-requirements pass: prototype picks into rows (R6.5, R8.1, R8.4, R11, R12, R13, N1.4, N1.5, N2.5, X4, D15, D20, D21, O1, O4, O5)

- **O1:** closed: answered by D15 (Newsreader for everything, prototype T3, round 8); rows R11.1–R11.2.
- **O4:** closed: answered by D18 (K4 band); rows R12.1–R12.4.
- **O5:** closed: answered by D19 (AN5); rows R13.1–R13.7.
- **D15:** now Newsreader, self-hosted, for all text. Budhil picked T3 in prototype round 8 as the answer to O1; edited in place, like D6 and D17. Rejected: system sans (shipped), Fraunces headings, Inter, Space Grotesk + Inter, mono labels, Instrument Serif + Sans, Bricolage + Figtree, T3 × T7 mix (clashed).
- **D15 old text:** Typography uses the system sans stack; no webfont.
- **D20:** Background motion is the updraft with the round 10 tuner look. Budhil picked it in rounds 9–17 (`?variant=PU`) over the shipped M4; the gap was found at this pass, since VISUAL-IDENTITY had it but no row did. Rejected: keeping M4 float + scroll, scatter, corners, edges, diagonal, horizon, ring, grid, rising horizon, random; making it Stretch.
- **D21:** Merge mode is by hand. Budhil took the recommended mode; D11's ruleset already sends every change through a PR with CI. Rejected: push + PR, push + watch CI + merge.
- **R8.1 old text:** Four blobs float and travel with scroll (M4), driven by one `requestAnimationFrame` loop writing `transform`, with no React render per frame | Vitest covers the pure `blobPosition(t, p)`; React profiler shows 0 commits while scrolling | `✅`. Reworded in place to the updraft (D20), back to `⬜`.
- **R6.5 old text:** Contact: one sentence with email, LinkedIn and GitHub links; a blank link is omitted | Vitest: a blank GitHub value renders no GitHub link | `✅`. Reworded in place to three logo items (round 11–17 contact design), back to `⬜`.
- **X4 old text:** the visual identity is plain text only; glass is reserved for the header. Now also the Contact me button (D18).
- **R8.4, R11, R12, R13, N1.4, N1.5, N2.5:** new rows for phase 02: the tuned blob look, typography, band and glass, micro-animations, font loading, animation cost, focus after page transitions. Latin-only font subset added to R11.1.

## 2026-12-08: Decisions for phase 02 (D22, D23, D24, D25, D26, D27, D28, D29)

- **D22:** Phase 02 seams: pure functions plus render smoke tests, visuals by a manual pass. Follows D5 and D12 from phase 01. Rejected: render tests for ripple, ring and nav dot.
- **D23:** Page transitions on the Web Animations API, ported from AN5: same in Chrome, Safari and Firefox and already tuned. Rejected: View Transitions API (patchy Firefox support, needs re-tuning).
- **D24:** Font files committed under `public/` so `index.html` can preload a fixed path with no dependency (N1.4). Rejected: `@fontsource-variable/newsreader` (hashed names make preload awkward).
- **D25:** One shared liquid-glass component for pill, sheet and Contact me; Budhil wants it as modular as possible: change the glass once, all three follow. Rejected: a blur-only sheet as a second style.
- **D26:** Focus after going back lands on the Thoughts section, where the visitor came from (the back link targets `/#thoughts`). Rejected: the top of the page.
- **D27:** Transitions also on browser Back/Forward, so going back feels the same either way. Rejected: in-app links only.
- **D28:** Inline SVG paths for the three logos: no dependency for three icons. Rejected: the `simple-icons` package.
- **D29:** The band is main-page only, but built as its own shared component so it stays modular. Rejected: one band wrapping every page.

## 2026-12-08: Amended R12.1 (R12.1)

- **R12.1:** now: A solid band (`--bg-top` at 50%) sits behind all text from the hero to Contact, running 6rem past the container on md+ (0.75rem on phones) and fading over 4rem at the sides and 5rem top and bottom. User's browser pass 2026-12-08: the Band should sit 20-50px closer to the text; picked 6rem (32px closer).
- **R12.1 old text:** A solid band (`--bg-top` at 50%) sits behind all text from the hero to Contact, running 8rem past the container on md+ (0.75rem on phones) and fading over 4rem at the sides and 5rem top and bottom

## 2026-12-08: Amended R12.2 (R12.2)

- **R12.2:** now: The header pill and the Contact me button use the liquid glass of VISUAL-IDENTITY § Liquid glass: refraction only in the edge bezel in Chromium, blur only elsewhere, with the thin white rim highlight in every browser; when the window resizes, the pill eases to its new size and its glass follows (instant under reduced motion) | criterion: In Chrome the edge bends, the centre doesn't and the white rim shows; in Safari and Firefox it renders blurred and readable with the rim; resizing the window animates the pill's size with no stretched or misaligned glass. User's browser pass 2026-12-08: the rim highlight was missing in Chrome (Safari looked better), and the nav pill should animate when the window resizes.
- **R12.2 old text:** The header pill and the Contact me button use the liquid glass of VISUAL-IDENTITY § Liquid glass: refraction only in the edge bezel in Chromium, blur only elsewhere | criterion: In Chrome the edge bends and the centre doesn't; in Safari and Firefox it renders blurred and readable

## 2026-12-08: Phase 02 Refinement archived (R5.6, R8.4, R11, R12, R13 (and rebuilds R6.5, R8.1, listed under 01))

- **R-ids closed:** R5.6, R8.4, R11, R12, R13 (and rebuilds R6.5, R8.1, listed under 01)
- **Decisions:** D5, D6, D9, D10, D14, D15, D18, D19, D20, D22, D23, D24, D25, D26, D27, D28, D29
- **Notable choices:** Nav label for About is "About" while the section heading stays "Who I am" (user decision); Glass rim is 0.3px at strength 0.6 (user's pick, above the glass lab's 0.25/0.45); Active-section dot keeps the last section between sections; it clears only above the first section (Hero); Contact me button's Ripple check moved from task 08 to task 04; Click ring shortened from 620ms to 560ms to meet R13.4's 600ms; Under reduced motion the blobs freeze at one visible resting frame (blobTransform/frozenTransform); Motion values in base.css and the header hook are tokens (--z-spill, dot fade, thought-row spring and press); a test scans those two files for raw ms and cubic-bezier; Left open after review: run-transition.ts keeps its timings as TS constants (D23) and is outside the raw-literal scan; the scan is a fixed two-file list; contact links slide a ↗ (AN5) rather than R13.1's →; the header pill counts focus only on :focus-visible, so after a mouse click it can hide with focus inside, and it returns on focusin; bio placeholders now read "Budhil"
- **Branch:** phase/02-refinement

## 2026-12-08: Added "Ideas to consider / tasks for me to do" to REQUIREMENTS

- Budhil's ideas list, placed below Stretch and not yet requirements: Discord server links; "connect with me" embedded into the profile; deep-link pages (for example photos with descriptions for About or "where I'm from").

## 2026-12-08: Amended D7, R9.3, N6.1, D11, S6 (D7, R9.3, N6.1, D11, S6)

- **D7:** now: Hosted on AWS: a private S3 bucket behind CloudFront (origin access control), TLS from ACM, domain and DNS in Route 53; canonical URL https://www.budhilthijm.com. One provider: hosting, domain and DNS all live in one AWS account instead of splitting between Vercel and AWS. Rejected: Keeping per-PR preview URLs (would need a per-PR S3 prefix and URL built by GitHub Actions).
- **D7 old text:** Hosted on Vercel; domain registered in AWS Route 53; canonical URL https://www.budhilthijm.com.
- **R9.3:** now: GitHub Actions builds `main` on merge, syncs it to the S3 bucket and invalidates CloudFront; no per-PR preview URLs | criterion: A merged PR is live on production without manual steps. One provider: hosting, domain and DNS all live in one AWS account instead of splitting between Vercel and AWS. Rejected: Keeping per-PR preview URLs (would need a per-PR S3 prefix and URL built by GitHub Actions).
- **R9.3 old text:** Vercel deploys `main` to production on merge and gives every PR a preview URL | criterion: A merged PR is live without manual steps; an open PR shows a preview link
- **N6.1:** now: Running costs stay under $2/month apart from the domain fee, with an AWS Budget alert | criterion: CloudFront in its always-free tier; only the Route 53 domain, its hosted zone and S3 storage are billed; an AWS Budget alerts above $2/month. One provider: hosting, domain and DNS all live in one AWS account instead of splitting between Vercel and AWS. Rejected: Keeping per-PR preview URLs (would need a per-PR S3 prefix and URL built by GitHub Actions).
- **N6.1 old text:** No running costs apart from the domain | criterion: Vercel on the free Hobby plan; only the Route 53 domain is billed
- **D11:** now: GitHub Actions runs `npm run check` on every PR; a `main` branch ruleset requires the `check` job with no bypass, so every change, phase branches included, reaches `main` through a PR; a deploy job on `main` builds and publishes to S3 + CloudFront. One provider: hosting, domain and DNS all live in one AWS account instead of splitting between Vercel and AWS. Rejected: Keeping per-PR preview URLs (would need a per-PR S3 prefix and URL built by GitHub Actions).
- **D11 old text:** GitHub Actions runs `npm run check` on every PR; a `main` branch ruleset requires the `check` job with no bypass, so every change, phase branches included, reaches `main` through a PR; Vercel only builds and deploys.
- **S6:** now: cookieless visit counts on AWS (for example CloudFront's built-in reports or standard logs). _Why stretch:_ nice to know, not needed to launch. One provider: hosting, domain and DNS all live in one AWS account instead of splitting between Vercel and AWS. Rejected: Keeping per-PR preview URLs (would need a per-PR S3 prefix and URL built by GitHub Actions).
- **S6 old text:** free, cookieless visit counts. _Why stretch:_ nice to know, not needed to launch.

- Follow-up to the entry above (same reason, by hand, not IDs): S6 renamed "Vercel Web Analytics" → "Visit analytics"; Summary constraints "Hosted on Vercel, with the domain registered in AWS Route 53 (D7). $0/month apart from the domain fee." → "Hosted on AWS (S3 + CloudFront), with the domain in Route 53 (D7). Under $2/month apart from the domain fee (N6.1)."; N skipped-areas "Vercel's CDN" → "CloudFront"; PLAN phase 03 renamed "Domain and Vercel launch" → "Domain and AWS launch".

## 2026-12-08: Light grill pass for phase 03 deployment (D30, D31, D32, D33)

- **D30:** the domain isn't bought yet, so phase 03 registers it in Route 53. Rejected: buying at another registrar and moving DNS (one provider, per the AWS-only amend).
- **D31:** OIDC role for the deploy job: no long-lived keys to store or rotate. Rejected: IAM user access keys as GitHub secrets.
- **D32:** console by hand: fastest for one small site, as PLAN already planned. Rejected: AWS CDK (TypeScript), a CloudFormation YAML template.
- **D33:** CloudFront Function: keeps real 404s for missing assets and handles the apex-to-www redirect in the same place. Rejected: CloudFront custom error responses mapping 403/404 to /index.html with 200.
- Considered and not added: R9.6 cache headers (hashed assets immutable, index.html no-cache); Budhil left them to the phase doc.

## 2026-12-08: Phase 03 grill: release deploys, deploy guide, crawlers and security (R9.3, R9.6–R9.8, R14, N4, N6.1, N7, X7–X15, D11, D31, D32, D34–D43)

- **R9.3:** deploys now run on a published GitHub Release, not on merges to `main`. Budhil wants to choose when production changes. Rejected: deploy on every push to `main`.
- **R9.3 old text:** GitHub Actions builds `main` on merge, syncs it to the S3 bucket and invalidates CloudFront; no per-PR preview URLs | A merged PR is live on production without manual steps
- **R9.6, R9.7, R9.8, R14, N4.2, N4.3, N4.4, N7:** added in the grill: main-only release check, cache headers, real 404s, the deploy guide, favicon, robots.txt, noindex on thoughts, security rows.
- **N4 old heading:** SEO
- **N4.1 old text:** Every page has a title, meta description and Open Graph tags | Lighthouse SEO ≥ 95; tags present on the main page and a thought page
- **N4.1:** narrowed to site-wide tags plus a JS-set thought title; link-preview crawlers don't run JS, and thought pages are noindex so Lighthouse SEO is measured on the main page only.
- **N6.1 old text:** Running costs stay under $2/month apart from the domain fee, with an AWS Budget alert | CloudFront in its always-free tier; only the Route 53 domain, its hosted zone and S3 storage are billed; an AWS Budget alerts above $2/month
- **D11 old text:** GitHub Actions runs `npm run check` on every PR; a `main` branch ruleset requires the `check` job with no bypass, so every change, phase branches included, reaches `main` through a PR; a deploy job on `main` builds and publishes to S3 + CloudFront.
- **D11:** the deploy job now runs on a published Release (D34). Why: same as R9.3.
- **D31 old text:** The deploy job signs in to AWS with a GitHub OIDC role scoped to this repo's `main` branch, the site bucket and the distribution; no long-lived access keys.
- **D31:** the role now trusts `refs/tags/v*`, since a release workflow's OIDC subject is the tag, not `main`. Rejected: a GitHub environment subject.
- **D32 old text:** AWS resources (bucket, distribution, certificate, DNS records, OIDC role, budget) are created by hand in the AWS console from the phase doc's action steps; no infrastructure-as-code.
- **D32:** steps move to a gitignored `docs/DEPLOY.md`. Phase docs are deleted on archive, and the guide is Budhil's own console walkthrough. Rejected: phase doc only, README section.
- **D34:** release-triggered deploys, semver tags, fail unless the tag is on `main`. Budhil decides when production changes; the main check stops unchecked phase-branch code shipping. Rejected: pushing a `v*` tag, date-based versions, no main check.
- **D35:** sync deletes stale files. Budhil wants the bucket to match the build; a stale tab failing on an old chunk is rare and accepted. Rejected: keep old files, reload-on-chunk-error.
- **D36:** Cache-Control split by type. Hashed assets never change; index.html must update on release; fonts aren't hashed (D24). Rejected: defaults plus invalidation only.
- **D37:** ListBucket for the origin access control. A private bucket returns 403 for missing objects; this keeps D33's real 404. Rejected: CloudFront 403→404 error response (hides permission errors), leaving 403.
- **D38:** CloudFront flat-rate Free plan. No overage charges, so bot traffic can't run up a bill, and it includes basic WAF and DDoS protection. Rejected: pay-as-you-go always-free tier (WAF alone ~$6+/month). The guide checks the account isn't an AWS Free Tier account, which can't use flat-rate plans.
- **D39:** search engines allowed, AI crawlers disallowed, thoughts noindex, no sitemap. Recruiters must find the site by name; Budhil doesn't want AI scrapers or search engines on thought pages. robots.txt is honoured only by well-behaved bots. Rejected: block every bot, Disallow /thoughts/ for all, both.
- **D40:** managed SecurityHeadersPolicy. Free, protects visitors' browsers. Budhil asked for protection against malicious bots; headers don't do that, the Free plan's WAF (D38) partly does.
- **D41:** GitHub failure email only. Costs nothing; Rejected: free external uptime monitor, Route 53 health check (~$0.50–1/month).
- **D42:** `us-east-1`, repo variables, build-only deploy job. ACM for CloudFront must be in `us-east-1`; the values aren't secret; `main` already passed `check`. Proposed as defaults, not objected to.
- **D43:** one static OG card, site-wide tags, JS title on thoughts. Preview crawlers don't run JS, and per-thought previews conflict with D39. Rejected: text-only previews, prerendering thought pages.
- **X7–X15:** added: domain email (Budhil has a professional email), staging, sitemap, paid bot management, uptime monitoring, stale-tab reload, per-thought previews, release-notes automation, infrastructure as code.

## 2026-12-08: Decisions for phase 03 (D44, D45, D46, D47, D48, D49, D50, D51)

- **D44:** CloudFront Function source committed with a Vitest test. Keeps D33's logic reviewable and tested. Rejected: code only in the gitignored deploy guide.
- **D45:** upload assets, then index, then delete. A visitor never gets an `index.html` pointing at files not yet uploaded. Rejected: one `sync --delete` then a metadata fix.
- **D46:** every OG and canonical tag in `index.html`, site URL written there. Budhil wants all OG tags in one place. Rejected: a `siteUrl` field in profile content fed by the profile plugin.
- **D47:** thought tab title `<title> · <name>`. Keeps the owner's name in every tab. Rejected: thought title only.
- **D48:** SVG favicon plus apple-touch PNG. Sharp at any size, and iOS home screens get a real icon. Rejected: SVG only, `.ico`.
- **D49:** OG card from an SVG source converted once with npx. Regenerable, no dependency. Rejected: Budhil makes the PNG by hand.
- **D50:** separate inline `deploy.yml`. Everything readable in one file. Rejected: workflow plus a deploy script.
- **D51:** phase 03 tests come after the site is live. Budhil troubleshoots the deployment by hand first; the final run-through (`🔵` to `✅`) asks for confirmation before it runs. Rejected: test-first seams per task (Vitest on the function, build output and thought title as each task is built).

## 2026-12-08: Deploy defaults for phase 03 (D52)

- **D52:** one deploy at a time, and root files uploaded `no-cache`. Two overlapping deploys could mix files in the bucket. Budhil chose no-cache because the extra requests are still free on the Free plan (D38), so changes show up right away. Rejected: a 1-day cache for root files.

## 2026-12-08: Amended N7.1 (N7.1)

- **N7.1:** now: Every response carries CloudFront's managed security headers (HSTS, nosniff, frame sameorigin, referrer policy) | criterion: `curl -I` on production shows `strict-transport-security`, `x-content-type-options: nosniff`, `x-frame-options: SAMEORIGIN` and `referrer-policy`. D40 attaches CloudFront's managed SecurityHeadersPolicy, which sends X-Frame-Options: SAMEORIGIN, not DENY; Budhil chose to keep the managed policy and match N7.1 to it. Rejected: Amend D40 and use a custom response headers policy with DENY on both behaviours.
- **N7.1 old text:** Every response carries CloudFront's managed security headers (HSTS, nosniff, frame deny, referrer policy) | criterion: `curl -I` on production shows `strict-transport-security`, `x-content-type-options: nosniff`, `x-frame-options: DENY` and `referrer-policy`

## 2026-12-08: Amended N4.4, D39, D40 (N4.4, D39, D40)

- **N4.4:** now: Thought pages are kept out of search results by a robots `noindex` meta tag the thought page adds | criterion: On production, an open `/thoughts/<slug>` has `<meta name="robots" content="noindex">` in its head (devtools, or Search Console URL inspection); the main page has none. The CloudFront Free plan (D38) can't attach a custom response headers policy, so the /thoughts/* behaviour with X-Robots-Tag: noindex can't be built; Budhil chose a JavaScript robots meta tag instead. Rejected: A second CloudFront Function on viewer response adding X-Robots-Tag; dropping noindex (letting thoughts be indexed).
- **N4.4 old text:** Thought pages are kept out of search results | criterion: `curl -I https://www.budhilthijm.com/thoughts/<slug>` shows `x-robots-tag: noindex`; the main page doesn't
- **D39:** now: robots.txt allows search engines and disallows known AI crawlers; a thought page adds `<meta name="robots" content="noindex">` in JavaScript and removes it on leaving, since the CloudFront Free plan only offers managed response headers policies; no sitemap. The CloudFront Free plan (D38) can't attach a custom response headers policy, so the /thoughts/* behaviour with X-Robots-Tag: noindex can't be built; Budhil chose a JavaScript robots meta tag instead. Rejected: A second CloudFront Function on viewer response adding X-Robots-Tag; dropping noindex (letting thoughts be indexed).
- **D39 old text:** robots.txt allows search engines and disallows known AI crawlers; a `/thoughts/*` cache behaviour adds `X-Robots-Tag: noindex` through a response headers policy; no sitemap.
- **D40:** now: CloudFront's managed SecurityHeadersPolicy is attached to the default cache behaviour, the only one. The CloudFront Free plan (D38) can't attach a custom response headers policy, so the /thoughts/* behaviour with X-Robots-Tag: noindex can't be built; Budhil chose a JavaScript robots meta tag instead. Rejected: A second CloudFront Function on viewer response adding X-Robots-Tag; dropping noindex (letting thoughts be indexed).
- **D40 old text:** CloudFront's managed SecurityHeadersPolicy is attached to every cache behaviour (the `/thoughts/*` policy includes the same headers).

## 2026-12-09: Amended D42 (D42)

- **D42:** now: The bucket lives in `us-east-1` (where CloudFront's ACM certificate must be); the role ARN, bucket name and distribution ID are GitHub repo secrets, not variables; the deploy job runs `npm run build` only, since `main` already passed `check`. Secrets are more secure for sensitive information (Budhil). Rejected: GitHub repo variables (the old D42).
- **D42 old text:** The bucket lives in `us-east-1` (where CloudFront's ACM certificate must be); the role ARN, bucket name and distribution ID are GitHub repo variables, not secrets; the deploy job runs `npm run build` only, since `main` already passed `check`.

## 2026-12-09: Amended N7.3 (N7.3)

- **N7.3:** now: The deploy role trusts only this repo's `v*` release tags and may only write the site bucket and invalidate the distribution; no AWS access keys exist for deploys | criterion: The role's trust policy names `repo:TimeBudhil@71571047/bt-repository@1487207396:ref:refs/tags/v*` (the repo's immutable OIDC subject); its permissions list only those actions and resources; the GitHub repo has no AWS key secrets. The repo uses GitHub's immutable OIDC subject (owner and repo IDs in the sub claim), so the plain repo:TimeBudhil/bt-repository subject was refused by AssumeRoleWithWebIdentity on the first v1.0.0 deploy.
- **N7.3 old text:** The deploy role trusts only this repo's `v*` release tags and may only write the site bucket and invalidate the distribution; no AWS access keys exist for deploys | criterion: The role's trust policy names `repo:TimeBudhil/bt-repository:ref:refs/tags/v*`; its permissions list only those actions and resources; the GitHub repo has no AWS key secrets

## 2026-12-17: Phase 03 Domain and AWS launch archived (R9.3, R9.4, R9.5, R9.6, R9.7, R9.8, R14)

- **R-ids closed:** R9.3, R9.4, R9.5, R9.6, R9.7, R9.8, R14
- **Decisions:** D7, D11, D24, D31, D32, D33, D34, D35, D36, D37, D38, D39, D40, D41, D42, D43, D44, D45, D46, D47, D48, D49, D50, D51, D52
- **Notable choices:** Thought-page tab title and noindex test runs the real component with a deps-aware useEffect stub instead of adding a DOM library; Vite builds in tests go through one shared helper, tests/helpers/build.ts (buildTo, with --bypass-lock so parallel builds don't collide); R9.6 verified with a throwaway pre-release v0.0.1-test on a scratch branch (deploy run 50170488189 failed at the on-main check), then deleted; Lighthouse and OG-card checks are done by Budhil on pagespeed.web.dev and LinkedIn Post Inspector; the PageSpeed API without a key hit its daily quota
- **Branch:** phase/03-domain-and-aws-launch

## 2026-12-17: Scope for v1.1.0: project pages, dark mode, site links, mobile fixes (R5.5, R6.2, R6.6, R8.5, R10.5–R10.8, R11.3, R12.3, R13.6, R13.8, R15–R18, N1.6–N1.8, N2.6–N2.8, N4.1, N5.3, S8–S12, S15, X4, X16, X17, D3, D10, D43, D46, D53–D64, O3, O6, O7)

- **D53:** Below 640px the pill collapses to BT, the theme switch and a menu icon. The word "Menu" was hard to see, and tablets and narrow windows should keep the full link row. Rejected: keeping 768px.
- **D54:** Pages gain `/projects/:slug`. Each project needs room for images and a step-by-step write-up, like thoughts have. Rejected: keeping the main page plus thoughts only (D3).
- **D55:** One folder per project with a typed `project.ts`, exactly one of `page.md` or `page.tsx`, and `images/`. Budhil wants each project able to carry its own UI later, with images referable from the page, and the main page must list projects without loading their page code. Rejected: metadata in `project.md` frontmatter, keeping the central `projects.ts`.
- **D56:** `page.tsx` is built from shared page blocks and lazy-loaded. Keeps custom project pages repeatable and in the theme tokens. Rejected: raw HTML (no tokens or dark mode), MDX (new build plugin, part-code content), the override as a Stretch item (Budhil wanted it now).
- **D57:** Site links are plain Markdown links (and `SiteLink` in TSX), with a broken internal link failing the check. Budhil wanted one standard way to link inside thoughts and projects. Rejected: a `[[project:slug]]` shorthand.
- **D58:** Project pages are indexable. They're portfolio material recruiters may search for. Rejected: `noindex` like thoughts.
- **D59:** The preview shows on hover and focus for pointers, as an inline thumbnail on phones. Phones have no hover. Rejected: nothing on touch, preview on first tap.
- **D60:** One prototype round picks the dark palette, the font, the text sizes and the glass sheet fill. Follows D17; Budhil wants to try these before committing. Rejected: taking G2 campfire as is; fixing the sheet fill without a trial.
- **D61:** The Contact email is a copy button with a copy icon. Budhil didn't want it to open a new tab or mail app. Rejected: copy plus a separate mailto icon.
- **D62:** Arrows and icons are inline SVGs. iOS rendered `↗` and `→` as emoji.
- **D63:** A post-build script writes a per-project `index.html` with its own tags, served through the CloudFront Function. Budhil wants a separate link preview per project, and LinkedIn doesn't run JavaScript. Rejected: full prerendering (SSG), one site-wide card for everything (D43, D46).
- **D64:** A project's OG image is its `og.png` when present, otherwise generated with `@resvg/resvg-js`. Most flexible: no per-project work by default, a hand-made card when wanted. Rejected: generated only, hand-made only.
- **D3 old text:** Pages are one main page, `/thoughts/:slug` and a 404.
- **D10 old text:** Below 768px the header pill collapses to BT plus a menu button opening a glass sheet.
- **D43 old text:** One static 1200×630 OG card in `public/` and site-wide OG and canonical tags in `index.html`; thought pages set `document.title` in JavaScript; no prerendering.
- **D46 old text:** All Open Graph and canonical tags live in `index.html`; the site URL is written there directly, and `og:title`/`og:description` reuse the profile placeholders.
- **R5.5 old text:** Below 768px the pill shows BT plus a menu button that opens the nav links in a glass sheet | At 375px the links are reachable via the menu; tapping one closes the sheet and scrolls to its section | `✅`
- **R6.2 old text:** Projects: featured projects only, in content order; title links to demo else repo with ↗, period right-aligned, summary, tech list joined with " · " | Vitest: non-featured projects are excluded; a project without a demo links to its repo | `✅`
- **R12.3 old text:** A "Contact me →" liquid-glass button under the status line scrolls smoothly to Contact, centred in view, and lifts 2px on hover | Clicking it lands on Contact; under reduced motion the jump is instant | `✅`. Budhil wants the arrow gone; the button's emphasis stays.
- **R13.6 old text:** Opening a thought reveals it in a circle growing from the upper left; going back spills terracotta `#f07533` from the upper left, then reveals home (~640ms) | Opening and leaving a thought shows both transitions | `✅`. Opening a thought felt slow on mobile.
- **N4.1 old text:** `index.html` carries a title, meta description, canonical URL and Open Graph tags with a 1200×630 OG card; thought pages set their own title in JavaScript | Lighthouse SEO ≥ 95 on the main page; LinkedIn Post Inspector shows the OG card for the main URL; a thought page's tab shows its title | `✅`. The card still showed the old line; it now carries the tagline, the professional summary and a Contact me button.
- **S8–S12:** moved to In-Scope as R10.5, R10.6, R10.7, R10.8 and N2.6; the toggle is now the theme switch at the pill's right end. Old text: S8 Dark theme tokens, S9 Light by default, S10 Theme toggle, S11 Remembered theme, S12 Dark-theme contrast (see their lines in REQUIREMENTS before 2026-12-17).
- **X4 old text:** Project images or cards: the visual identity is plain text on the band; glass is reserved for the header pill and the Contact me button. Retired: project pages and previews (R15, R16) replace it.
- **S15, X16, X17:** added. Comments need a backend and moderation (Stretch); a lightbox and search add little for this much content (Out-of-Scope).
- **O3:** still open, now settled in the D60 round. **O6, O7:** opened for the font and sizes, and the glass sheet fill; R5.7 (a more solid sheet fill) was drafted this session and moved to O7 before it was kept.

## 2026-12-17: Prototype d60-dark-type-glass settled D65, D66, D67 (D65, D66, D67, O3, O6, O7)

- **D65:** Dark palette P1a "dusk" picked (closes O3): Budhil enjoyed P1's tokens-only approach (shipped blobs recoloured, no backdrop component, so R10.5's "no component edits" holds; the only extra is a screen blend on the blob layer, which can be a token) and its dusk take with rose, peach and violet blobs most. Rejected: P1 (G2 fire blobs), P1b midnight gold, P1c mulberry, P1d teal ember, P1e espresso, P2 G2 campfire backdrop, P3 H5 fireflies, P4 G3 starry night. Prototype: `../prototypes/d60-dark-type-glass` (`?theme=dark&palette=P1a&font=F1&size=S1&sheet=G2&label=L4&pill=H2`).
- **D66:** Font and sizes picked (closes O6): Newsreader kept over Literata, Source Serif 4 and Fraunces; sizes S1 (+1 step) over S0, S2 and S3, so "about two steps larger" became one step, with the section labels raised 4 steps instead. Rejected: labels L0, L3, L4d, B3 and B4 (body-relative, heading-sized). Same prototype.
- **D67:** Frosted fill picked (closes O7, answer yes): the frosted sheet G2 read best over the blobs, and Budhil wanted the same fill on the header pill (H2) and the Contact me button. This departs from R12.2's liquid glass (bezel refraction, white rim), so R12.2 needs an amend. Rejected: G0 shipped glass, G1 denser glass, G3 solid card, G4 glass plus scrim. Same prototype.
- **O3, O6, O7:** closed by D65, D66 and D67.

## 2026-12-17: Amended R10.5, R11.3, R12.2, R12.3, R5.5 (R10.5, R11.3, R12.2, R12.3, R5.5)

- **R10.5:** now: One `[data-theme='dark']` token block (R4.2) recolours the whole page, blobs and glass included, with no component edits; its values are D65's P1a dusk palette, the blobs' screen blend included as a token. Prototype round D60 settled D65, D66 and D67; the rows now match Budhil's picks.
- **R10.5 old text:** One `[data-theme='dark']` token block (R4.2) recolours the whole page, blobs and glass included, with no component edits; its values come from the prototype round (O3)
- **R11.3:** now: Text sizes go up one step across the type scale for readability, with the section labels four steps up; Newsreader stays (D66) | criterion: Body text and section labels compute to 1.1875rem at 375px and 1280px; N1.1 and N3.2 still pass. Prototype round D60 settled D65, D66 and D67; the rows now match Budhil's picks.
- **R11.3 old text:** Text sizes go up about two steps across the type scale for readability, and the font is re-picked; exact sizes and font come from the prototype round (O6) | criterion: Body text computes to the picked size at 375px and 1280px; N1.1 and N3.2 still pass
- **R12.2:** now: The header pill and the Contact me button use the frosted fill of D67 (`--bg-top` at 85% over a 28px backdrop blur, 1px `--rule` border, no refraction or rim); when the window resizes, the pill eases to its new size and its fill follows (instant under reduced motion) | criterion: In Chrome, Safari and Firefox the pill and button render frosted and readable over the blobs with no edge bending; resizing the window animates the pill's size with no stretched or misaligned fill. Prototype round D60 settled D65, D66 and D67; the rows now match Budhil's picks.
- **R12.2 old text:** The header pill and the Contact me button use the liquid glass of VISUAL-IDENTITY § Liquid glass: refraction only in the edge bezel in Chromium, blur only elsewhere, with the thin white rim highlight in every browser; when the window resizes, the pill eases to its new size and its glass follows (instant under reduced motion) | criterion: In Chrome the edge bends, the centre doesn't and the white rim shows; in Safari and Firefox it renders blurred and readable with the rim; resizing the window animates the pill's size with no stretched or misaligned glass
- **R12.3:** now: A "Contact me" frosted button (D67, no arrow) under the status line scrolls smoothly to Contact, centred in view, and lifts 2px on hover. Prototype round D60 settled D65, D66 and D67; the rows now match Budhil's picks.
- **R12.3 old text:** A "Contact me" liquid-glass button (no arrow) under the status line scrolls smoothly to Contact, centred in view, and lifts 2px on hover
- **R5.5:** now: Below 640px the pill shows BT, the theme switch and a menu icon (hamburger, ✕ while open, with an accessible name) that opens the nav links in a frosted sheet (D53, D67). Prototype round D60 settled D65, D66 and D67; the rows now match Budhil's picks.
- **R5.5 old text:** Below 640px the pill shows BT, the theme switch and a menu icon (hamburger, ✕ while open, with an accessible name) that opens the nav links in a glass sheet (D53)

## 2026-12-17: Decisions for phase 04 (D68, D69, D70, D71, D72, D73, D74)

- **D68:** Test seams for phase 04, the same split as phases 01 and 02 (D12, D22). Budhil does the browser pass. Rejected: fewer render tests (theme switch, copy button and SiteLink only at pure seams).
- **D69:** Frosted mode added to the shared glass component instead of replacing its internals, so the liquid glass stays available for later. Rejected: replacing the internals and deleting the refraction code.
- **D70:** localStorage plus an inline head script, the simplest way to apply the theme before paint on a static site. Rejected: a cookie (no server reads it).
- **D71:** Idle prefetch plus a ~300ms reveal, so a tap with no hover still gets a ready chunk and N1.6's 300ms is reachable. Rejected: prefetch on intent; prefetch with the ~640ms timing kept.
- **D72:** A Vitest scan of SiteLink literals, in the style of the existing colour and length scans. Rejected: a generated route union type (an extra generated file to keep in sync).
- **D73:** A Vite plugin with `image-size`, like the thought-meta plugin, so authors never type dimensions. Rejected: width and height written by hand.
- **D74:** resvg can't read woff2, so a TTF is committed; one script makes every OG card, so the main card (N4.1) is regenerated the same way. Rejected: the main card redone by hand with D49's one-off conversion. D49's method is superseded; amend D49 if its line should say so.

## 2026-12-17: Amended R5.5, R12.2, R12.3, D67, D69 (R5.5, R12.2, R12.3, D67, D69)

- **R5.5:** now: Below 640px the pill shows BT, the theme switch and a menu icon (hamburger, ✕ while open, with an accessible name) that opens the nav links in the glass sheet, liquid glass in light and frosted in dark (D53, D67). Budhil reviewed the frosted fill on the live preview on 2026-12-17 and preferred the original liquid glass in light mode; frosted stays in dark, which he approved. Rejected: Liquid glass in both themes; an always-frosted menu sheet in light; bringing the Contact me arrow back.
- **R5.5 old text:** Below 640px the pill shows BT, the theme switch and a menu icon (hamburger, ✕ while open, with an accessible name) that opens the nav links in a frosted sheet (D53, D67)
- **R12.2:** now: The header pill and the Contact me button use the original liquid glass (D25) in the light theme and the frosted fill of D67 in the dark theme; when the window resizes, the pill eases to its new size and its fill follows (instant under reduced motion) | criterion: In Chrome, Safari and Firefox the pill and button render liquid glass in light and frosted in dark, readable over the blobs; resizing the window animates the pill's size with no stretched or misaligned fill. Budhil reviewed the frosted fill on the live preview on 2026-12-17 and preferred the original liquid glass in light mode; frosted stays in dark, which he approved. Rejected: Liquid glass in both themes; an always-frosted menu sheet in light; bringing the Contact me arrow back.
- **R12.2 old text:** The header pill and the Contact me button use the frosted fill of D67 (`--bg-top` at 85% over a 28px backdrop blur, 1px `--rule` border, no refraction or rim); when the window resizes, the pill eases to its new size and its fill follows (instant under reduced motion) | criterion: In Chrome, Safari and Firefox the pill and button render frosted and readable over the blobs with no edge bending; resizing the window animates the pill's size with no stretched or misaligned fill
- **R12.3:** now: A "Contact me" glass button (liquid in light, frosted in dark, D67; no arrow in either theme) under the status line scrolls smoothly to Contact, centred in view, and lifts 2px on hover. Budhil reviewed the frosted fill on the live preview on 2026-12-17 and preferred the original liquid glass in light mode; frosted stays in dark, which he approved. Rejected: Liquid glass in both themes; an always-frosted menu sheet in light; bringing the Contact me arrow back.
- **R12.3 old text:** A "Contact me" frosted button (D67, no arrow) under the status line scrolls smoothly to Contact, centred in view, and lifts 2px on hover
- **D67:** now: In the dark theme only, the mobile menu sheet, the header pill and the Contact me button use a frosted fill instead of the refracting liquid glass: `--bg-top` at 85% over a 28px backdrop blur (saturate 1.2), a 1px `--rule` border, no refraction or rim layers; in the light theme they keep the liquid glass (D25). The sheet keeps its 28px radius, the pill and button stay pill-shaped. Budhil reviewed the frosted fill on the live preview on 2026-12-17 and preferred the original liquid glass in light mode; frosted stays in dark, which he approved. Rejected: Liquid glass in both themes; an always-frosted menu sheet in light; bringing the Contact me arrow back.
- **D67 old text:** The mobile menu sheet, the header pill and the Contact me button use a frosted fill instead of the refracting liquid glass: `--bg-top` at 85% over a 28px backdrop blur (saturate 1.2), a 1px `--rule` border, no refraction or rim layers; the sheet keeps its 28px radius, the pill and button stay pill-shaped.
- **D69:** now: The shared glass component (D25) gains a frosted mode (D67); the header pill, the Contact me button and the glass sheet use liquid glass in the light theme and the frosted mode in the dark theme, switching with the theme. Budhil reviewed the frosted fill on the live preview on 2026-12-17 and preferred the original liquid glass in light mode; frosted stays in dark, which he approved. Rejected: Liquid glass in both themes; an always-frosted menu sheet in light; bringing the Contact me arrow back.
- **D69 old text:** The shared glass component (D25) gains a frosted mode (D67) used by the header pill, the Contact me button and the glass sheet; the liquid-glass code stays, unused.

## 2026-12-17: Amended R6.6 (R6.6)

- **R6.6:** now: The email item is a button with a copy icon (two overlapping squares), not a link: clicking copies the address and swaps the copy icon for an SVG checkmark for 2s while the handle text and the button's width stay the same; "Copied" is announced to screen readers; if the clipboard is blocked, the address is selected instead; no `mailto:`, no new tab (D61) | criterion: Vitest: clicking calls `clipboard.writeText` with the address, shows the checkmark icon in place of the copy icon with the handle text unchanged, and puts "Copied" in an `aria-live` region; a rejected write selects the address; the item has no `href`. Budhil saw on the live preview on 2026-12-17 that swapping the handle for "Copied" changes the button's width; it should keep its size and show the copy result as an SVG checkmark instead.
- **R6.6 old text:** The email item is a button with a copy icon (two overlapping squares), not a link: clicking copies the address and shows "Copied" in place of the handle for 2s, announced to screen readers; if the clipboard is blocked, the address is selected instead; no `mailto:`, no new tab (D61) | criterion: Vitest: clicking calls `clipboard.writeText` with the address and shows "Copied" in an `aria-live` region; a rejected write selects the address; the item has no `href`

## 2026-12-17: Amended R16.1, D59 (R16.1, D59)

- **R16.1:** now: On pointer devices from 640px up, hovering a project row fades in its preview image (200ms) at the mouse pointer, following it while over the row and kept inside the viewport; keyboard focus shows it beside the row; a project without a preview shows none | criterion: Hovering a row shows its preview at the pointer and it follows the mouse; Tab-focusing a row shows it beside the row; near the viewport edge it stays fully on screen; under reduced motion it appears without a fade. Budhil tried the hover preview on the live preview on 2026-12-17: it works, but it should appear where the mouse is rather than at a fixed spot beside the row.
- **R16.1 old text:** On pointer devices from 640px up, hovering or focusing a project row fades in its preview image beside the row (200ms); a project without a preview shows none | criterion: Hovering and Tab-focusing a row shows its preview; under reduced motion it appears without a fade
- **D59:** now: The project preview shows on hover at the mouse pointer (following it) and on keyboard focus beside the row, for pointer devices from 640px up, and as a small inline thumbnail below 640px or on touch-only devices. Budhil tried the hover preview on the live preview on 2026-12-17: it works, but it should appear where the mouse is rather than at a fixed spot beside the row.
- **D59 old text:** The project preview shows on hover and focus for pointer devices from 640px up, and as a small inline thumbnail below 640px or on touch-only devices.

## 2026-12-17: Amended R13.6, D27 (R13.6, D27)

- **R13.6:** now: On pointer (non-touch) devices, opening a thought or a project reveals it in a circle growing from the upper left; going back spills the `--spill` colour from the upper left, then reveals home, fast enough to meet N1.6. On touch devices (coarse pointer, no hover) the page switches instantly with no transition, keeping focus and scroll landing | criterion: On a desktop, opening and leaving a thought and a project shows both transitions; on a phone they switch instantly with no reveal or spill, and going back still lands on Thoughts or Projects. Budhil tried the transitions on his iPhone on 2026-12-17 and wants page transitions removed on mobile (touch devices, whatever the width); other motion such as blobs, the header slide and hover nudges stays. Rejected: Also freezing the blobs on mobile; treating mobile like reduced motion everywhere; using the 640px breakpoint instead of touch detection.
- **R13.6 old text:** Opening a thought or a project reveals it in a circle growing from the upper left; going back spills terracotta `#f07533` from the upper left, then reveals home, fast enough to meet N1.6 | criterion: Opening and leaving a thought and a project shows both transitions
- **D27:** now: Page transitions play on in-app navigation and browser Back/Forward between the main page and a thought or project, on pointer (non-touch) devices only; not on touch devices, first load, refresh or the 404. Budhil tried the transitions on his iPhone on 2026-12-17 and wants page transitions removed on mobile (touch devices, whatever the width); other motion such as blobs, the header slide and hover nudges stays. Rejected: Also freezing the blobs on mobile; treating mobile like reduced motion everywhere; using the 640px breakpoint instead of touch detection.
- **D27 old text:** Page transitions play on in-app navigation and browser Back/Forward between the main page and a thought; not on first load, refresh or the 404.

## 2026-12-18: Phase 04 v1.1.0: Project pages and dark mode archived (R5.5, R6.2, R6.6, R8.5, R10.5, R10.6, R10.7, R10.8, R11.3, R12.2, R12.3, R13.6, R13.8, R15, R16, R17, R18)

- **R-ids closed:** R5.5, R6.2, R6.6, R8.5, R10.5, R10.6, R10.7, R10.8, R11.3, R12.2, R12.3, R13.6, R13.8, R15, R16, R17, R18
- **Decisions:** D4, D6, D8, D9, D12, D14, D15, D16, D19, D20, D22, D23, D24, D25, D26, D27, D29, D34, D44, D47, D49, D53, D54, D55, D56, D57, D58, D59, D61, D62, D63, D64, D65, D66, D67, D68, D69, D70, D71, D72, D73, D74
- **Notable choices:** Released v1.1.0 after merging the phase branch by hand; the CloudFront viewer-request function had to be re-pasted and Published (Save alone only changes the draft) before /projects/<slug> served project HTML; Dark-theme Accessibility was checked with DevTools Lighthouse with 'Clear storage' unticked, since the theme comes only from localStorage and PageSpeed always loads light; Live results: mobile Performance 98 on a project page; Accessibility 100 light and dark; SEO >= 95; Post Inspector shows project and main cards
- **Branch:** phase/04-v1-1-0-project-pages-and-dark-mode
