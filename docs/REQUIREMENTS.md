# bt-portfolio: Requirements

_Last updated: 2026-12-07_

## Summary

**Problem:** The first portfolio (`../portfolio`) doesn't show who Budhil is or what they've built quickly enough. bt-portfolio rebuilds it in the A8 Sand rail visual identity (`docs/VISUAL-IDENTITY.md`) on an architecture that stays modular, so new sections, content and themes are cheap to add.
**Users:** Recruiters and hiring managers who skim it in under a minute, often on a phone.
**Success looks like:** Live at https://www.budhilthijm.com, scoring Lighthouse 95+ on every category, where adding a section, editing content or swapping the palette each touch one folder or file.
**Constraints:** Solo developer, no launch date. React 19 + Vite + TypeScript + Tailwind v4 (D2). Hosted on Vercel, with the domain registered in AWS Route 53 (D7). $0/month apart from the domain fee.

**Status tags:** `⬜` new · `🟡` partial · `🔵` built, not verified · `✅` verified.

## In-Scope

### R1: Module boundaries `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R1.1 | Code is split into layers (shared → features → app); ESLint blocks feature→feature, feature→app and shared→feature/app imports | A file with a cross-feature import fails `npm run lint` | `✅` |
| R1.2 | A new feature folder is covered by the boundary rules with no config edit | Adding `src/features/foo` with a bad import fails lint while `eslint.config.js` is unchanged | `✅` |
| R1.3 | Kebab-case file and folder names, `@/` alias for cross-folder imports, no barrel `index.ts` inside features | Lint fails on a PascalCase file name and on an `index.ts` inside a feature | `✅` |

### R2: Section registry `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R2.1 | One ordered list of section entries drives the page sections, header nav links and anchor ids | Vitest: reordering the list reorders rendered sections and nav items with no other edit | `✅` |
| R2.2 | `hidden: true` on a section entry removes the section and its nav link | Vitest: a hidden entry yields no section and no nav item | `✅` |
| R2.3 | A section whose content is empty hides itself | Vitest: empty endorsements yield no Kind words section and no nav item | `✅` |
| R2.4 | README documents adding a section: one feature folder, one entry file, one line in the list | Following the README adds a stub section that renders and appears in the nav | `✅` |

### R3: Content and loaders `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R3.1 | Each feature reads its content through one content loader: a pure `parseX(raw)` and a cached `getX()` | Vitest covers `parseX` for every feature | `✅` |
| R3.2 | Invalid content fails dev and build, naming the file and every bad field | Vitest asserts the `parseContent` message format; a bad fixture fails `npm run build` | `✅` |
| R3.3 | Thoughts are discovered from `YYYY-MM-DD-slug.md`/`.txt` files; a bad filename or missing title fails the build | `npm run build` fails and names the offending file | `✅` |
| R3.4 | Site name, `<title>` and meta description come from the profile content | Changing the name in `profile.ts` updates the browser tab title and the header | `✅` |

### R4: Design tokens `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R4.1 | Every colour, type size and spacing value from VISUAL-IDENTITY is a CSS custom property mapped into Tailwind `@theme`; components use tokens only | A check script finds no hex/rgb colour literal in `src/` outside the tokens file | `✅` |
| R4.2 | An alternate theme is one token block under `[data-theme=…]`, with no component edits | Adding a test token block and setting the attribute recolours the whole page | `✅` |

### R5: Layout and chrome `🟡`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R5.1 | Sticky glass header pill, ported from the prototypes as a shared component, links to each section | Clicking a nav link scrolls to that section | `✅` |
| R5.2 | Header highlights the section in view (IntersectionObserver) | Scrolling to Projects marks "Projects" active | `✅` |
| R5.3 | Rail layout: `180px \| 1fr`, sticky section label; below 768px the label stacks above content and isn't sticky | Checked at 1280px and 375px widths | `✅` |
| R5.4 | Hero shows name, tagline and status line from the profile | Editing `profile.ts` changes the hero | `✅` |
| R5.5 | Below 768px the pill shows BT plus a menu button that opens the nav links in a glass sheet | At 375px the links are reachable via the menu; tapping one closes the sheet and scrolls to its section | `✅` |
| R5.6 | The header pill hides on scrolling down past the hero and reappears on any scroll up; it never hides while the menu is open or focus is inside it, and shows or hides instantly under reduced motion | Scrolling down past the hero hides it; scrolling up 1px shows it; with the menu open or focus in the pill it stays | `⬜` |

