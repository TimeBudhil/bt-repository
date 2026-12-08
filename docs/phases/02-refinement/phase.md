# Phase 02: Refinement

_Written 2026-12-08 · closes R5.6, R8.4, R11, R12, R13 (and rebuilds R6.5, R8.1, listed under 01) · checks N1.4, N1.5, N2.5 · decisions D5, D6, D9, D10, D14, D15, D18, D19, D20, D22, D23, D24, D25, D26, D27, D28, D29 · blocked by: 01 · status `🔵`_

## Problem Statement

The site from phase 01 works, but it still wears the first-draft look: the system sans font, text straight over the blobs, the old glass, four drifting blobs in muddy colours, a one-sentence Contact and no feedback when a visitor hovers, presses or moves between pages. Prototype rounds 8–19 picked the finished look (D15, D18, D19, D20); none of it is built yet. The header pill also stays on screen while reading, covering text as the visitor scrolls down.

## Solution

Rebuild the main page and thought pages in the picked look before launch. All text is set in self-hosted Newsreader. On the main page, a solid sand Band sits behind everything from the Hero to Contact, so the blobs show only in the margins. One shared liquid-glass component, rebuilt from the glass lab, serves the Glass header pill, the Glass sheet and a new Contact me button under the Status line. Contact becomes three logo items with a glass-coloured hover. Ten Blobs rise in the Updraft. The D19 micro-animations are added: hover nudge, Ripple, Nav dot, Click ring, Thought sink, and the Circle reveal and Terracotta spill between pages. The header pill hides on scrolling down and comes back on scrolling up. Under reduced motion all of it is off or instant except colour fades.

## User Stories

