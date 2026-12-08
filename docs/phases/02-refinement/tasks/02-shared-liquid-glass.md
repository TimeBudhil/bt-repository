# 02: Shared liquid glass

**What to build:** The shared Glass component is rebuilt in place from the glass lab's settings (VISUAL-IDENTITY § Liquid glass, D25): refraction only in a 22px edge bezel on a squircle surface (index 1.15, peak 64px), blur 4px, saturate 0.5, body colour 1, white tint 0.2, depth 0.1, a top-and-bottom rim overlay and superellipse corners. The displacement map is a pure function of the element's size and the settings, redrawn on resize, and used through `feDisplacementMap` as `backdrop-filter` in Chromium; other browsers get blur only. The header pill and the mobile Glass sheet (D14) both use it.

**Blocked by:** None (can start immediately)

**Covers:** R12.2

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [x] Vitest: the bend map is zero at the centre and peaks inside the 22px bezel, for a pill-sized and a sheet-sized element
- [ ] R12.2's criterion holds: in Chrome the pill's edge bends the page behind it and the centre doesn't; in Safari and Firefox it renders blurred and readable
- [x] At 375px the Glass sheet opens in the same liquid glass and its links still work (R5.5)
- [ ] Resizing the window redraws the map with no stretched or misaligned bend
- [x] Glass settings live as tokens or one settings object, not literals scattered in components (D6); `npm run check` passes

_Unverified:_ R12.2: the edge bend was invisible (feComposite zeroed it at body 1); fixed in review fixes, needs the user's browser pass in Chrome, and Safari/Firefox blur (Playwright WebKit draws no backdrop blur; Firefox didn't launch).
_Unverified:_ Resize redraw: passed a headless check with the bend patched in, but the bend fix changed the map; re-check in the user's browser pass.
