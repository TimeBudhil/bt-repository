# Phase 04: v1.1.0: Project pages and dark mode

_Written 2026-12-17 · closes R5.5, R6.2, R6.6, R8.5, R10.5, R10.6, R10.7, R10.8, R11.3, R12.2, R12.3, R13.6, R13.8, R15, R16, R17, R18 · checks N1.6, N1.7, N1.8, N2.6, N2.7, N2.8, N4.1, N5.3 · decisions D4, D6, D8, D9, D12, D14, D15, D16, D19, D20, D22, D23, D24, D25, D26, D27, D29, D34, D44, D47, D49, D53, D54, D55, D56, D57, D58, D59, D61, D62, D63, D64, D65, D66, D67, D68, D69, D70, D71, D72, D73, D74 · blocked by: 03 · status `✅`_




## Problem Statement

v1.0.0 is live, but a project is only a row on the main page: there is nowhere to show how it was built, and a shared project link previews as the site-wide card. The site has one light theme, so a visitor reading at night has no dark option. On phones the menu is a text button, its liquid-glass sheet is hard to read over the moving blobs, and text is on the small side. Blobs pop in at full strength at the bottom edge, the email item opens a mail client, arrows can render as emoji on iOS, and opening a thought feels slow on mobile.

## Solution

Each project gets its own folder and project page at `/projects/:slug`, written in Markdown or TSX from shared page blocks, with its own link preview card, a hover preview (or thumbnail on phones) on the main page, and site links between thoughts and projects. A theme switch in the header pill flips to the P1a dusk dark theme, remembered per visitor and applied before paint. The header pill, Contact me button and glass sheet take the frosted fill in dark and keep the liquid glass in light; text grows one step and section labels four. Blobs fade in, the email becomes a copy button, every arrow and icon is an SVG, and page transitions get prefetching and a ~300ms timing. The phase ends with release `v1.1.0`.

## User Stories

