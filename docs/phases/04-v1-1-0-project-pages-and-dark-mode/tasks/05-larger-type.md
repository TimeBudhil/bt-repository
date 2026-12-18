# 05: Larger type

**What to build:** Raise the type scale one step using D66's values, with section labels four steps over the label size through their own token. Newsreader and its preload stay as they are. Body text and section labels grow without overflowing at 375px.

**Blocked by:** None (can start immediately)

**Covers:** R11.3

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] Token test: body text and section labels compute to 1.1875rem (R11.3)
- [x] The section label token sits four steps over the label size (token test)
- [x] Newsreader and its preload are unchanged (existing font and preload tests pass)
- [ ] No horizontal overflow at 375px and 1280px, and N1.1 and N3.2 still pass (manual)
- [x] npm run check passes

_Unverified:_ the 375px and 1280px no-overflow check (with N1.1 and N3.2) is a manual check by Budhil.
