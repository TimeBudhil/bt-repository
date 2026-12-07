# 14: README and phase acceptance pass

**What to build:** Write the README: architecture overview, adding a section (feature folder, entry file, one registry line), editing content, changing the theme through tokens, and the scripts. Then run the phase's acceptance check and every hand check D12 leaves for the end-to-end pass on the preview build.

**Blocked by:** 05, 06, 07, 08, 10, 12, 13

**Covers:** R2.4, R7.1 [from thought pages], N1.2, N2.2, N2.3, N3.1, N3.2, N5.1, N5.2

**Status:** `🟡` in progress (branch `phase/01-local-deployment-t14`)

- [ ] R2.4's criterion holds: following the README adds a stub section that renders and shows in the nav (then removed)
- [ ] N5.2's criterion holds: the README has sections for adding a section, editing content and changing the theme
- [ ] Phase acceptance: `npm run check` passes and `npm run build && npm run preview` serves every section, with `/#section` deep links working from the main page and from a thought page's header (R7.1)
- [ ] N1.2's criterion holds: initial JS is ≤ 150 KB gzipped in the build report
- [ ] N2.2 and N2.3 hold: Lighthouse Accessibility = 100 on the main page and a thought page, and a keyboard-only pass reaches every link and the mobile menu
- [ ] N3.1, N3.2 and N5.1 hold: the browser pass is clean, there is no horizontal scroll at 360px, and Vitest covers every parse step, the registry selectors, `blobPosition` and the contrast check
