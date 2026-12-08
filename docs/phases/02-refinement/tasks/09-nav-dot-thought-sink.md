# 09: Nav dot and Thought sink

**What to build:** A small Nav dot under the active nav item slides between items as the active section changes (D19, driven by R5.2's active section). Pressing a thought row sinks it 4px and scales it to 0.98, springing back on release. A mouse click leaves no highlight on the title (no mouse-focus outline, selection or tap flash) while keyboard focus keeps its ring (`:focus-visible`). Transform and opacity only; under reduced motion the dot jumps and the row doesn't move.

**Blocked by:** None (can start immediately)

**Covers:** R13.3, R13.5, R13.7 [Nav dot, Thought sink], N1.5 [Nav dot, Thought sink]

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [ ] R13.3's criterion holds: scrolling from Projects to Thoughts slides the dot across instead of jumping
- [ ] R13.5's criterion holds: a mouse press sinks the row and leaves no outline or selection; Tab still shows the focus ring
- [ ] With reduced motion on, the dot moves without sliding and the row doesn't sink
- [x] The site header smoke test still passes, with `aria-current` on the active link
- [x] `npm run check` passes

_Unverified:_ the first three items (dot slides across, mouse press sink with no outline and Tab ring, reduced-motion behaviour) are visual and need a real browser; only the pure placement maths and render smoke tests ran, and no headless run was made.
