# 08: Blob fade-in

**What to build:** Give each blob in the updraft an opacity ramp from 0 to full over the first ~1.5s of travel, in the pure blob function, on page load and on each re-entry from below. Reduced motion keeps its frozen frame (D9, D20).

**Blocked by:** None (can start immediately)

**Covers:** R8.5

**Status:** `🟡` in progress (branch `phase/04-v1-1-0-project-pages-and-dark-mode-t08`)

- [ ] R8.5's criterion holds in a pure test: opacity is 0 at entry and full after 1.5s
- [ ] The same ramp holds on re-entry from below (pure test)
- [ ] Reduced motion still gives the frozen frame (existing test passes)
- [ ] A slowed recording shows no blob appearing at full opacity at the bottom edge (manual)
- [ ] npm run check passes
