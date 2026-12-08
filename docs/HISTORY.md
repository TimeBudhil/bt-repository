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
