# 10: Page transitions and focus

**What to build:** Opening a thought reveals it in a circle growing from the upper left; going back spills terracotta from the upper left over the thought page, swaps the route while covered, then opens to reveal the main page (~640ms). Built on the Web Animations API, ported from the AN5 prototype (D23). Runs on in-app links and browser Back/Forward between the main page and a thought; not on first load, refresh or the 404 (D27). After the Circle reveal focus moves to the thought's heading; after the Terracotta spill to the Thoughts section (D26). Under reduced motion the swap is instant. The cover radius is a pure function of origin and viewport.

**Blocked by:** None (can start immediately)

**Covers:** R13.6, N2.5, R13.7 [page transitions], N1.5 [page transitions]

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [x] Vitest: the cover radius from the upper left reaches the viewport's far corner for a phone and a desktop size
- [ ] R13.6's criterion holds: opening and leaving a thought shows both transitions, by link and by browser Back/Forward
- [ ] Loading a thought URL directly, refreshing, and visiting `/nope` show no transition
- [ ] Vitest render: after a thought opens its heading has focus; after going back the Thoughts section has focus (N2.5)
- [ ] With reduced motion on, pages swap instantly; R7.4 still holds (thought bodies in their own chunk)
- [x] `npm run check` passes

_Unverified:_ R13.6 by link and by Back/Forward, and no transition on direct load, refresh or `/nope`: the animations need a real browser, and no headless browser is installed here (the route rule is unit-tested in `transitions.test.ts`).
_Unverified:_ focus after a thought opens and after going back: the project has no DOM test environment, so the tests check the focus targets (ids and `tabindex` in the render, and `focusAfter` against a stand-in document), not real focus.
_Unverified:_ reduced motion swapping instantly needs the OS setting in a browser; the R7.4 half was checked (thought bodies appear only in the `thought-page` chunk of the build).