1. As a recruiter, I want the header pill to slide away when I scroll down past the Hero, so that it doesn't cover what I'm reading (R5.6).
2. As a recruiter, I want the pill back as soon as I scroll up even 1px, so that I can always reach the nav (R5.6).
3. As a keyboard user, I want the pill to stay while focus is inside it, so that I never tab into something hidden (R5.6).
4. As a phone visitor, I want the pill to stay while the Glass sheet is open, so that the menu doesn't lose its anchor (R5.6, D10, D14).
5. As a visitor who asked for reduced motion, I want the pill to show and hide instantly instead of sliding (R5.6, R13.7).
6. As a visitor at the top of the page, I want the pill visible until I've scrolled past the Hero, so that the first screen looks complete (R5.6).
7. As a recruiter, I want every piece of text in Newsreader, so that the site reads with the warm editorial tone that was picked (R11.1, D15).
8. As a visitor, I want the font served from the site itself, so that no third-party font CDN is contacted (R11.1, D24).
9. As a visitor on a slow phone, I want the text to show at once in Georgia while Newsreader loads, so that nothing is blank (N1.4, D24).
10. As a visitor, I want the name and project titles at weight 500 with tight tracking, set slightly larger, and quotes in italic, so that the hierarchy matches the prototype (R11.2).
11. As a recruiter, I want all text from the Hero to Contact on a solid sand Band, so that it reads cleanly while the Blobs stay alive in the margins (R12.1, D18).
12. As a phone visitor, I want the Band to reach almost the edge of the screen, so that no line of text sits on a moving Blob at 375px (R12.1).
13. As a visitor, I want the Band's edges to fade rather than stop hard, so that it blends into the page (R12.1).
14. As a reader of a thought, I want the thought page without a Band, as picked, so that only the main page carries it (D29).
15. As a visitor, I want the header pill, the Glass sheet and the Contact me button in the same Liquid glass, so that the chrome feels like one material (R12.2, D25).
16. As a Chrome visitor, I want the glass edges to bend the page behind them while the centre stays undistorted, so that it reads as real glass (R12.2).
17. As a Safari or Firefox visitor, I want the glass blurred and readable even without the edge bend (R12.2, N3.3).
17a. As any visitor, I want the thin white rim highlight on the glass in every browser, so that it reads as glass (R12.2).
17b. As a desktop visitor resizing the window, I want the header pill to ease to its new size with its glass following, instantly under reduced motion (R12.2).
18. As a recruiter, I want a "Contact me →" button right under the Status line, so that I can reach contact details in one click (R12.3).
19. As a recruiter, I want Contact me to scroll smoothly so that Contact lands centred in view (R12.3).
20. As a visitor with reduced motion, I want Contact me to jump instantly (R12.3, D9).
21. As a mouse user, I want Contact me to lift 2px on hover (R12.3).
22. As a recruiter, I want Contact shown as three items, Gmail, LinkedIn and GitHub, each a 28px logo with its name and handle (R6.5, D28).
23. As the site owner, I want a blank contact value to drop its item, so that a missing account never shows a dead link (R6.5).
24. As a mouse user, I want a glass-coloured pill to fade in over 200ms behind a contact item I hover, with no flicker when I move on and off (R12.4).
25. As a visitor, I want ten Blobs to rise up the page and loop, swaying and breathing, so that the background feels alive (R8.1, D20).
26. As a visitor, I want scrolling down to speed the Blobs' rise and scrolling up to make them sink, so that the background answers my scrolling (R8.1, D20).
27. As a visitor, I want the Blobs in the tuned look: half the old size, blur 65px, opacity 0.6, the brighter orange and gold, so that they match the pick (R8.4).
28. As a visitor with reduced motion, I want the Blobs frozen completely (R8.2, D9).
29. As a mouse user, I want a → to slide in when I hover a thought or contact link, and the project ↗ to nudge, so that links invite a click (R13.1).
30. As any visitor, I want a Ripple from where I pressed a link or button, kept inside it, so that presses feel answered (R13.2).
31. As a visitor, I want a Nav dot under the active nav item that slides to the next item as I scroll, so that I can see where I am (R13.3).
32. As a visitor, I want a Click ring wherever I click, so that the page feels playful (R13.4).
33. As a visitor, I want a pressed thought row to sink 4px and shrink slightly, then spring back (R13.5).
34. As a mouse user, I want no leftover outline or selection on a thought title after clicking it (R13.5).
35. As a keyboard user, I want my focus ring kept on thought titles (R13.5, N2.3).
36. As a reader, I want a thought to open in a Circle reveal growing from the upper left (R13.6, D23).
37. As a reader, I want going back to fill the screen with a Terracotta spill from the upper left, then reveal the main page (R13.6, D23).
38. As a reader using the browser's Back or Forward, I want the same transitions as the in-page links (D27).
39. As a visitor opening a thought URL directly, refreshing, or landing on the 404, I want no transition, so that the first paint is immediate (D27).
40. As a keyboard or screen-reader user, I want focus on the thought's heading after it opens (N2.5, D26).
41. As a keyboard user going back, I want focus on the Thoughts section I came from (N2.5, D26).
42. As a visitor with reduced motion, I want every micro-animation off or instant except colour fades (R13.7).
43. As a phone visitor, I want the animations smooth, with no stutter while I click and scroll (N1.5).
44. As the site owner, I want the Status line without its dot, as picked, so that the Hero matches VISUAL-IDENTITY.

## Implementation Decisions

