# Phase 01: Local deployment

_Written 2026-12-07 · closes R1, R2, R3, R4, R5, R6, R7, R8, R9.1, R9.2 · checks N1.2, N1.3, N2.1, N2.2, N2.3, N3.1, N3.2, N3.3, N5.1, N5.2 · decisions D1, D2, D3, D4, D5, D6, D8, D9, D10, D11, D12, D13, D14, D15 · blocked by: none · status `✅`_

## Problem Statement

bt-portfolio has a confirmed visual identity (A8) but no code. The first portfolio has a sound modular architecture but the wrong look, routes and components. Nothing can be launched until the A8 site exists, runs locally and passes its checks.

## Solution

A fresh React 19 + Vite + TypeScript + Tailwind v4 repo (D2) that ports `../portfolio`'s layers, section registry, content loaders, lint boundaries and placeholder content (D1), and builds the A8 main page on them: the glass header pill, the rail, the five sections, the hero, the drifting blobs and the grain overlay, all styled through tokens (D6). Thoughts get their own lazy pages and unknown URLs a 404 (D3). `npm run check` gates everything, locally and in a GitHub Actions workflow on every PR (D11). The phase ends with `npm run build && npm run preview` serving the whole site locally.

## User Stories

1. As Budhil, I want a feature that imports another feature to fail lint, so that features stay independent (R1.1).
2. As Budhil, I want a feature that imports the app layer, or a shared layer that imports a feature or the app layer, to fail lint, so that imports only flow shared → features → app (R1.1).
3. As Budhil, I want a new folder in `src/features/` to be covered by the boundary rules without editing the ESLint config, so that adding a feature can't silently skip them (R1.2).
4. As Budhil, I want PascalCase file names and barrel `index.ts` files inside features to fail lint, and cross-folder imports to use `@/`, so that the codebase stays uniform (R1.3).
5. As Budhil, I want one ordered section registry to decide which sections render, in what order, with which anchors and nav labels, so that reordering is a one-line change (R2.1).
6. As Budhil, I want `hidden: true` on a section entry to remove both the section and its nav link, so that I can park a section without deleting it (R2.2).
7. As Budhil, I want a section with no content (e.g. no endorsements) to drop out of the page and the nav by itself, so that empty headings never show (R2.3).
8. As Budhil, I want the README to walk through adding a section (feature folder, entry file, one line in the registry), so that I can extend the site later without rereading the code (R2.4, N5.2).
9. As Budhil, I want every feature to read its content through one content loader, with a pure parse step and a cached getter, so that content handling is the same everywhere and testable (R3.1).
10. As Budhil, I want invalid content to fail `npm run dev` and `npm run build` with the file and every bad field named, so that a typo never reaches the live site (R3.2).
11. As Budhil, I want thoughts discovered from `YYYY-MM-DD-slug.md`/`.txt` files, and a misnamed file or a thought with no title to fail the build naming the file, so that adding a thought is just dropping a file in (R3.3).
12. As a visitor, I want the browser tab title and meta description to show Budhil's name and tagline, taken from the profile, so that the tab and search results identify the site (R3.4).
13. As Budhil, I want every colour, type size and spacing value to be a token, and a check that fails on any colour literal outside the tokens file, so that swapping the palette never means hunting through components (R4.1).
14. As Budhil, I want an alternate theme to be one token block under `[data-theme=…]`, so that a later dusk theme (S1) needs no component edits (R4.2).
15. As a visitor, I want a sticky glass header pill whose links scroll to each section, so that I can jump around the main page (R5.1).
16. As a visitor, I want the header to highlight the section I'm reading, so that I know where I am (R5.2).
17. As a visitor on a laptop, I want each section label to stay pinned on the left while its content scrolls; on a phone, I want the label stacked above the content, so that the rail reads well at any width (R5.3).
18. As a visitor, I want the hero to show Budhil's name, tagline and current-focus status line, so that I know who this is in seconds (R5.4).
19. As a visitor on a phone, I want the pill to show BT and a menu button that opens the links in a glass sheet, closes on Esc or on picking a link, and then scrolls to that section, so that navigation fits a 375px screen (R5.5, D10, D14).
20. As a visitor, I want About to show the bio paragraphs and a Languages / Frameworks / Tools list, so that I see Budhil's background and skills at a glance (R6.1).
21. As a visitor, I want Projects to list only the featured projects, in content order, each with a title linking to its demo (or its repo when there's no demo) with ↗, its period, summary and tech list, so that I see the best work first (R6.2, D8).
22. As a visitor, I want an ongoing project's period to read "YYYY-MM – now", so that current work is obvious (R6.2).
23. As a visitor, I want Kind words to show each endorsement as a quote with "— Name, Role", or "— Name" when there's no role, so that the quotes read naturally (R6.3).
24. As a visitor, I want Thoughts to list every thought newest first, with its date, and each title to open that thought's page, so that I can read Budhil's notes (R6.4).
25. As a visitor, I want Contact to be one sentence with email, LinkedIn and GitHub links, with any blank link left out cleanly, so that I can reach Budhil without a form (R6.5).
26. As a visitor following a link like `/#contact`, I want to land on that section on first load, including from a thought page's header, so that shared links work (R7.1).
27. As a visitor, I want `/thoughts/:slug` to render a `.md` thought as Markdown and a `.txt` thought as paragraphs, with a link back to `/#thoughts`, so that I can read and return (R7.2).
28. As a visitor who mistypes a URL or follows a dead thought link, I want a 404 page with a link home, so that I'm never stuck (R7.3).
29. As a visitor, I want thought bodies kept out of the main page's bundle, so that the landing page stays light (R7.4, N1.2).
30. As a visitor, I want four blobs to drift gently on their own and travel across the page as I scroll, without stuttering the scroll, so that the page feels alive but calm (R8.1, N1.3).
31. As a visitor with reduced motion turned on, I want the blobs completely still and anchor jumps instant, so that nothing moves unless I scroll the text (R8.2, D9).
32. As a visitor, I want the grain overlay above the blobs never to block clicks or text selection (R8.3).
33. As Budhil, I want one `npm run check` that runs lint, typecheck, Prettier, Vitest and the content check and fails on any of them, so that one command tells me the repo is healthy (R9.1).
34. As Budhil, I want GitHub Actions to run `npm run check` on every PR and block merging when it fails, so that only green changes reach `main` (R9.2, D11).
35. As any visitor, I want every text colour to pass 4.5:1 contrast on every background tone (N2.1).
36. As a keyboard user, I want to reach the skip link, every nav link, the mobile menu and every content link with Tab, with a visible focus ring (N2.3).
37. As a visitor on Safari or Firefox, I want the glass header to fall back to a readable blur where SVG refraction isn't supported (N3.3).
38. As a visitor on a 360px phone, I want no horizontal scroll anywhere (N3.2).

## Implementation Decisions

- **Starting point:** port, don't copy (D1). Kept from `../portfolio`: the layer layout and import rules (lint zones derived from the folders in `src/features/`), the section entry and registry, the `parseX`/`getX` loader shape with the shared `parseContent` error format, the shared image and slug schemas, the thought-file discovery and build-time check plugin, profile-driven title and meta description, the content files, and the scripts and Prettier/ESLint setup. Replaced: the Overview/splash routes, the separate projects archive and thoughts list routes (D3, X3), shadcn cards and the Radix sheet (X4, D14), the theme toggle (dark mode is S1), and the thought-count virtual module (only Overview used it). Added: tokens, the glass header pill, the rail layout, blob motion and the grain overlay, ported from the A8 and M4 prototypes and the shared glass header.
- **Stack:** React 19, Vite, TypeScript, Tailwind v4, react-router for the three route kinds, react-markdown for `.md` thoughts, zod for content schemas (D2, D4). Node 22.18+, as in `../portfolio`.
- **Routes:** `/` is the main page with every visible section; `/thoughts/:slug` is a lazy route chunk and the 404 is eager (D3, D13, R7.4). The header is shared by all routes; off the main page its links point to `/#<id>`.
- **Section registry:** a section entry holds its id, label, its component directly and an optional `hidden` flag (D13). Visible sections and nav items are derived from the registry by pure selectors, so the page, the nav and the active-section observer all read one list. A section whose content loader returns nothing is left out by the same selector (R2.3). The Overview `teaser` field is dropped with Overview.
- **Content:** placeholder content from `../portfolio` is ported as is; real content is O2 and doesn't block this phase. Projects keep `featured`; the Projects section shows featured ones in content order (D8). Project periods and the demo-else-repo link are pure helpers.
- **Tokens:** all VISUAL-IDENTITY values (background gradient stops, blob colours, ink tones, accent, rule, type scale, section spacing, rail width) are CSS custom properties in one tokens file, mapped into Tailwind `@theme`; components use only token-backed utilities (D6). The default theme sits on `:root`; an alternate theme is a `[data-theme=…]` block overriding the same tokens (R4.2). Headings use the system sans stack (D15); O1 (serif headings) would change only the font token.
- **Glass header pill:** the prototypes' glass component in its dark tone, as a shared component. The active link is set by an IntersectionObserver over the section ids (R5.2). Below 768px it shows BT and a menu button that opens a native `<dialog>` via `showModal()`, styled as glass (D10, D14); picking a link closes the dialog, then scrolls.
- **Background motion:** one `requestAnimationFrame` loop writes `transform` on four absolutely positioned blob elements; no React state changes per frame (R8.1). Each blob's position is a pure function of time and eased, smoothed scroll progress, taken from the M4 prototype. Under `prefers-reduced-motion: reduce` the loop doesn't start, blobs sit at their start positions, and smooth scroll is off (D9). The grain overlay sits above the blobs with `pointer-events: none`.
- **Checks:** `npm run check` runs ESLint, `tsc -b`, Prettier check, Vitest and the content check, and exits non-zero on any failure (R9.1). A GitHub Actions workflow runs it on every pull request (D11); a `main` branch ruleset requires the `check` job with no bypass, so every change, phase branches included, reaches `main` through a PR.

## Testing Decisions

- **Seam:** pure functions (D5, D12): content `parseX` functions and `parseContent`, the registry selectors (visible sections, nav items), the project period and link helpers, the contact link builder, `blobPosition(t, p)` and its easing, the contrast calculation over token pairs, a scan of `src/` for colour literals, the raw-length scan (`tests/length-scan.ts`: rem/px/vw lengths and bare arbitrary values outside the tokens file), and the content-check test (`tests/check-content.test.ts`: a loader for every file in `src/content`). A few component render smoke tests (app, routes, rail, hero, site header) check markup; the rest of rendered behaviour (layout, scroll, glass, motion, dialog) isn't unit-tested; Budhil runs an end-to-end pass by hand after the build.
- **Fixtures:** small inline raw-content objects per feature (valid, missing field, bad URL, empty list); a set of thought filenames and file texts (valid `.md` with frontmatter, `.md` with `#` title, `.txt`, bad name, no title); a throwaway registry list with a hidden and an empty-content entry; the token values read from the tokens file.
- **Checks:**
  - R1.1, R1.2, R1.3: a lint fixture with a cross-feature import, a feature→app import, a PascalCase file and a feature `index.ts` each fails `npm run lint`; a new feature folder is caught with no config edit.
  - R2.1: reordering the registry list reorders the selector's sections and nav items identically.
  - R2.2: a hidden entry is absent from both selector outputs.
  - R2.3: an entry whose content is empty is absent from both outputs.
  - R2.4: by hand, following the README adds a stub section that renders and shows in the nav.
  - R3.1: each feature's `parseX` accepts its valid fixture and returns it typed and ordered.
  - R3.2: `parseContent` throws a message naming the file and each bad field path; a bad content fixture fails `npm run build`.
  - R3.3: bad thought filenames and a missing title throw naming the file; `npm run build` fails on one.
  - R3.4: the title and meta description built from a profile fixture equal `<name>` and `<name>: <tagline>`.
  - R4.1: the colour-literal scan finds none outside the tokens file.
  - R4.2: by hand, a test `[data-theme]` block recolours the page.
  - R5.1–R5.5, R6.1, R6.3, R7.1–R7.3, R8.2, R8.3: by hand in the end-to-end pass at 1280px and 375px.
  - R6.2: the featured selector drops non-featured projects and keeps content order; the link helper falls back to the repo; the period helper renders "– now" for an ongoing project.
  - R6.4: thoughts come out newest first.
  - R6.5: the contact link builder omits a blank GitHub or LinkedIn value.
  - R7.4: the build output has thought bodies in a separate chunk from the main page.
  - R8.1: `blobPosition` is deterministic for given `t` and `p`, stays within its ranges, and scrolling back reverses travel.
  - R9.1: `npm run check` exits non-zero when one test fails.
  - R9.2: a PR with a failing test shows a failed check.
  - N1.2: initial JS ≤ 150 KB gzipped in the build report.
  - N1.3: no long task over 50ms from the loop in a 10s scroll trace (by hand).
  - N2.1: every text token ≥ 4.5:1 on all three background tones.
  - N2.2, N2.3, N3.1, N3.2, N3.3: by hand, Lighthouse Accessibility = 100 on the preview build, keyboard pass, browser pass, 360px width check, Safari/Firefox glass fallback.
  - N5.1: Vitest covers every `parseX`, the registry selectors, `blobPosition` and the contrast check.
  - N5.2: the README has sections for adding a section, editing content and changing the theme.
- **Acceptance for the phase:** `npm run check` passes, and `npm run build && npm run preview` serves the full site locally with every section, working `/#section` and `/thoughts/:slug` deep links, and Lighthouse Accessibility = 100.
- **Prior art:** none in this repo. `../portfolio` has the loader, `parseContent` and thought-check code to port but no unit tests; `../prototypes` has the A8 page, the M4 blob loop and the glass header as reference builds.

## Out of Scope

- Vercel deploys, the domain, redirects and the SPA rewrite: phase 02 (R9.3, R9.4, R9.5).
- Lighthouse Performance and SEO on production: phase 02 (N1.1, N4.1).
- Real content replacing the placeholders: O2.
- Dusk theme (S1), audience variants (S2), GitHub heatmap (S3), background warm-up (S4), RSS (S5), analytics (S6).
- Browser tests (X1), CMS (X2), Overview and archive routes (X3), project images or cards (X4), contact form (X5).

## Further Notes

- bt-portfolio isn't a git repository yet; the repo needs creating (and pushing to GitHub for R9.2) at the start of the phase.
- VISUAL-IDENTITY.md is the source for every token value and component spec; the A8 and M4 prototype files are the reference builds.
- O1 (sans vs serif headings) can be settled any time during the phase; it touches only the heading font token.