1. As a visitor on a phone below 640px, I want the header pill to show BT, the theme switch and a menu icon, so that the bar fits and stays usable (R5.5).
2. As a visitor, I want the menu icon to show a hamburger, turn into ✕ while the sheet is open, and have an accessible name, so that I know what it does (R5.5, N2.8).
3. As a visitor at 375px, I want tapping a link in the glass sheet to close it and scroll to that section, so that navigation feels direct (R5.5).
4. As a visitor at 640px or wider, I want the nav links in the pill and no menu icon (R5.5).
5. As a visitor, I want each featured project's title to link to its project page, so that I can read more (R6.2).
6. As a visitor, I want a project's repo and demo, when it has them, as small ↗ links in its row, and no ↗ when it has none (R6.2).
7. As a visitor, I want projects still listed featured-only, in content order, with period, summary and tech list as before (R6.2, D8).
8. As a visitor, I want clicking the email item to copy the address and swap its copy icon for a checkmark for 2s, with the button keeping its size, so that I don't get thrown into a mail app (R6.6, D61).
9. As a screen-reader user, I want "Copied" announced, and the copy button to have an accessible name (R6.6, N2.8).
10. As a visitor whose browser blocks the clipboard, I want the address selected instead, so that I can copy it myself (R6.6).
11. As a visitor, I want blobs to fade in from nothing over about 1.5s, on load and every time one re-enters from below, so that none pops in (R8.5).
12. As a visitor with reduced motion on, I want the blobs frozen as before (D9).
13. As a visitor, I want a theme switch (sun/moon icon) at the right end of the header pill on every page and width, so that I can choose dark (R10.7).
14. As a keyboard user, I want the theme switch operable with Enter and Space, with `aria-pressed` matching the theme (R10.7, N2.8).
15. As a first-time visitor whose OS is set to dark, I want the site to open light, so that the designed default shows first (R10.6, D16).
16. As a returning visitor who chose dark, I want a reload to render dark with no flash of light (R10.8, D70).
17. As a visitor whose browser blocks storage, I want the site to work and fall back to light (D70).
18. As a visitor in the dark theme, I want every page recoloured, blobs, band, frosted surfaces and spill included, in the P1a dusk palette (R10.5, D65).
19. As a visitor in the dark theme, I want every text colour readable on every background tone (N2.6).
20. As a reader, I want body text and section labels one step larger and section labels four steps over the label size, in Newsreader, so that the site is easier to read (R11.3, D66).
21. As a visitor at 375px, I want the larger name and text to wrap without overflowing (R11.3, N3.2).
22. As a visitor, I want the header pill and Contact me button in the liquid glass in light and the frosted fill in dark, readable over the blobs in every browser (R12.2, D67).
23. As a visitor resizing the window, I want the pill to ease to its new size with its fill following, instantly under reduced motion (R12.2).
24. As a visitor, I want the Contact me button in the theme's glass, with no arrow, scrolling smoothly to Contact and lifting 2px on hover (R12.3).
25. As a phone visitor, I want the glass sheet in the same glass as the pill (liquid in light, frosted in dark), with its links readable over the blobs (R5.5, D67).
26. As a desktop visitor, I want opening a project to reveal it in the circle from the upper left, and going back to spill and reveal the main page at Projects; as a phone visitor, I want pages to switch instantly with no transition (R13.6, D27, F2.2, F2.5).
27. As a phone visitor, I want a thought or project heading on screen within 300ms of my tap (N1.6, D71).
28. As a visitor on iOS, I want arrows and icons drawn as line icons, never emoji (R13.8, D62).
29. As Budhil, I want each project in its own folder with a typed `project.ts`, so that adding one is self-contained (R15.1, D55, F3.1, F3.2).
30. As Budhil, I want a bad `project.ts` to fail the build naming the folder and field (R15.1).
31. As Budhil, I want the three current projects moved into folders and the main page to list the same three (R15.1).
32. As Budhil, I want a folder with neither or both of `page.md` and `page.tsx` to fail the build naming the folder (R15.2, F3.3).
33. As a visitor, I want `/projects/:slug` to render the project's Markdown page with its images, or its TSX page (R15.3, F2.3).
34. As a visitor, I want an unknown project slug to show the 404 (R15.3).
35. As Budhil, I want TSX pages built from `ProjectPage`, `Step`, `Figure` and `SiteLink`, and Markdown pages to get the same header and figure styling (R15.4, D56).
36. As Budhil, I want a missing alt text or a missing image file to fail the build naming the file (R15.5, F3.4).
37. As a visitor, I want a project page's tab to read `<project title> · <profile name>`, a back link to Projects, and focus on its heading when it opens (R15.6, D47, D26).
38. As Budhil, I want project pages indexable by search engines (R15.6, D58).
39. As a pointer visitor at 640px or wider, I want hovering a project row to fade in its preview at my mouse pointer in 200ms and follow it, keyboard focus to show it beside the row, and no preview for a project without one (R16.1, D59).
40. As a visitor with reduced motion, I want the preview to appear without a fade (R16.1).
41. As a phone or touch visitor, I want each row with a preview to show a small inline thumbnail (R16.2, D59).
42. As a reader, I want a Markdown link to a thought, project or section to stay in the tab with the page transition (R17.1, D57, F2.4).
43. As a reader, I want a full `https://` link to open in a new tab with an SVG ↗ (R17.2).
44. As Budhil, I want `<SiteLink to>` to behave exactly like Markdown site links (R17.3).
45. As Budhil, I want a site link to a missing thought, project or section to fail the check (R17.4, D72).
46. As someone sharing a project URL, I want its own title, description and card in the preview (R18.1, D63).
47. As Budhil, I want a project's `og.png` used when present and wrong sizes rejected, else a card generated (R18.2, D64, D74).
48. As a visitor on a production project URL, I want CloudFront to serve that project's HTML with its tags, and other paths to behave as before (R18.3, D44).
49. As a visitor, I want project images light and stable: each ≤ 300 KB, sized, lazy below the fold (N1.7, D73).
50. As a phone visitor, I want project pages to load fast, with project code out of the main bundle (N1.8).
51. As any visitor, I want full accessibility in both themes and on project pages (N2.7).
52. As someone sharing the main URL, I want the refreshed OG card with the tagline, summary and Contact me button (N4.1, D74).
53. As Budhil, I want the README to explain adding a project end to end (N5.3, F3.5).
54. As Budhil, I want this shipped as release `v1.1.0` (D34, F1.2).

