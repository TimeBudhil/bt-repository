# 14: README and phase acceptance pass

**What to build:** Write the README: architecture overview, adding a section (feature folder, entry file, one registry line), editing content, changing the theme through tokens, and the scripts. Then run the phase's acceptance check and every hand check D12 leaves for the end-to-end pass on the preview build.

**Blocked by:** 05, 06, 07, 08, 10, 12, 13

**Covers:** R2.4, R7.1 [from thought pages], N1.2, N2.2, N2.3, N3.1, N3.2, N5.1, N5.2

**Status:** `🔵` built, not verified (branch `phase/01-local-deployment`)

- [x] R2.4's criterion holds: following the README adds a stub section that renders and shows in the nav (then removed)
- [x] N5.2's criterion holds: the README has sections for adding a section, editing content and changing the theme
- [ ] Phase acceptance: `npm run check` passes and `npm run build && npm run preview` serves every section, with `/#section` deep links working from the main page and from a thought page's header (R7.1)
- [x] N1.2's criterion holds: initial JS is ≤ 150 KB gzipped in the build report
- [ ] N2.2 and N2.3 hold: Lighthouse Accessibility = 100 on the main page and a thought page, and a keyboard-only pass reaches every link and the mobile menu
- [ ] N3.1, N3.2 and N5.1 hold: the browser pass is clean, there is no horizontal scroll at 360px, and Vitest covers every parse step, the registry selectors, `blobPosition` and the contrast check

_Unverified:_ Phase acceptance: `npm run check` passed (23 files, 99 tests) and `npm run build` passed; `npm run preview` answered 200 on `/`, `/thoughts/on-small-steps` and `/nope`, but those are the same 495-byte SPA shell, so curl alone proves nothing about client rendering. Headless Lighthouse did render `/` and the thought page client-side (headings and links audited, none failing). Not run: `/#section` deep links from the main page and from a thought page's header (R7.1), and seeing every section on screen; they need a real browser pass by hand.
_Unverified:_ N2.2 and N2.3: Lighthouse 13.7.0 Accessibility = 100 on both `/` and `/thoughts/on-small-steps` (preview build, headless Chrome, 2 runs). The keyboard-only pass (skip link, every nav link, the mobile menu, every content link, visible focus ring) needs a human.
_Unverified:_ N3.1, N3.2 and N5.1: the N5.1 part passed by reading the tests: `parseContent` in `src/lib/parse-content.test.ts`; `parseProfile` in `src/features/about/lib/load-profile.test.ts`; `parseProjects` in `src/features/projects/lib/load-projects.test.ts`; `parseEndorsements` in `src/features/endorsements/lib/load-endorsements.test.ts`; `parseContact` in `src/features/contact/lib/load-contact.test.ts`; `parseThoughts`/`parseThoughtFile` in `src/features/thoughts/lib/parse-thoughts.test.ts`; registry selectors in `src/app/sections/select-sections.test.ts` and `kind-words.test.ts`; `blobPosition` and `ease` in `src/features/background/blob-position.test.ts`; contrast in `tests/tokens.test.ts`. The browser pass (N3.1) and the no-horizontal-scroll check at 360px (N3.2) need a human in a real browser.
