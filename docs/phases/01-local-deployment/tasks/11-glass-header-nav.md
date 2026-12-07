# 11: Glass header pill and section nav

**What to build:** Port the glass component from the prototypes as a shared component in its dark tone and build the sticky, centred glass header pill: BT plus one link per visible section from the registry's nav items. Highlight the section in view with an IntersectionObserver. Make `/#<id>` deep links scroll to their section on load, with smooth scrolling for anchor clicks. Add a skip link to main content and visible focus styles. Where SVG refraction isn't supported, the pill falls back to blur.

**Blocked by:** 02, 03

**Covers:** R5.1, R5.2, R7.1 [main page], N2.3 [skip link, focus], N3.3

**Status:** `✅` verified (branch `phase/01-local-deployment`)

- [x] R5.1's criterion holds: clicking each nav link scrolls to its section
- [x] R5.2's criterion holds: scrolling to Projects marks Projects active
- [x] R7.1's criterion holds on the main page: opening `/#contact` lands on Contact
- [x] The first Tab press shows the skip link, and every header link shows a visible focus ring
- [x] N3.3's criterion holds: in Safari and Firefox the pill renders blurred and readable

_Verified 2026-12-07 on the preview build of `phase/01-local-deployment` (after the menu-focus and deep-link fixes):_ Budhil's browser pass plus a headless-Chrome script run by Claude: nav clicks scroll and the Projects highlight follows (Budhil); a fresh `/#contact` jumps straight to Contact; Tab shows the skip link and focus rings (Budhil); Safari and Firefox show the blurred pill (Budhil).