## Implementation Decisions

- **Mobile header (R5.5):** the existing `<dialog>` sheet (D14) stays; the "Menu" text becomes an SVG hamburger/✕ icon button with an accessible name, and the theme switch sits beside it below 640px (D53).
- **Projects row (R6.2):** the title becomes a router link to `/projects/<slug>`; repo and demo become small SVG ↗ links (D62).
- **Copy button (R6.6):** the email item becomes a button (D61) using the Clipboard API, swapping the copy icon for an SVG checkmark for 2s with the handle and width unchanged, "Copied" in a visually hidden `aria-live` region, and a selection fallback on rejection.
- **Blob fade (R8.5):** the updraft's pure blob function gains an opacity ramp from 0 to full over the first ~1.5s of each lap, so a re-entry starts at 0 too; reduced motion keeps its frozen frame (D9, D20).
- **Dark theme (R10.5, D6, D65):** one `[data-theme='dark']` block in the tokens file holds the P1a values, including the blob screen blend as a token (`normal` in light), the nav hover/active, contact hover, band, grain, spill and glass tokens. Components don't change for it. Source of the values: the prototype `../prototypes/d60-dark-type-glass`, P1a plus its shared dark block.
- **Theme switch and persistence (R10.6–R10.8, D16, D70):** the switch lives at the right end of the header pill, writes `localStorage['theme']` and flips `data-theme` on `<html>`. An inline script in `index.html` applies a stored `dark` before first paint; with nothing stored, or storage blocked, the page is light whatever the OS says.
- **Type sizes (R11.3, D66):** the `--text-*` tokens take D66's values; the section label gets its own token at 4 steps over the label size; Newsreader and its preload (D15, D24) stay.
- **Frosted fill (R12.2, R12.3, D25, D67, D69):** the shared glass component gains a frosted mode (`--bg-top` at 85% over a 28px blur, saturate 1.2, 1px `--rule` border, no refraction or rim) used by the header pill, the Contact me button and the glass sheet in the dark theme; in the light theme they keep the liquid glass, switching with the theme. The pill's resize easing stays. The Contact me button loses its arrow.
- **Transitions (R13.6, D23, D26, D27, D71):** the transition kind extends to main page ↔ project page; going back from a project lands on Projects. On touch devices (coarse pointer, no hover) no page transition plays: the page switches instantly, with the same focus and scroll landing (D27). The spill uses the `--spill` token, so it follows the theme. The circle reveal and spill shorten to about 300ms, and once the main page settles, the thought chunk and each featured project's page chunk are prefetched in idle time.
- **SVG glyphs (R13.8, D62):** every `↗` and `→`, including the CSS hover-nudge pseudo-element arrows, becomes an inline SVG in the component; the nudge animation keeps its transform-only motion (D19).
- **Project folders (R15.1, R15.2, D4, D55):** a projects loader discovers folders with `import.meta.glob`, validates each `project.ts` with zod and enforces exactly one page file; the content check (which already runs every loader in `npm run check` and `npm run build`) gets the new loader in place of the old `projects.ts` one, so errors name the folder and field.
- **Project page (R15.3–R15.6, D29, D47, D54, D56, D58):** `/projects/:slug` renders `page.md` through the existing Markdown renderer with relative images resolved from the folder, or lazy-loads `page.tsx`, passing it the parsed project. `ProjectPage` draws the shared header for both. Like thought pages, it has no band (D29). It sets the tab title on open and restores it on leaving (D47), adds no `noindex` (D58), and links back to `/#projects`.
- **Images (R15.5, N1.7, D73):** a Vite plugin, in the style of the thought-meta plugin, reads each project image's width and height with `image-size` and fails on a missing file, a missing alt text or a file over 300 KB; `Figure` and Markdown images render with those sizes and `loading="lazy"`.
- **Previews (R16, D59):** `project.ts`'s `preview` names an image in the folder; from 640px on pointer devices it fades in at the mouse pointer on hover and follows it, kept inside the viewport, and shows beside the row on keyboard focus (200ms, none under reduced motion); below 640px or on touch-only devices it shows inline as a thumbnail.
- **Site links (R17, D57, D72):** Markdown links in thoughts and `page.md` render through one link component: site paths become router links that play the transition, full URLs get `target="_blank"`, `rel="noreferrer"` and the SVG ↗. `SiteLink` uses the same component. A Markdown link to a missing page fails the content check; a `SiteLink` `to` must be a string literal, and a Vitest scan checks each against thought slugs, project slugs and section ids.
- **Project link previews (R18, D44, D63, D64, D74):** after `vite build`, a script writes `dist/projects/<slug>/index.html` per project with its own title, description, canonical, `og:url` and `og:image`. The image is the project's 1200×630 `og.png` (another size fails), else a card rendered with resvg from an SVG template in Newsreader, using a committed Latin TTF. The same script regenerates the main OG card for N4.1 from its SVG source (replacing D49's one-off conversion). The CloudFront Function rewrites `/projects/<slug>` to its `index.html` and keeps its other cases; the deploy guide says to re-paste it.
- **Main OG card (N4.1):** the main card shows the name, the tagline, the professional summary (`currentFocus`), a drawn frosted Contact me button and the URL; `og:description` matches the summary.
- **Flows:** F2.1–F2.5 shape the project row, page and back-navigation choices above; F3.1–F3.5 shape the folder, page-file, image and check rules; F1.2 is the closing release.
- **Look:** VISUAL-IDENTITY is the source for the tokens, type sizes, frosted surfaces and layout of every screen in this phase.

