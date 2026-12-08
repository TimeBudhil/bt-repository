# 07: Header hides on scroll

**What to build:** The header pill slides away when the visitor scrolls down past the Hero and comes back on any scroll up. A pure rule decides visibility from the scroll position, the previous position, the Hero's bottom edge, whether the Glass sheet is open and whether focus is inside the pill. Under reduced motion it shows and hides instantly.

**Blocked by:** None (can start immediately)

**Covers:** R5.6

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [x] Vitest: above the Hero's bottom it stays shown; scrolling down past it hides; a 1px scroll up shows; with the menu open or focus inside it stays shown
- [ ] R5.6's criterion holds in the browser on desktop and at 375px
- [ ] Tabbing into the hidden pill brings it back before focus lands
- [x] Under reduced motion it shows and hides with no slide
- [x] `npm run check` passes

_Unverified:_ R5.6 in the browser: headless check found the pill hiding inside the Hero (Hero selector broke under the Band); fixed in review fixes, needs the user's browser pass.
_Unverified:_ Tab into the hidden pill: headless check found focus landing while the pill was still off-screen; fixed in review fixes (instant reveal on focus/Tab), needs the user's browser pass.
