# bt-portfolio: Requirements

_Last updated: 2026-12-17_

## Summary

**Problem:** The first portfolio (`../portfolio`) doesn't show who Budhil is or what they've built quickly enough. bt-portfolio rebuilds it in the A8 Sand rail visual identity (`docs/VISUAL-IDENTITY.md`) on an architecture that stays modular, so new sections, content and themes are cheap to add.
**Users:** Recruiters and hiring managers who skim it in under a minute, often on a phone.
**Success looks like:** Live at https://www.budhilthijm.com, scoring Lighthouse 95+ on every category, where adding a section, a project, editing content or swapping the palette each touch one folder or file. Release v1.1.0 ships project pages, dark mode, site links and the mobile fixes with Lighthouse still 95+.
**Constraints:** Solo developer, no launch date. React 19 + Vite + TypeScript + Tailwind v4 (D2). Hosted on AWS (S3 + CloudFront), with the domain in Route 53 (D7). Under $2/month apart from the domain fee (N6.1).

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

### R5: Layout and chrome `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R5.1 | Sticky glass header pill, ported from the prototypes as a shared component, links to each section | Clicking a nav link scrolls to that section | `✅` |
| R5.2 | Header highlights the section in view (IntersectionObserver) | Scrolling to Projects marks "Projects" active | `✅` |
| R5.3 | Rail layout: `180px \| 1fr`, sticky section label; below 768px the label stacks above content and isn't sticky | Checked at 1280px and 375px widths | `✅` |
| R5.4 | Hero shows name, tagline and status line from the profile | Editing `profile.ts` changes the hero | `✅` |
| R5.5 | Below 640px the pill shows BT, the theme switch and a menu icon (hamburger, ✕ while open, with an accessible name) that opens the nav links in the glass sheet, liquid glass in light and frosted in dark (D53, D67) | At 639px the icon shows and the links are hidden, at 640px the links show; at 375px tapping a link closes the sheet and scrolls to its section | `✅` |
| R5.6 | The header pill hides on scrolling down past the hero and reappears on any scroll up; it never hides while the menu is open or focus is inside it, and shows or hides instantly under reduced motion | Scrolling down past the hero hides it; scrolling up 1px shows it; with the menu open or focus in the pill it stays | `✅` |

### R6: Sections `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R6.1 | About: bio paragraphs plus a 3-column Languages / Frameworks / Tools list | Renders from `profile.ts` | `✅` |
| R6.2 | Projects: featured projects only, in content order; title links to its project page `/projects/:slug`; repo and demo, when present, are small ↗ links in the row; period right-aligned, summary, tech list joined with " · " | Vitest: non-featured projects are excluded; a title's href is `/projects/<slug>`; a project without links shows no ↗ link | `✅` |
| R6.3 | Kind words: each endorsement as a quote with "— Name, Role" | Renders from `endorsements.ts` | `✅` |
| R6.4 | Thoughts: every thought, newest first; title links to `/thoughts/:slug`, date right-aligned | Vitest asserts newest-first order; clicking a title opens that thought | `✅` |
| R6.5 | Contact: three items in a row (Gmail, LinkedIn, GitHub), each a 28px logo with its name and handle; a blank link is omitted | Vitest: three items render from `profile.ts`; a blank GitHub value renders no GitHub item | `✅` |
| R6.6 | The email item is a button with a copy icon (two overlapping squares), not a link: clicking copies the address and swaps the copy icon for an SVG checkmark for 2s while the handle text and the button's width stay the same; "Copied" is announced to screen readers; if the clipboard is blocked, the address is selected instead; no `mailto:`, no new tab (D61) | Vitest: clicking calls `clipboard.writeText` with the address, shows the checkmark icon in place of the copy icon with the handle text unchanged, and puts "Copied" in an `aria-live` region; a rejected write selects the address; the item has no `href` | `✅` |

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
| R8.1 | Ten blobs rise up the page in a loop (updraft, about 7.5–14s a lap), swaying and breathing ±8%; scrolling down speeds the rise (up to 9×), scrolling up runs it backwards; one `requestAnimationFrame` loop writes `transform`, with no React render per frame | Vitest covers the pure blob position function; React profiler shows 0 commits while scrolling | `✅` |
| R8.2 | Under reduced motion the blobs freeze completely and smooth scroll is off | With the OS setting on, blobs don't move on time or scroll and anchor jumps are instant | `✅` |
| R8.3 | Grain overlay sits above the blobs | Overlay visible and `pointer-events: none` | `✅` |
| R8.4 | Blobs use the tuned look: 50% of the M4 size, blur 65px, opacity 0.6, hue −5°, saturation 1.5; blobs 5–10 reuse the four colours in turn | Computed `filter` and `opacity` on a blob match these values | `✅` |
| R8.5 | Blobs fade in from 0 to their full opacity over their first ~1.5s of travel, both on page load and each time one re-enters from below, so none pops in | Vitest: the pure blob function's opacity is 0 at entry and full after 1.5s; a slowed recording shows no blob appearing at full opacity at the bottom edge | `✅` |