## Testing Decisions

- **Seam:** D68 (the D12 and D22 split): pure functions and loaders (project schema and folder rule, site-link classification, blob opacity ramp, transition kind for projects, theme resolution, OG page writer, CloudFront rewrite); the repo-level `tests/` scans and content/build-output checks; and render smoke tests for the theme switch, copy button, `SiteLink`, menu icon and a Markdown and a TSX project page. Looks, motion, Lighthouse, LinkedIn Post Inspector and curl are Budhil's manual pass.
- **Fixtures:** throwaway project folders under the test fixtures (a valid `page.md` project, a valid `page.tsx` project using all four page blocks, and broken ones: bad `project.ts` field, no page file, both page files, missing image, missing alt, image over 300 KB, wrong-size `og.png`, link to `/thoughts/nope`); a fixture thought with internal and external links.
- **Checks:**
  - R5.5: render test that the menu icon has an accessible name and toggles hamburger/✕; manual check at 639px, 640px and 375px.
  - R6.2: render test that a title's href is `/projects/<slug>`, non-featured projects are excluded and a project without links shows no ↗.
  - R6.6: render test that clicking calls `clipboard.writeText` with the address, "Copied" sits in an `aria-live` region, a rejected write selects the address and the item has no `href`.
  - R8.5: pure test that a blob's opacity is 0 at entry and full after 1.5s, also on re-entry.
  - R10.5: scan that a `[data-theme='dark']` block exists and no colour literal sits outside the tokens file; manual check that every page recolours.
  - R10.6, R10.8: pure test of theme resolution (stored dark → dark; nothing, blocked or OS dark → light); manual reload with no flash.
  - R10.7: render test that clicking or Enter flips `data-theme` and `aria-pressed` matches; manual check at 375px and 1280px.
  - R11.3: token test that body text and section labels compute to 1.1875rem; manual 375px and 1280px check; N1.1 and N3.2 still pass.
  - R12.2, R12.3: render test that the pill, sheet and Contact me button use liquid glass in light and the frosted mode in dark, and the button holds no arrow; manual check in Chrome, Safari and Firefox and on window resize.
  - R13.6: pure test that main page ↔ project page gives open and back; manual check of both transitions for a thought and a project.
  - R13.8: scan that finds no `↗` or `→` character in `src/` components or CSS; manual iOS check.
  - R15.1, R15.2, R15.5: content-check tests that each broken fixture fails naming its folder, field or file; the main page lists the same three projects.
  - R15.3, R15.4: render tests that the Markdown and TSX fixtures render with the shared header, `/projects/nope` shows the 404, and the build-output test finds project page bodies in separate chunks.
  - R15.6: render test of the tab title, no robots meta and the back link to `/#projects`.
  - R16.1, R16.2: manual hover, Tab focus, reduced motion and 375px thumbnail checks.
  - R17.1–R17.3: render tests that an internal link is a router link with no `target`, an external one has `target="_blank"`, `rel="noreferrer"` and the ↗ icon, and `SiteLink` matches both.
  - R17.4: content check fails on a Markdown link to `/thoughts/nope`; the `SiteLink` scan fails on `to="/projects/nope"`.
  - R18.1, R18.2: build-output tests that each project's HTML holds its own tags, an `og.png` is used, a wrong size fails and a project without one gets a generated 1200×630 PNG.
  - R18.3: the CloudFront Function test covers the project rewrite and the existing cases; manual curl on a production project URL.
  - N1.6: manual check under Chrome mid-tier mobile throttling that the heading shows within 300ms of the tap.
  - N1.7: the image plugin fails over 300 KB; manual Lighthouse shows no CLS from project images.
  - N1.8: build-output test that project code is in separate chunks; manual Lighthouse mobile Performance ≥ 95 on a production project page; N1.2 still passes.
  - N2.6: contrast test that each dark text token is ≥ 4.5:1 on each dark background token.
  - N2.7: manual Lighthouse Accessibility = 100 on the main page and a project page, light and dark.
  - N2.8: render test that the theme switch, menu icon and copy button each have an accessible name and "Copied" is in an `aria-live` region.
  - N4.1: manual Lighthouse SEO ≥ 95 and LinkedIn Post Inspector on the main URL.
  - N5.3: manual: following the README adds a project that renders, shows when featured and passes `npm run check`.
