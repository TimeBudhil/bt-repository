# 03: Frosted mode

**What to build:** Give the shared glass component a frosted mode (D67, D69): the frosted fill of --bg-top at 85% over a 28px blur, saturate 1.2, a 1px rule border, no refraction or rim. The header pill and the Contact me button use it, and the button loses its arrow and still scrolls smoothly to Contact and lifts 2px on hover. The pill's resize easing keeps working, and the liquid-glass code stays in place, unused. R12.2 is still tagged done from phase 02 and must be reset to ready with update-status when this task is claimed.

**Blocked by:** None (can start immediately)

**Covers:** R12.2, R12.3

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] Render test: the header pill and Contact me button use the frosted mode (R12.2)
- [x] Render test: the Contact me button holds no arrow (R12.3)
- [x] Liquid-glass code is still present and no component uses it (scan)
- [ ] R12.2's criterion holds in Chrome, Safari and Firefox: frosted, readable over the blobs, no edge bending (manual)
- [ ] Resizing the window eases the pill with its fill following, and is instant under reduced motion (manual)
- [ ] R12.3's criterion holds: clicking lands on Contact, hover lifts 2px, reduced motion jumps instantly (manual)
- [x] npm run check passes

_Unverified:_ the three manual items (Chrome/Safari/Firefox frosted look, pill resize easing, Contact me click/hover/reduced motion): manual check by Budhil.