### R6: Sections `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R6.1 | About: bio paragraphs plus a 3-column Languages / Frameworks / Tools list | Renders from `profile.ts` | `✅` |
| R6.2 | Projects: featured projects only, in content order; title links to demo else repo with ↗, period right-aligned, summary, tech list joined with " · " | Vitest: non-featured projects are excluded; a project without a demo links to its repo | `✅` |
| R6.3 | Kind words: each endorsement as a quote with "— Name, Role" | Renders from `endorsements.ts` | `✅` |
| R6.4 | Thoughts: every thought, newest first; title links to `/thoughts/:slug`, date right-aligned | Vitest asserts newest-first order; clicking a title opens that thought | `✅` |
| R6.5 | Contact: one sentence with email, LinkedIn and GitHub links; a blank link is omitted | Vitest: a blank GitHub value renders no GitHub link | `✅` |

### R7: Routing `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R7.1 | `/#<section>` deep links scroll to that section on load | Opening `/#contact` lands on Contact | `✅` |
| R7.2 | `/thoughts/:slug` renders `.md` as Markdown and `.txt` as paragraphs, with a link back to `/#thoughts` | One `.md` and one `.txt` thought both render correctly | `✅` |
| R7.3 | Unknown paths and unknown slugs show a 404 page with a link home | `/nope` and `/thoughts/nope` both show the 404 | `✅` |
| R7.4 | Thought pages are lazy-loaded so thought bodies stay out of the main bundle | Build output puts thought bodies in a separate chunk | `✅` |

### R8: Background motion `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R8.1 | Four blobs float and travel with scroll (M4), driven by one `requestAnimationFrame` loop writing `transform`, with no React render per frame | Vitest covers the pure `blobPosition(t, p)`; React profiler shows 0 commits while scrolling | `✅` |
| R8.2 | Under reduced motion the blobs freeze completely and smooth scroll is off | With the OS setting on, blobs don't move on time or scroll and anchor jumps are instant | `✅` |
| R8.3 | Grain overlay sits above the blobs | Overlay visible and `pointer-events: none` | `✅` |

### R9: Build, CI and deploy `🟡`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R9.1 | `npm run check` runs lint, typecheck, prettier, Vitest and the content check | One command; exits non-zero on any failure | `✅` |
| R9.2 | GitHub Actions runs `npm run check` on every PR and blocks merging on failure | A PR with a failing test can't be merged | `✅` |
| R9.3 | Vercel deploys `main` to production on merge and gives every PR a preview URL | A merged PR is live without manual steps; an open PR shows a preview link | `⬜` |
| R9.4 | https://www.budhilthijm.com serves the site; the apex domain and http redirect to it | `curl -I http://budhilthijm.com` ends at `https://www.budhilthijm.com` with 200 | `⬜` |
| R9.5 | SPA rewrite so deep links load on refresh | Refreshing `/thoughts/<slug>` on production returns 200 | `⬜` |

### R10: Dark theme `⬜`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R10.1 | _Retired 2026-12-07: moved to S8._ | Setting the attribute recolours the whole page; the token check finds no colour literal outside the tokens file | `⬜` |
| R10.2 | _Retired 2026-12-07: moved to S9._ | With the OS set to dark, a first visit renders light | `⬜` |
| R10.3 | _Retired 2026-12-07: moved to S10._ | Clicking it or pressing Enter on it flips `data-theme`; `aria-pressed` matches the theme | `⬜` |
| R10.4 | _Retired 2026-12-07: moved to S11._ | After choosing dark, a reload renders dark with no flash of light | `⬜` |