- **Source of the look:** VISUAL-IDENTITY is the source for every token, size, timing and layout value in this phase (Typography, Layout's Band, Components, Liquid glass, Motion). New values become tokens (D6): font family, Band opacity and fades, glass settings, blob filter values and colours, animation durations, and the terracotta spill colour.
- **Typography (D15, D24):** the Latin variable woff2 files for Newsreader (roman and italic, `opsz` and `wght` axes) are committed under the public folder at a fixed path. `@font-face` uses `font-display: swap`, and `index.html` preloads the roman file (N1.4). The font token replaces the system sans stack, with fallback `Georgia, serif`. The name and project titles get weight 500, −0.015em tracking and 1.1× their scale size; quotes are italic.
- **Band (D18, D29):** the Band is its own shared component. The main page wraps the Hero and all sections in it; thought pages and the 404 don't use it. It is a `--bg-top` layer at 50% that runs 6rem past the container on md+ (0.75rem on phones), with a mask fading 4rem at the sides and 5rem at the top and bottom.
- **Liquid glass (D25):** the existing shared Glass component is rebuilt in place from the glass lab's settings (VISUAL-IDENTITY § Liquid glass), so the header pill, the Glass sheet (D14) and the Contact me button all use it. Its displacement map is computed per element size, as a pure function of width, height and the glass settings (bezel 22px, squircle surface, index 1.15, peak 64px), and redrawn when the element resizes. Chromium gets the bend through an SVG `feDisplacementMap` used as `backdrop-filter`; other browsers get blur only. The rim highlight is an overlay, so blur can't smear it.
- **Contact me button:** sits under the Status line in the Hero. It scrolls Contact into view centred: smooth normally, instant under reduced motion (D9).
- **Contact items (R6.5, D28):** the sentence builder is replaced by an item list built from the contact content. Blank values are dropped, as now. The three Simple Icons paths live inline in the contact feature and are coloured with `--ink-strong`. The hover pill is an always-composited layer whose opacity alone animates, with the glass colour from VISUAL-IDENTITY's Contact row; `backdrop-filter` is never toggled (N1.5).
- **Updraft (D20):** the M4 float and scroll-travel maths is replaced by a pure updraft function: each blob's position from elapsed rise, a sway and a ±8% breathe. A pure speed step turns scroll velocity into a rise multiplier (up to 9×, quick to react, easing back over about a second; negative when scrolling up). It stays one `requestAnimationFrame` loop writing `transform`, with no React render per frame (R8.1). Blobs 5–10 reuse the four colours in turn, and the blob colour tokens take VISUAL-IDENTITY's new values. Under reduced motion the loop doesn't start (D9).
- **Header hide (R5.6):** a pure rule decides visibility from the scroll position, the previous position, the Hero's bottom edge, whether the menu is open and whether focus is inside the pill. The header applies it with a transform slide, or instantly under reduced motion.
- **Micro-animations (D19):** these use transform and opacity only, 150–300ms ease-out (N1.5), ported from the AN5 prototype. Ripple and Click ring come from one pointer listener at the app layer. The Nav dot is one element under the nav that moves to the active item's position (R5.2's active section drives it). The hover arrow and Thought sink are CSS on the link and row. The title's mouse-click highlight is removed with `:focus-visible` styling, not by removing focus.
- **Page transitions (D23, D27):** these are ported from AN5 on the Web Animations API. Opening a thought animates the thought page's `clip-path` as a circle growing from the upper left. Going back covers the screen in a terracotta circle from the upper left, swaps the route while it is covered, then opens a hole to reveal the main page (~640ms in total). They run on in-app links and on browser Back and Forward between the main page and a thought. They don't run on first load, on refresh or for the 404. The cover radius is a pure function of the origin and viewport size.
- **Focus (D26):** after the Circle reveal, focus moves to the thought's heading. After the Terracotta spill, it moves to the Thoughts section. This sits alongside the existing hash scroll to `/#thoughts`.
- **Reduced motion (R13.7, D9):** one check gates every animation. Transitions swap instantly, Ripple and Click ring don't render, and the Nav dot and header move without sliding. Colour fades stay.
- **Status line:** the accent dot in the Hero is removed (VISUAL-IDENTITY Components).

## Testing Decisions

- **Seam:** pure functions and render smoke tests in Vitest (D5, D22). Pure tests cover the rules:
  - updraft position and speed step
  - header show/hide
  - glass bend map
  - cover radius

  Render smoke tests check that the DOM has the right parts. How things look and move is checked by the manual pass.
