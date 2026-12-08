# 08: Hover nudge, Ripple and Click ring

**What to build:** Hovering a thought or contact link slides in a `→` (opacity 0→1, −6px→0) and the project `↗` nudges (D19). Pressing a link or button starts a Ripple from the press point, clipped to the element. Clicking anywhere draws a Click ring that expands and fades. Ripple and Click ring come from one pointer listener at the app layer. Transform and opacity only, 150–300ms ease-out. Under reduced motion none of them move; colour fades stay.

**Blocked by:** 05

**Covers:** R13.1, R13.2, R13.4, R13.7 [hover, Ripple, Click ring], N1.5 [hover, Ripple, Click ring]

**Status:** `✅` verified (branch `phase/02-refinement`)

- [x] R13.1's criterion holds: hovering a thought link, a contact item and a project title shows the arrow move in within 300ms
- [x] R13.2's criterion holds: pressing a nav link and the Contact me button shows a Ripple from the pointer that stays inside the element
- [x] R13.4's criterion holds: clicking empty space shows the ring at the pointer, gone within 600ms
- [x] With reduced motion on, no arrow slides and no Ripple or ring appears
- [x] A 10s trace while clicking and scrolling shows no long task over 50ms, and no animation toggles `backdrop-filter`
- [x] `npm run check` passes

_Note:_ the user's browser pass (2026-12-08) passed the nav-link Ripple, the Click ring and the 10s trace; the Contact me button's Ripple is checked with task 04.