## Stretch

- **S1: Dusk theme**: _Retired 2026-12-07: moved to R10._
- **S2: Audience variants**: a URL or build that shows a different subset/order of projects for a specific job application. _Why stretch:_ resume tailoring covers per-job targeting for now.
- **S3: GitHub contribution heatmap**: the stub feature carried over from `../portfolio`, placed between About and Projects. _Why stretch:_ needs a network fetch; not needed to show who Budhil is.
- **S4: Background warm-up on scroll**: the page colour shifts from morning sand to golden hour as you scroll (C3). _Why stretch:_ the M4 blobs already give the experiential touch.
- **S5: RSS feed for thoughts**: _Why stretch:_ few readers would subscribe at launch.
- **S6: Vercel Web Analytics**: free, cookieless visit counts. _Why stretch:_ nice to know, not needed to launch.
- **S7: Interaction sounds**: soft click and tap sounds on links and buttons. _Why stretch:_ Budhil wants it later, after the visual refinement.
- **S8: Dark theme tokens**: One `[data-theme='dark']` token block (R4.2) recolours the whole page with no component edits; its values come from a prototype round (O3). _Why stretch:_ dark mode was put off from phase 02.
- **S9: Light by default**: The site loads in the light theme whatever the OS colour-scheme setting. _Why stretch:_ dark mode was put off from phase 02.
- **S10: Theme toggle**: A keyboard-operable header toggle switches light and dark and exposes its state with `aria-pressed`. _Why stretch:_ dark mode was put off from phase 02.
- **S11: Remembered theme**: The visitor's theme choice is remembered and applied before first paint, with no flash. _Why stretch:_ dark mode was put off from phase 02.
- **S12: Dark-theme contrast**: Every dark-theme text token passes WCAG AA (4.5:1) on every dark background tone. _Why stretch:_ dark mode was put off from phase 02.

## Out-of-Scope

- **X1: Browser tests (Playwright/axe)**: Vitest only (D5); accessibility and visuals are checked by hand with Lighthouse.
- **X2: Headless CMS**: content lives in the repo (D4).
- **X3: Overview/splash page and project archive route**: the site is one main page plus thought pages (D3).
- **X4: Project images or cards**: the visual identity is plain text only; glass is reserved for the header.
- **X5: Contact form**: contact is links only, so there is no backend or spam handling.
- **X6: Multiple languages**: English only; the audience reads English.

## Non-functional

### N1: Performance `🟡`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N1.1 | Main page loads fast on phones | Lighthouse mobile Performance ≥ 95 and LCP < 2.5s on production | `⬜` |
| N1.2 | Initial JavaScript stays small | Initial JS ≤ 150 KB gzipped in the build report | `✅` |
| N1.3 | Blob loop doesn't jank scrolling | No long task over 50ms from the loop in a 10s scroll trace (Chrome Performance panel) | `✅` |

### N2: Accessibility `🟡`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N2.1 | Every text token passes WCAG AA on every background tone | Vitest contrast test: each text token ≥ 4.5:1 on `--bg-top`, `--bg-mid` and `--bg-bottom` | `✅` |
| N2.2 | Site meets WCAG 2.1 AA | Lighthouse Accessibility = 100 on the main page and a thought page | `✅` |
| N2.3 | Fully usable by keyboard | Tab reaches the skip link, every nav link, the mobile menu and every content link, with visible focus | `✅` |
| N2.4 | _Retired 2026-12-07: moved to S12._ | Vitest contrast test: each text token ≥ 4.5:1 on each dark-theme background token | `⬜` |