### R9: Build, CI and deploy `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R9.1 | `npm run check` runs lint, typecheck, prettier, Vitest and the content check | One command; exits non-zero on any failure | `✅` |
| R9.2 | GitHub Actions runs `npm run check` on every PR and blocks merging on failure | A PR with a failing test can't be merged | `✅` |
| R9.3 | Publishing a GitHub Release builds the site, syncs it to the S3 bucket (deleting files no longer in the build) and invalidates CloudFront; a push to `main` doesn't deploy; no per-PR preview URLs | Publishing release `v1.0.0` makes it live with no manual step; a merge to `main` alone leaves production unchanged | `✅` |
| R9.4 | https://www.budhilthijm.com serves the site; the apex domain and http redirect to it | `curl -I http://budhilthijm.com` ends at `https://www.budhilthijm.com` with 200 | `✅` |
| R9.5 | SPA rewrite so deep links load on refresh | Refreshing `/thoughts/<slug>` on production returns 200 | `✅` |
| R9.6 | The deploy job fails before uploading anything when the release's tagged commit isn't on `main` | A release tagged on a phase branch fails at its first step and the bucket is unchanged | `✅` |
| R9.7 | Uploaded files carry Cache-Control by type: hashed `/assets/*` one year immutable, `index.html` no-cache, `/fonts/*` one week | `curl -I` on production shows `max-age=31536000, immutable`, `no-cache` and `max-age=604800` on those three | `✅` |
| R9.8 | A missing file returns 404, not 403 | `curl -I https://www.budhilthijm.com/assets/nope.js` returns 404 | `✅` |

### R10: Dark theme `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R10.1 | _Retired 2026-12-07: moved to S8._ | Setting the attribute recolours the whole page; the token check finds no colour literal outside the tokens file | `⬜` |
| R10.2 | _Retired 2026-12-07: moved to S9._ | With the OS set to dark, a first visit renders light | `⬜` |
| R10.3 | _Retired 2026-12-07: moved to S10._ | Clicking it or pressing Enter on it flips `data-theme`; `aria-pressed` matches the theme | `⬜` |
| R10.4 | _Retired 2026-12-07: moved to S11._ | After choosing dark, a reload renders dark with no flash of light | `⬜` |
| R10.5 | One `[data-theme='dark']` token block (R4.2) recolours the whole page, blobs and glass included, with no component edits; its values are D65's P1a dusk palette, the blobs' screen blend included as a token | Setting the attribute recolours every page; the token check finds no colour literal outside the tokens file | `✅` |
| R10.6 | The site loads in the light theme whatever the OS colour-scheme setting (D16) | With the OS set to dark, a first visit renders light | `✅` |
| R10.7 | A theme switch (sun/moon icon button) at the right end of the header pill, on every page and width, flips light and dark; keyboard-operable, with `aria-pressed` matching the theme | Clicking it or pressing Enter on it flips `data-theme`; `aria-pressed` matches; it shows at 375px and 1280px | `✅` |
| R10.8 | The visitor's theme choice is remembered and applied before first paint | After choosing dark, a reload renders dark with no flash of light | `✅` |

### R11: Typography `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R11.1 | Newsreader, self-hosted (variable `opsz` and `wght`, roman and italic, Latin subset only), sets all text; fallback `Georgia, serif` | Build output holds the woff2 files; no request goes to a font CDN; body and name compute to Newsreader | `✅` |
| R11.2 | Name and project titles at weight 500, tracking −0.015em and 1.1× their scale size; quotes in italic | Computed styles on the main page match | `✅` |
| R11.3 | Text sizes go up one step across the type scale for readability, with the section labels four steps up; Newsreader stays (D66) | Body text and section labels compute to 1.1875rem at 375px and 1280px; N1.1 and N3.2 still pass | `✅` |

### R12: Band and glass `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R12.1 | A solid band (`--bg-top` at 50%) sits behind all text from the hero to Contact, running 6rem past the container on md+ (0.75rem on phones) and fading over 4rem at the sides and 5rem top and bottom | At 1280px and 375px every line of text sits on the solid part of the band | `✅` |
| R12.2 | The header pill and the Contact me button use the original liquid glass (D25) in the light theme and the frosted fill of D67 in the dark theme; when the window resizes, the pill eases to its new size and its fill follows (instant under reduced motion) | In Chrome, Safari and Firefox the pill and button render liquid glass in light and frosted in dark, readable over the blobs; resizing the window animates the pill's size with no stretched or misaligned fill | `✅` |
| R12.3 | A "Contact me" glass button (liquid in light, frosted in dark, D67; no arrow in either theme) under the status line scrolls smoothly to Contact, centred in view, and lifts 2px on hover | Clicking it lands on Contact; the button holds no arrow; under reduced motion the jump is instant | `✅` |
| R12.4 | Hovering a contact item fades in (200ms) a pill in the glass's colour, with no flicker | Moving the mouse on and off an item repeatedly shows no flicker | `✅` |

