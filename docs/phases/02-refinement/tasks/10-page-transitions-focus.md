# 10: Page transitions and focus

**What to build:** Opening a thought reveals it in a circle growing from the upper left; going back spills terracotta from the upper left over the thought page, swaps the route while covered, then opens to reveal the main page (~640ms). Built on the Web Animations API, ported from the AN5 prototype (D23). Runs on in-app links and browser Back/Forward between the main page and a thought; not on first load, refresh or the 404 (D27). After the Circle reveal focus moves to the thought's heading; after the Terracotta spill to the Thoughts section (D26). Under reduced motion the swap is instant. The cover radius is a pure function of origin and viewport.

**Blocked by:** None (can start immediately)

**Covers:** R13.6, N2.5, R13.7 [page transitions], N1.5 [page transitions]

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [x] Vitest: the cover radius from the upper left reaches the viewport's far corner for a phone and a desktop size
- [ ] R13.6's criterion holds: opening and leaving a thought shows both transitions, by link and by browser Back/Forward
- [x] Loading a thought URL directly, refreshing, and visiting `/nope` show no transition
- [ ] Vitest render: after a thought opens its heading has focus; after going back the Thoughts section has focus (N2.5)
- [x] With reduced motion on, pages swap instantly; R7.4 still holds (thought bodies in their own chunk)
- [x] `npm run check` passes

_Unverified:_ R13.6: headless check found no Circle reveal on the first (cold) open and a spill hole that didn't animate; fixed in review fixes, needs the user's browser pass.
_Unverified:_ N2.5: on the cold first open focus stayed on body; fixed in review fixes, needs the user's browser pass. Warm opens and going back focused correctly. From the thought heading the next Tab leaves the page (nothing focusable follows in the article).
