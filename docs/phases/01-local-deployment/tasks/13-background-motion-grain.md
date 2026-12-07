# 13: Background motion and grain

**What to build:** Add the four blurred blobs behind the page, moved by one `requestAnimationFrame` loop that writes `transform` only, with no React state change per frame (R8.1). Each blob's position comes from a pure `blobPosition` of time and eased, smoothed scroll progress, ported from the M4 prototype (float plus scroll travel). Under reduced motion the loop doesn't start and smooth scroll is off (D9). Add the grain overlay above the blobs.

**Blocked by:** 02

**Covers:** R8.1, R8.2, R8.3, N1.3

**Status:** `🔵` built, not verified (branch `phase/01-local-deployment`)

- [ ] R8.1's criterion holds: Vitest shows `blobPosition` is deterministic, stays within its ranges, and reverses travel when scroll progress goes back; the React profiler shows 0 commits while scrolling
- [ ] R8.2's criterion holds: with reduced motion on, blobs don't move on time or scroll and anchor jumps are instant
- [ ] R8.3's criterion holds: the grain overlay is visible and doesn't block clicks or text selection
- [ ] N1.3's criterion holds: a 10s scroll trace shows no long task over 50ms from the loop

_Unverified:_ R8.1 as a whole: the Vitest half (deterministic, in range, reverses on scroll back) passed, but the React profiler check (0 commits while scrolling) needs a by-hand browser pass.
_Unverified:_ R8.2: reduced-motion behaviour (blobs frozen, instant anchor jumps) needs a by-hand browser pass.
_Unverified:_ R8.3: grain visibility and click-through/selection need a by-hand browser pass.
_Unverified:_ N1.3: the 10s scroll trace needs a by-hand browser performance recording.