### R13: Micro-animations `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R13.1 | Hover on a thought or contact link slides in a `→` (opacity 0→1, −6px→0); the project `↗` nudges | Hovering each shows the arrow move in within 300ms | `✅` |
| R13.2 | Pressing a link or button starts a ripple from the press point, clipped to the element | Pressing a nav link and the Contact me button shows a ripple from the pointer that stays inside the element | `✅` |
| R13.3 | A dot under the active nav item slides between items as the active section changes | Scrolling from Projects to Thoughts slides the dot across, not jumping | `✅` |
| R13.4 | Clicking anywhere draws a thin ring that expands from the click point and fades | Clicking empty space shows the ring at the pointer, gone within 600ms | `✅` |
| R13.5 | Pressing a thought row sinks it 4px and scales it to 0.98, springing back on release; a mouse click leaves no highlight on the title, while keyboard focus keeps its ring | Mouse press sinks the row and leaves no outline or selection; Tab still shows the focus ring | `✅` |
| R13.6 | On pointer (non-touch) devices, opening a thought or a project reveals it in a circle growing from the upper left; going back spills the `--spill` colour from the upper left, then reveals home, fast enough to meet N1.6. On touch devices (coarse pointer, no hover) the page switches instantly with no transition, keeping focus and scroll landing | On a desktop, opening and leaving a thought and a project shows both transitions; on a phone they switch instantly with no reveal or spill, and going back still lands on Thoughts or Projects | `✅` |
| R13.7 | Under reduced motion every micro-animation is off or instant except colour fades | With the OS setting on, no hover, press, click, dot or page transition moves | `✅` |
| R13.8 | Every arrow (`↗`, `→`) and icon is an inline SVG, never a text glyph, so no platform renders it as an emoji (D62) | A check finds no `↗` or `→` character in `src/` components; on iOS the project and contact arrows render as line icons | `✅` |

### R14: Deploy guide `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R14.1 | `docs/DEPLOY.md` walks Budhil through the AWS console in order: register the domain in Route 53, ACM certificate, S3 bucket, CloudFront distribution (Free plan, origin access control, CloudFront Function, headers policies), DNS records, GitHub OIDC provider and deploy role, repo variables, AWS Budget, first release, rollback | Following it step by step on the existing account ends with R9.3–R9.8 passing; each step names the console page and the exact values, with `<PLACEHOLDER>` for account-specific ones | `✅` |
| R14.2 | The deploy guide is gitignored | `git check-ignore docs/DEPLOY.md` prints the path | `✅` |
| R14.3 | The deploy guide ends with a verification checklist: the `curl` checks of R9.4–R9.8, N4.3, N4.4 and N7.1 | Each check in the list is a copy-pasteable command with its expected result | `✅` |

### R15: Project pages `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R15.1 | Projects are discovered from `src/content/projects/<slug>/` folders, each with a typed `project.ts` (title, summary, tech, dates, featured, links, preview) validated by zod; `src/content/projects.ts` is removed and the three projects move into folders (D55) | `npm run build` fails naming the folder and field for a bad `project.ts`; the main page lists the same three projects as before | `✅` |
| R15.2 | Each folder holds exactly one of `page.md` or `page.tsx` | A folder with neither, or with both, fails `npm run build` naming the folder | `✅` |
| R15.3 | `/projects/:slug` renders `page.md` as Markdown (relative image paths such as `images/x.png` resolve) or lazy-loads `page.tsx`; an unknown slug shows the 404 | One `.md` and one `.tsx` project both render; `/projects/nope` shows the 404; build output puts project page bodies in separate chunks | `✅` |
| R15.4 | Shared blocks `<ProjectPage>` (title, dates, tech, repo/demo links), `<Step title>`, `<Figure src alt caption>` and `<SiteLink to>` build `page.tsx`; `page.md` gets the same header and figure styling (D56) | A `page.tsx` using all four blocks renders; a `page.md` project shows the same header | `✅` |
| R15.5 | Every image needs alt text; an image referenced in `page.md` or `project.ts` that doesn't exist fails the build | A missing alt or a missing image file fails `npm run build` naming the file | `✅` |
| R15.6 | A project page sets its tab title `<project title> · <profile name>`, has no `noindex`, links back to `/#projects`, and focus lands on its heading on open (D58) | The tab shows the project title; the page head has no robots meta; the back link lands on Projects | `✅` |

### R16: Project previews `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R16.1 | On pointer devices from 640px up, hovering a project row fades in its preview image (200ms) at the mouse pointer, following it while over the row and kept inside the viewport; keyboard focus shows it beside the row; a project without a preview shows none | Hovering a row shows its preview at the pointer and it follows the mouse; Tab-focusing a row shows it beside the row; near the viewport edge it stays fully on screen; under reduced motion it appears without a fade | `✅` |
| R16.2 | Below 640px or on touch-only devices, each project row shows its preview as a small inline thumbnail (D59) | At 375px each row with a preview shows the thumbnail; no hover is needed | `✅` |

