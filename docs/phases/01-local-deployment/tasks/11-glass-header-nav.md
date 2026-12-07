# 11: Glass header pill and section nav

**What to build:** Port the glass component from the prototypes as a shared component in its dark tone and build the sticky, centred glass header pill: BT plus one link per visible section from the registry's nav items. Highlight the section in view with an IntersectionObserver. Make `/#<id>` deep links scroll to their section on load, with smooth scrolling for anchor clicks. Add a skip link to main content and visible focus styles. Where SVG refraction isn't supported, the pill falls back to blur.

**Blocked by:** 02, 03

**Covers:** R5.1, R5.2, R7.1 [main page], N2.3 [skip link, focus], N3.3

**Status:** `🔵` built, not verified (branch `phase/01-local-deployment`)

- [ ] R5.1's criterion holds: clicking each nav link scrolls to its section
- [ ] R5.2's criterion holds: scrolling to Projects marks Projects active
- [ ] R7.1's criterion holds on the main page: opening `/#contact` lands on Contact
- [ ] The first Tab press shows the skip link, and every header link shows a visible focus ring
- [ ] N3.3's criterion holds: in Safari and Firefox the pill renders blurred and readable

_Unverified:_ R5.1 nav-link clicks scrolling, R5.2 Projects active highlight (also needs the Projects section from another task), R7.1 `/#contact` deep link (needs the Contact section), the skip-link/focus-ring check and N3.3 Safari/Firefox blur fallback all need a real browser; headless runs are 0. Unit tests cover only the pure pieces (active-section picking, hash parsing) and the shell's markup; smooth scrolling is CSS `scroll-behavior`, off under `prefers-reduced-motion: reduce`.
