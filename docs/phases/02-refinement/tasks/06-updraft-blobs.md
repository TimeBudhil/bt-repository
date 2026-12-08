# 06: Updraft blobs

**What to build:** The M4 float and scroll travel are replaced by the updraft (D20): 10 blobs start below the fold spread across the width, rise up the page and out the top, then loop, swaying and breathing ±8%, about 7.5–14s a lap. A pure speed step turns scroll velocity into a rise multiplier (up to 9×, quick to react, easing back over about a second; negative when scrolling up). One `requestAnimationFrame` loop writes `transform`, with no React render per frame. Blobs use the tuned look (50% size, blur 65px, opacity 0.6, hue −5°, saturation 1.5) and the new colour tokens; blobs 5–10 reuse the four colours in turn. Under reduced motion the loop never starts (D9).

**Blocked by:** None (can start immediately)

**Covers:** R8.1, R8.4

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [x] Vitest: a blob's position loops (past the top it re-enters below), and sways and breathes within ±8%
- [x] Vitest: the speed step rises to at most 9× on scrolling down, goes negative on scrolling up, and eases back to 1× with no scroll
- [ ] R8.1's criterion holds: the React profiler shows 0 commits while scrolling
- [x] R8.4's criterion holds: a blob's computed `filter` and `opacity` match the tuned values; colours come from tokens
- [x] R8.2 still holds: with reduced motion on, blobs don't move on time or scroll
- [x] N1.3 still holds: no long task over 50ms from the loop in a 10s scroll trace

_Unverified:_ R8.1 profiler item: the React profiler is not available in a production build or headless run here. Proxy only: a headless Chrome run saw 0 DOM mutations in the Background subtree besides blob `transform` writes during a 10s scroll, but that is not a profiler commit count, so it stays unticked.