### R17: Site links `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R17.1 | In thoughts and `page.md`, a Markdown link to a site path (`/thoughts/<slug>`, `/projects/<slug>`, `/#<section>`) opens in the same tab with the page transition (D57) | Vitest: a rendered internal link is a router link with no `target`; clicking it plays the circle reveal | `✅` |
| R17.2 | A link to a full `https://` URL opens in a new tab with `rel="noreferrer"` and an SVG ↗ | Vitest: an external link has `target="_blank"`, `rel="noreferrer"` and the ↗ icon | `✅` |
| R17.3 | `<SiteLink to>` in `page.tsx` behaves exactly like R17.1 and R17.2 | Vitest covers `SiteLink` with an internal and an external `to` | `✅` |
| R17.4 | A site link to a thought, project or section that doesn't exist fails the check | A Markdown link to `/thoughts/nope` fails `npm run build`; a `<SiteLink to="/projects/nope">` fails `npm run check` | `✅` |

### R18: Project link previews `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| R18.1 | After `vite build`, a script writes `dist/projects/<slug>/index.html` per project with its own title, description, canonical, `og:url` and `og:image` (D63) | The built file for each project holds its own tags; LinkedIn Post Inspector shows the project's card for its URL | `✅` |
| R18.2 | The project's OG image is `images/og.png` when present (must be 1200×630), otherwise generated at build from an SVG template (project title, summary, name, URL, on sand in Newsreader) (D64) | A project with `og.png` uses it; a wrong-size `og.png` fails the build; a project without one gets a generated 1200×630 PNG | `✅` |
| R18.3 | The CloudFront Function rewrites `/projects/<slug>` to `/projects/<slug>/index.html`; other paths behave as before; the deploy guide says to re-paste it | Its Vitest test covers the project rewrite and the existing cases; `curl` on a production project URL returns that project's tags | `✅` |

## Stretch

