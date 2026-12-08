# 02: Shared liquid glass

**What to build:** The shared Glass component is rebuilt in place from the glass lab's settings (VISUAL-IDENTITY § Liquid glass, D25): refraction only in a 22px edge bezel on a squircle surface (index 1.15, peak 64px), blur 4px, saturate 0.5, body colour 1, white tint 0.2, depth 0.1, a top-and-bottom rim overlay and superellipse corners. The displacement map is a pure function of the element's size and the settings, redrawn on resize, and used through `feDisplacementMap` as `backdrop-filter` in Chromium; other browsers get blur only. The header pill and the mobile Glass sheet (D14) both use it.

**Blocked by:** None (can start immediately)

**Covers:** R12.2

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [x] Vitest: the bend map is zero at the centre and peaks inside the 22px bezel, for a pill-sized and a sheet-sized element
- [ ] R12.2's criterion holds: in Chrome the pill's edge bends the page behind it, the centre doesn't and the white rim shows; in Safari and Firefox it renders blurred and readable with the rim
- [x] At 375px the Glass sheet opens in the same liquid glass and its links still work (R5.5)
- [x] Resizing the window animates the pill's size and its glass follows, with no stretched or misaligned bend; under reduced motion the size snaps
- [x] Glass settings live as tokens or one settings object, not literals scattered in components (D6); `npm run check` passes

_Unverified:_ R12.2: the user's browser pass (2026-12-08) found the Chrome rim too faint; rimWidth 1.25 and specular 0.7 now, awaiting the next pass. Resize animation passed.