- **Fixtures:** contact content with a blank GitHub value, a two-thought content set, and a viewport size set for the cover radius. There are no new throwaway projects.
- **Checks:**
  - **R5.6:** header rule: below the Hero bottom it stays shown; scrolling down past the Hero hides it; a 1px scroll up shows it; with the menu open or focus inside, it stays shown. Manual: slide under normal motion, instant under reduced motion.
  - **R6.5:** render: three items from content, each with a logo, name and handle; a blank GitHub value renders no GitHub item.
  - **R8.1:** pure: the updraft position loops (a blob past the top re-enters below), positive scroll velocity raises the multiplier up to 9×, negative velocity makes it negative, and with no scroll it eases back to 1. Manual: the profiler shows 0 React commits while scrolling.
  - **R8.4:** manual: the computed `filter` and `opacity` on a blob match the tuned values.
  - **R11.1:** manual: the build output holds the woff2 files, the Network panel shows no font CDN request, and body and name compute to Newsreader.
  - **R11.2:** manual: computed weight, tracking and size on the name and a project title; italic on a quote.
  - **R12.1:** manual at 1280px and 375px: every line of text sits on the solid part of the Band. Thought pages have no Band.
  - **R12.2:** pure: the bend map is zero in the centre and peaks within the 22px bezel. Manual: Chrome shows the edge bend and the white rim; Safari and Firefox show readable blur with the rim; resizing the window animates the pill's size with the glass following.
  - **R12.3:** render: the Hero has a "Contact me" button. Manual: clicking it centres Contact, instantly under reduced motion.
  - **R12.4:** manual: moving the mouse on and off a contact item repeatedly shows no flicker.
  - **R13.1–R13.6:** manual: each animation is checked against its row.
  - **R13.6:** pure: the cover radius from the upper left reaches the far corner of the viewport.
  - **R13.7:** manual with the OS setting on: nothing moves except colour fades.
  - **N1.4:** render: the built `index.html` has a preload link for the roman file. Manual: LCP under 2.5s on a Lighthouse mobile run.
  - **N1.5:** manual: a 10s trace while clicking and scrolling shows no long task over 50ms.
  - **N2.5:** render: after a thought opens, its heading has focus; after going back, the Thoughts section has focus.
  - **Phase 01 checks:** re-run as part of `npm run check`. R4.1's token check still finds no colour literal outside the tokens file. N2.1's contrast test still passes, since text tokens don't change.
- **Acceptance for the phase:** `npm run check` is green, and on a manual pass the main page:
  - reads in Newsreader on the Band
  - has a liquid-glass header pill and Contact me button
  - shows three logo items in Contact
  - has Blobs rising in the Updraft
  - plays the D19 animations, all of which stop under reduced motion
  - hides the header on scrolling down and brings it back on scrolling up
- **Prior art:**
  - **Pure seams:** the existing tests for blob position, next active section, menu scroll and hash scroll behaviour.
  - **Render smoke tests:** the hero, site header and app route tests.
  - **Ports:** the AN5 prototype in `../prototypes` (animations variant) and the glass lab (its `SITE_GLASS` and `buildMaps`) are the reference implementations to port.

## Out of Scope

- Dark theme, theme toggle and dark contrast: S8–S12.
- A switch between click animations: S13. This phase ships the Click ring only.
- Hidden achievements and easter eggs: S14.
- Interaction sounds: S7. Background warm-up on scroll: S4.
- Section reveal animations: D19 chose none.
- Liquid glass on content, project images or cards: X4, D18.
- Browser tests: X1, D5.
- Vercel, the domain and the production Lighthouse score: phase 03 (R9.3–R9.5, N1.1).

## Further Notes

- R6.5 and R8.1 were reworded in place and are back to `⬜`, but stay listed under phase 01 in PLAN, which is done and can't change. Their tasks live in this phase, and update-status should tag the rows, not phase 01.
- VISUAL-IDENTITY's Motion section still says "decide whether to freeze them fully when building" about reduced motion. D9 already decides this: they freeze.
- The existing Glass component's comment says "Chrome for the header, not content". The Contact me button is the one deliberate exception (D18).