- **S1: Dusk theme**: _Retired 2026-12-07: moved to R10._
- **S2: Audience variants**: a URL or build that shows a different subset/order of projects for a specific job application. _Why stretch:_ resume tailoring covers per-job targeting for now.
- **S3: GitHub contribution heatmap**: the stub feature carried over from `../portfolio`, placed between About and Projects. _Why stretch:_ needs a network fetch; not needed to show who Budhil is.
- **S4: Background warm-up on scroll**: the page colour shifts from morning sand to golden hour as you scroll (C3). _Why stretch:_ the M4 blobs already give the experiential touch.
- **S5: RSS feed for thoughts**: _Why stretch:_ few readers would subscribe at launch.
- **S6: Visit analytics**: cookieless visit counts on AWS (for example CloudFront's built-in reports or standard logs). _Why stretch:_ nice to know, not needed to launch.
- **S7: Interaction sounds**: soft click and tap sounds on links and buttons. _Why stretch:_ Budhil wants it later, after the visual refinement.
- **S8: Dark theme tokens**: _Retired 2026-12-17: moved to R10.5._
- **S9: Light by default**: _Retired 2026-12-17: moved to R10.6._
- **S10: Theme toggle**: _Retired 2026-12-17: moved to R10.7._
- **S11: Remembered theme**: _Retired 2026-12-17: moved to R10.8._
- **S12: Dark-theme contrast**: _Retired 2026-12-17: moved to N2.6._
- **S13: Click animation toggle**: The visitor can switch between click-anywhere animations (ring, sparkle, confetti, splash, stars, off). _Why stretch:_ Budhil added it after the O5 round; the site ships with ring (D19).
- **S14: Hidden achievements and easter eggs**: Hidden achievements and easter eggs a visitor can discover on the site. _Why stretch:_ Budhil added it after the O5 round as a later extra; not needed to launch.
- **S15: Comments on thoughts and projects**: visitors can comment on a thought or project page. _Why stretch:_ needs a backend and moderation; not for this phase.

## Ideas to consider / tasks for me to do

Budhil's own list: not requirements yet. An idea becomes a Stretch item or an R row only through `/amend`.

- Links to Budhil's Discord server.
- "Connect with me" embedded into the profile.
- Whole pages for the SPA (dive deeper, deep links), for example photos with descriptions of what each image means to Budhil, for the About ("who I am") or "where I'm from" section.

## Out-of-Scope

- **X1: Browser tests (Playwright/axe)**: Vitest only (D5); accessibility and visuals are checked by hand with Lighthouse.
- **X2: Headless CMS**: content lives in the repo (D4).
- **X3: Overview/splash page and project archive route**: the site is one main page plus thought pages (D3).
- **X4: Project images or cards**: _Retired 2026-12-17: replaced by R15 and R16 (project pages and previews)._
- **X5: Contact form**: contact is links only, so there is no backend or spam handling.
- **X6: Multiple languages**: English only; the audience reads English.
- **X7: Email at the domain**: Budhil already has a professional email.
- **X8: Staging environment**: one production environment keeps cost and setup low; `npm run preview` is the pre-release check.
- **X9: Sitemap**: thought pages must not be discovered (D39).
- **X10: Paid bot management**: WAF Bot Control starts at CloudFront's Business tier; the Free plan's basic protection plus robots.txt is enough.
- **X11: Uptime monitoring**: GitHub's failed-workflow email is enough (D41).
- **X12: Stale-tab chunk reload**: a tab left open across a deploy may fail to open a thought; accepted on a low-traffic site (D35).
- **X13: Per-thought link previews**: prerendering thought pages with their own tags conflicts with keeping them out of search (D39, D43).
- **X14: Release notes automation**: releases are rare; notes are written by hand.
- **X15: Infrastructure as code**: AWS resources are made by hand from the deploy guide (D32).
- **X16: Image lightbox or zoom**: project images show inline at page width; a lightbox adds weight for little gain.
- **X17: Search on thoughts and projects**: too little content to need it.

## Non-functional

### N1: Performance `🟡`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N1.1 | Main page loads fast on phones | Lighthouse mobile Performance ≥ 95 and LCP < 2.5s on production | `✅` |
| N1.2 | Initial JavaScript stays small | Initial JS ≤ 150 KB gzipped in the build report | `✅` |
| N1.3 | Blob loop doesn't jank scrolling | No long task over 50ms from the loop in a 10s scroll trace (Chrome Performance panel) | `✅` |
| N1.4 | The webfont doesn't hold up first paint: `font-display: swap` and the roman file preloaded | Preload tag present in the built `index.html`; N1.1's LCP stays under 2.5s | `✅` |
| N1.5 | Micro-animations change only `transform` and `opacity` and never toggle `backdrop-filter` | A 10s trace while clicking and scrolling shows no long task over 50ms | `✅` |
| N1.6 | Opening a thought or project feels as quick as a typical mobile site: page code is prefetched and the transition is shortened | On a phone (or Chrome mid-tier mobile throttling), the thought's heading is on screen within 300ms of the tap | `✅` |
| N1.7 | Project images stay light: each ≤ 300 KB, with width and height set and `loading="lazy"` below the fold | A check fails on any image over 300 KB; Lighthouse shows no CLS from project images | `✅` |
| N1.8 | Project pages load fast on phones, and project code stays out of the main bundle | Lighthouse mobile Performance ≥ 95 on a production project page; N1.2 still passes | `⬜` |

### N2: Accessibility `🟡`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N2.1 | Every text token passes WCAG AA on every background tone | Vitest contrast test: each text token ≥ 4.5:1 on `--bg-top`, `--bg-mid` and `--bg-bottom` | `✅` |
| N2.2 | Site meets WCAG 2.1 AA | Lighthouse Accessibility = 100 on the main page and a thought page | `✅` |
| N2.3 | Fully usable by keyboard | Tab reaches the skip link, every nav link, the mobile menu and every content link, with visible focus | `✅` |
| N2.4 | _Retired 2026-12-07: moved to S12._ | Vitest contrast test: each text token ≥ 4.5:1 on each dark-theme background token | `⬜` |
| N2.5 | After a page transition, keyboard focus lands on the new page's heading | After opening a thought, the next Tab starts inside the thought page | `✅` |
| N2.6 | Every dark-theme text token passes WCAG AA on every dark background tone | Vitest contrast test: each text token ≥ 4.5:1 on each dark-theme background token | `✅` |
| N2.7 | Accessibility holds in both themes and on project pages | Lighthouse Accessibility = 100 on the main page and a project page, in light and dark | `⬜` |
| N2.8 | The theme switch, menu icon and copy button each have an accessible name; the copy result is announced | Vitest: each has an accessible name; "Copied" sits in an `aria-live` region | `✅` |

### N3: Compatibility `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N3.1 | Works in the latest two versions of Chrome, Safari and Firefox, plus iOS Safari (Edge deferred) | Manual pass of the main page and a thought page in each; iOS Safari may be the Xcode simulator | `✅` |
| N3.2 | No horizontal scroll from 360px up | At 360px `document.documentElement.scrollWidth` equals the viewport width | `✅` |
| N3.3 | Glass header falls back to blur where SVG refraction isn't supported | In Safari and Firefox the pill renders blurred and readable | `✅` |

### N4: SEO and crawlers `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N4.1 | `index.html` carries a title, meta description, canonical URL and Open Graph tags with a 1200×630 OG card showing the name, the tagline ("Engineering Meaningful Digital Experiences"), the professional summary (`currentFocus`, about two lines), a drawn "Contact me" glass button and the URL; `og:description` is the same summary; thought pages set their own title in JavaScript | Lighthouse SEO ≥ 95 on the main page; LinkedIn Post Inspector shows the new card for the main URL; a thought page's tab shows its title | `✅` |
| N4.2 | The site has a favicon | `curl -I` on the favicon on production returns 200; the browser tab shows the BT icon | `✅` |
| N4.3 | robots.txt lets search engines crawl and tells known AI crawlers (GPTBot, ClaudeBot, CCBot, Google-Extended, PerplexityBot and similar) to stay out | Production `/robots.txt` has `Disallow: /` for each listed AI crawler and none for Googlebot or Bingbot | `✅` |
| N4.4 | Thought pages are kept out of search results by a robots `noindex` meta tag the thought page adds | On production, an open `/thoughts/<slug>` has `<meta name="robots" content="noindex">` in its head (devtools, or Search Console URL inspection); the main page has none | `✅` |

### N5: Maintainability `🟡`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N5.1 | Pure seams have unit tests | Vitest covers every `parseX`, the section registry, `blobPosition` and the contrast check | `✅` |
| N5.2 | README explains the three cheap changes | README has sections for adding a section, editing content and changing the theme | `✅` |
| N5.3 | README explains adding a project: the folder, `project.ts`, `page.md` or `page.tsx`, images, the optional `og.png`, and site links | Following it adds a project that renders, appears on the main page when featured, and passes `npm run check` | `⬜` |

### N6: Cost `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N6.1 | Running costs stay under $2/month apart from the domain fee, with an AWS Budget alert; CloudFront on the flat-rate Free plan, so traffic can't add charges | The distribution shows the Free plan; only the Route 53 domain, its hosted zone and S3 storage are billed; an AWS Budget alerts above $2/month | `✅` |

### N7: Security `✅`

| ID | Requirement | Acceptance criterion | Status |
|----|-------------|----------------------|--------|
| N7.1 | Every response carries CloudFront's managed security headers (HSTS, nosniff, frame sameorigin, referrer policy) | `curl -I` on production shows `strict-transport-security`, `x-content-type-options: nosniff`, `x-frame-options: SAMEORIGIN` and `referrer-policy` | `✅` |
| N7.2 | The bucket is private: Block Public Access on, readable only by the distribution's origin access control | Opening an object's S3 URL directly returns 403 | `✅` |
| N7.3 | The deploy role trusts only this repo's `v*` release tags and may only write the site bucket and invalidate the distribution; no AWS access keys exist for deploys | The role's trust policy names `repo:TimeBudhil@71571047/bt-repository@1487207396:ref:refs/tags/v*` (the repo's immutable OIDC subject); its permissions list only those actions and resources; the GitHub repo has no AWS key secrets | `✅` |

_Skipped areas:_ Reliability: a static host, with no failure modes of its own to design for; a bad release is rolled back by releasing a revert (R14.1). Scalability: static files from CloudFront. Data: no user data, auth or forms. Usability: covered by the layout and accessibility rows. Operability: a failed deploy shows up as GitHub's failed-workflow email (D41).

## Decisions

- **D1:** Fresh repo that ports `../portfolio`'s architecture (layers, section registry, content loaders, ESLint boundaries) and content, with the A8 UI built on top.
- **D2:** Stack is React 19 + Vite + TypeScript + Tailwind v4, built as a static SPA.
- **D3:** _Retired 2026-12-17: replaced by D54._
- **D4:** Content lives in the repo as TS files and Markdown/txt thoughts, validated with zod.
- **D5:** Tests are Vitest only; no browser tests.
- **D6:** All visual values are design tokens (CSS custom properties mapped into Tailwind `@theme`); a dark theme would be one more token block (S8).
- **D7:** Hosted on AWS: a private S3 bucket behind CloudFront (origin access control), TLS from ACM, domain and DNS in Route 53; canonical URL https://www.budhilthijm.com.
- **D8:** The main page shows only featured projects, in content order.
- **D9:** Under reduced motion the blobs freeze completely.
- **D10:** _Retired 2026-12-17: replaced by D53._
- **D11:** GitHub Actions runs `npm run check` on every PR; a `main` branch ruleset requires the `check` job with no bypass, so every change, phase branches included, reaches `main` through a PR; a deploy job on a published GitHub Release builds and publishes to S3 + CloudFront (D34).
- **D12:** Phase 01 tests run at pure-function seams, plus a few component render smoke tests (app, routes, rail, hero, site header); the rest of rendered behaviour is checked by a manual end-to-end pass after the build.
- **D13:** Section entries hold their component directly (eager on the main page); only thought pages are lazy-loaded.
- **D14:** The mobile menu's glass sheet is a native `<dialog>` opened with `showModal()`.
- **D15:** Typography is Newsreader, self-hosted, for all text; fallback `Georgia, serif`.
- **D16:** The light theme is the default; a header theme toggle switches to dark and is remembered per visitor; the OS colour-scheme setting is ignored.
- **D17:** Fonts, the content-block layout and micro-animations (and the dark palette, if S8 is promoted) are picked by prototype rounds in `../prototypes` before their requirement rows are written.
- **D18:** Content-block layout (O4) is K4: the rail layout on a solid sand band (`--bg-top` at 50% opacity, edges faded outside the text) that holds all text from the hero to Contact; blobs show only in the margins. Liquid glass stays on the header pill and the Contact me button only (tint white 0.2, body colour 1, blur 4px). Contact me scrolls to the Contact section. Contact links hover with the glass's colour (blurred, boosted backdrop plus white at the tint strength), fading in over 200ms.
- **D19:** Micro-animations (O5): hover nudges an arrow on thought and contact links; links and buttons get a ripple on press; sections don't animate in; the active nav item has a dot that slides between items; a thin ring expands and fades wherever the visitor clicks; pressing a thought row sinks it 4px and scales it to 0.98; opening a thought reveals it in a circle growing from the upper left, and going back spills terracotta `#f07533` from the upper left, then reveals home. Thought titles show no leftover highlight after a click. Under reduced motion everything is off or instant except colour fades.
- **D20:** Background motion is the updraft: 10 blobs at 50% size rise up the page and loop, scroll down speeds them, scroll up reverses them; it replaces M4's float and scroll travel.
- **D21:** Merge mode: by hand
- **D22:** Phase 02 tests run at pure-function seams (updraft step, header show/hide rule, glass bend map, transition cover radius) plus render smoke tests (contact items, Contact me button, focus after a page transition, font preload tag); looks and motion are checked by a manual pass.
- **D23:** The circle reveal and terracotta spill use the Web Animations API (`clip-path` via `element.animate()`), ported from the AN5 prototype.
- **D24:** Newsreader's Latin variable woff2 files (roman and italic) are committed under `public/` at a fixed path and preloaded from `index.html`.
- **D25:** One shared liquid-glass component serves the header pill, the mobile glass sheet and the Contact me button.
- **D26:** Going back from a thought moves keyboard focus to the Thoughts section; opening a thought moves it to the thought's heading.
- **D27:** Page transitions play on in-app navigation and browser Back/Forward between the main page and a thought or project, on pointer (non-touch) devices only; not on touch devices, first load, refresh or the 404.
- **D28:** Contact logos are inline Simple Icons SVG paths in the contact feature, coloured by `--ink-strong`; no icon dependency.
- **D29:** The band is a shared component used on the main page only; thought pages and the 404 have no band.
- **D30:** budhilthijm.com isn't registered yet; phase 03 registers it in Route 53, which also creates its hosted zone.
- **D31:** The deploy job signs in to AWS with a GitHub OIDC role scoped to this repo's `v*` release tags, the site bucket and the distribution; no long-lived access keys.
- **D32:** AWS resources (bucket, distribution, certificate, DNS records, OIDC role, budget) are created by hand in the AWS console from the deploy guide, `docs/DEPLOY.md`, which is gitignored; no infrastructure-as-code.
- **D33:** A CloudFront viewer-request function rewrites extensionless paths to `/index.html` (R9.5), so missing assets still return a real 404, and redirects the apex domain to www (R9.4).
- **D34:** Production deploys run on `release: published` for a semver tag `vX.Y.Z` (v1.0.0 at launch); the workflow fails unless the tagged commit is on `main`; a redeploy is a re-run of that release's workflow run.
- **D35:** The deploy sync deletes files no longer in the build; a tab left open across a deploy may fail to load an old chunk, and that's accepted.
- **D36:** Cache-Control is set per upload group: hashed `/assets/*` `max-age=31536000, immutable`; `index.html` `no-cache`; `/fonts/*` `max-age=604800`; every deploy invalidates `/*`.
- **D37:** The bucket policy also grants the distribution's origin access control `s3:ListBucket`, so S3 answers 404 for a missing file.
- **D38:** The distribution uses CloudFront's flat-rate Free plan ($0, no overage charges, basic WAF and DDoS protection).
- **D39:** robots.txt allows search engines and disallows known AI crawlers; a thought page adds `<meta name="robots" content="noindex">` in JavaScript and removes it on leaving, since the CloudFront Free plan only offers managed response headers policies; no sitemap.
- **D40:** CloudFront's managed SecurityHeadersPolicy is attached to the default cache behaviour, the only one.
- **D41:** A failed deploy is reported only by GitHub's failed-workflow email; no uptime monitoring.
- **D42:** The bucket lives in `us-east-1` (where CloudFront's ACM certificate must be); the role ARN, bucket name and distribution ID are GitHub repo secrets, not variables; the deploy job runs `npm run build` only, since `main` already passed `check`.
- **D43:** _Retired 2026-12-17: replaced by D63._
- **D44:** The CloudFront Function's source is one committed JS file written for the CloudFront Functions runtime, with a Vitest test of its handler; the deploy guide says to paste it into the console.
- **D45:** The deploy job uploads hashed `/assets` and `/fonts` first, then `index.html` and the other root files, and deletes stale files last.
- **D46:** _Retired 2026-12-17: replaced by D63._
- **D47:** A thought page's tab title is `<thought title> · <profile name>`; leaving it restores the profile title.
- **D48:** The favicon is `favicon.svg` (BT monogram on sand) plus a 180×180 `apple-touch-icon.png`.
- **D49:** The OG card is made from a committed SVG source (name and tagline in Newsreader on sand), converted once to PNG with an npx tool; no new dependency.
- **D50:** Deploys run from a separate `deploy.yml` with inline steps: `aws-actions/configure-aws-credentials` for OIDC and the runner's AWS CLI.
- **D51:** Phase 03 tasks land `🔵` while Budhil troubleshoots the deployment by hand; the automated tests and the verification pass (release, curl checklist, Lighthouse) are one final task run after the site is live, started only after Budhil confirms.
- **D52:** Only one deploy runs at a time (a second release waits); root files other than `index.html` (robots.txt, favicons, OG card) are uploaded with `no-cache`.
- **D53:** Below 640px the header pill collapses to BT, the theme switch and a menu icon opening a glass sheet.
- **D54:** Pages are one main page, `/thoughts/:slug`, `/projects/:slug` and a 404.
- **D55:** Each project is a folder `src/content/projects/<slug>/` with a typed `project.ts` for its metadata, exactly one of `page.md` or `page.tsx`, and `images/`; the central `projects.ts` goes away.
- **D56:** `page.tsx` is built from shared blocks (`ProjectPage`, `Step`, `Figure`, `SiteLink`), is lazy-loaded and receives the parsed project.
- **D57:** Site links are plain Markdown links in thoughts and `page.md` and `<SiteLink to>` in TSX: site paths stay in the tab with the transition, full URLs open a new tab with ↗, and a link to a missing page fails the check.
- **D58:** Project pages are indexable (no `noindex`); only thought pages stay out of search (D39).
- **D59:** The project preview shows on hover at the mouse pointer (following it) and on keyboard focus beside the row, for pointer devices from 640px up, and as a small inline thumbnail below 640px or on touch-only devices.
- **D60:** One prototype round in `../prototypes` picks the dark palette (O3), the font and the larger text sizes (O6), and whether the glass sheet gets a more solid fill (O7), before the rows they block are built.
- **D61:** The Contact email is a copy button with a copy icon, never a `mailto:` link.
- **D62:** Arrows and icons are inline SVGs, never text glyphs.
- **D63:** The main page and thought pages keep the site-wide OG card and tags in `index.html`; a post-build script writes `/projects/<slug>/index.html` per project with its own title, description, canonical and OG tags, served through the CloudFront Function rewrite; no full prerendering.
- **D64:** A project's OG image is its `images/og.png` when present, otherwise generated at build from an SVG template with `@resvg/resvg-js` (a dev dependency).
- **D65:** The dark theme is palette P1a "dusk": the G2 twilight page (`--bg-top` #121a33, `--bg-mid` #1f2147, `--bg-bottom` #3b2547), the shipped updraft blobs recoloured rose #ff7aa8, peach #ffb89a, violet #a78bfa and #5b2a8a at opacity 0.42 with a screen blend, accent #f7c9b0, decor #e07aa0, spill #c0518f, glass tint #4a3a7a; the full token block is in the prototype's `src/prototype/styles/palettes.css` (P1a plus the shared dark block). No backdrop component.
- **D66:** Newsreader stays; text sizes go up one step (×1.067): name 4.25rem, tagline 1.3125rem, title and body 1.1875rem, project title 1.3125rem, row 1.0625rem, meta and label 0.9375rem, contact-me 1rem; the rail's section labels go 4 steps over the label size (1.1875rem).
- **D67:** In the dark theme only, the mobile menu sheet, the header pill and the Contact me button use a frosted fill instead of the refracting liquid glass: `--bg-top` at 85% over a 28px backdrop blur (saturate 1.2), a 1px `--rule` border, no refraction or rim layers; in the light theme they keep the liquid glass (D25). The sheet keeps its 28px radius, the pill and button stay pill-shaped.
- **D68:** Phase 04 tests run at pure-function and loader seams, the repo-level `tests/` scans and content/build-output checks, and render smoke tests (theme switch, copy button, SiteLink, menu icon, a Markdown and a TSX project page); looks, motion, Lighthouse, LinkedIn Post Inspector and curl are Budhil's manual pass.
- **D69:** The shared glass component (D25) gains a frosted mode (D67); the header pill, the Contact me button and the glass sheet use liquid glass in the light theme and the frosted mode in the dark theme, switching with the theme.
- **D70:** The theme choice is stored in `localStorage` under `theme`; an inline script in `index.html` sets `data-theme` before first paint, and blocked storage falls back to light.
- **D71:** Once the main page settles, the thought page chunk and each featured project's page chunk are prefetched in idle time; the circle reveal and the spill shorten to about 300ms.
- **D72:** A `SiteLink`'s `to` must be a string literal; a Vitest scan checks every one in `page.tsx` files against the thought slugs, project slugs and section ids.
- **D73:** A Vite plugin reads each project image's width and height at build with `image-size` (a dev dependency), passes them to `Figure` and Markdown images, and fails on an image over 300 KB.
- **D74:** Newsreader's Latin TTF is committed for build-time use; one resvg script renders the project OG cards and regenerates the main OG card from its SVG source, replacing D49's one-off conversion.

## Open Questions

_None._