- **Acceptance for the phase:** `v1.1.0` is live at www.budhilthijm.com: a project page and its preview work, the theme switch flips to the P1a dark theme with no flash, the pill, Contact me button and menu sheet are liquid glass in light and frosted in dark, and Lighthouse Accessibility is 100 on the main page and a project page in both themes.
- **Prior art:** the colour and length scans and token tests in `tests/`; the content-check and build-output tests; the thought loader and thought page tests; the transition-kind, updraft and header-visibility pure tests; the CloudFront Function test; the existing contrast test (N2.1).

## Out of Scope

- Comments on thoughts and projects: S15.
- Background warm-up and interaction sounds: S4, S7.
- Audience variants, GitHub heatmap, RSS and analytics: S2, S3, S5, S6.
- A click-animation toggle and easter eggs: S13, S14.
- A lightbox for project images and site search: X16, X17.
- Following the OS colour-scheme setting: ruled out by D16.

## Further Notes

- R12.2 is still tagged `✅` from phase 02 (liquid glass); its row now describes the frosted fill, so reset it to `⬜` with update-status before building it.
- The spill uses the `--spill` token, which is terracotta in light and `#c0518f` in dark (D65).
- D49's method is superseded by D74; amend D49 if its line should say so.
- The prototype `../prototypes/d60-dark-type-glass` holds the picked values; `git diff b9d2602` there shows the dark block, sizes and frosted styles to port. Its CSS overrides are prototype shortcuts, not the build (D69 asks for a real frosted mode).