### N3: Compatibility `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N3.1 | Works in the latest two versions of Chrome, Safari and Firefox, plus iOS Safari (Edge deferred) | Manual pass of the main page and a thought page in each; iOS Safari may be the Xcode simulator | `✅` |
| N3.2 | No horizontal scroll from 360px up | At 360px `document.documentElement.scrollWidth` equals the viewport width | `✅` |
| N3.3 | Glass header falls back to blur where SVG refraction isn't supported | In Safari and Firefox the pill renders blurred and readable | `✅` |

### N4: SEO `⬜`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N4.1 | Every page has a title, meta description and Open Graph tags | Lighthouse SEO ≥ 95; tags present on the main page and a thought page | `⬜` |

### N5: Maintainability `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N5.1 | Pure seams have unit tests | Vitest covers every `parseX`, the section registry, `blobPosition` and the contrast check | `✅` |
| N5.2 | README explains the three cheap changes | README has sections for adding a section, editing content and changing the theme | `✅` |

### N6: Cost `⬜`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N6.1 | No running costs apart from the domain | Vercel on the free Hobby plan; only the Route 53 domain is billed | `⬜` |

_Skipped areas:_ Reliability: a static host, with no failure modes of its own to design for. Scalability: static files from Vercel's CDN. Security & privacy, Data: no user data, auth or forms (HTTPS is covered by R9.4). Usability: covered by the layout and accessibility rows.

## Decisions

- **D1:** Fresh repo that ports `../portfolio`'s architecture (layers, section registry, content loaders, ESLint boundaries) and content, with the A8 UI built on top.
- **D2:** Stack is React 19 + Vite + TypeScript + Tailwind v4, built as a static SPA.
- **D3:** Pages are one main page, `/thoughts/:slug` and a 404.
- **D4:** Content lives in the repo as TS files and Markdown/txt thoughts, validated with zod.
- **D5:** Tests are Vitest only; no browser tests.
- **D6:** All visual values are design tokens (CSS custom properties mapped into Tailwind `@theme`); a dark theme would be one more token block (S8).
- **D7:** Hosted on Vercel; domain registered in AWS Route 53; canonical URL https://www.budhilthijm.com.
- **D8:** The main page shows only featured projects, in content order.
- **D9:** Under reduced motion the blobs freeze completely.
- **D10:** Below 768px the header pill collapses to BT plus a menu button opening a glass sheet.
- **D11:** GitHub Actions runs `npm run check` on every PR; a `main` branch ruleset requires the `check` job with no bypass, so every change, phase branches included, reaches `main` through a PR; Vercel only builds and deploys.
- **D12:** Phase 01 tests run at pure-function seams, plus a few component render smoke tests (app, routes, rail, hero, site header); the rest of rendered behaviour is checked by a manual end-to-end pass after the build.
- **D13:** Section entries hold their component directly (eager on the main page); only thought pages are lazy-loaded.
- **D14:** The mobile menu's glass sheet is a native `<dialog>` opened with `showModal()`.
- **D15:** Typography uses the system sans stack; no webfont.
- **D16:** The light theme is the default; a header theme toggle switches to dark and is remembered per visitor; the OS colour-scheme setting is ignored.
- **D17:** Fonts, the content-block layout and micro-animations (and the dark palette, if S8 is promoted) are picked by prototype rounds in `../prototypes` before their requirement rows are written.

## Open Questions

- **O1:** Which font pairing: system sans, a serif for headings (A7) or a webfont? Budhil picks from a prototype round (D17); may revise D15 and the R4.1 type tokens.
- **O3:** Dark-theme palette: deferred with dark mode (S8–S12). Prototype rounds 5–7 in `../prototypes` got as far as G2 (campfire under twilight), with fireflies (H5) as an option; no pick was made. No longer blocks phase 02.
- **O4:** Content-block layout: main text on a solid block with glass to the side, or another variation? Budhil picks from a prototype round (D17); may revise VISUAL-IDENTITY's glass-only-in-header rule and X4.
- **O5:** Which micro-animations (hover and press feedback, section reveal, header indicator, page transitions)? Budhil picks from a prototype round (D17).
