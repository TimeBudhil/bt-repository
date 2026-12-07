# 13: Background motion and grain

**What to build:** Add the four blurred blobs behind the page, moved by one `requestAnimationFrame` loop that writes `transform` only, with no React state change per frame (R8.1). Each blob's position comes from a pure `blobPosition` of time and eased, smoothed scroll progress, ported from the M4 prototype (float plus scroll travel). Under reduced motion the loop doesn't start and smooth scroll is off (D9). Add the grain overlay above the blobs.

**Blocked by:** 02

**Covers:** R8.1, R8.2, R8.3, N1.3

**Status:** `✅` verified (branch `phase/01-local-deployment`)

- [x] R8.1's criterion holds: Vitest shows `blobPosition` is deterministic, stays within its ranges, and reverses travel when scroll progress goes back; the React profiler shows 0 commits while scrolling
- [x] R8.2's criterion holds: with reduced motion on, blobs don't move on time or scroll and anchor jumps are instant
- [x] R8.3's criterion holds: the grain overlay is visible and doesn't block clicks or text selection
- [x] N1.3's criterion holds: a 10s scroll trace shows no long task over 50ms from the loop

_Verified 2026-12-07 on the preview build of `phase/01-local-deployment` (after the menu-focus and deep-link fixes):_ Budhil's browser pass plus a headless-Chrome script run by Claude: `blobPosition` tests pass; a React DevTools hook counted 0 commits while scrolling within a section (5 across the whole page, from the active-section highlight changing); with reduced motion the loop doesn't start and `scroll-behavior` is `auto`; the grain SVG (12%, overlay) has `pointer-events: none` and 12/12 links and paragraphs hit-test through it; scroll trace smooth (Budhil).
