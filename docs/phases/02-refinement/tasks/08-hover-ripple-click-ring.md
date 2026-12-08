# 08: Hover nudge, Ripple and Click ring

**What to build:** Hovering a thought or contact link slides in a `→` (opacity 0→1, −6px→0) and the project `↗` nudges (D19). Pressing a link or button starts a Ripple from the press point, clipped to the element. Clicking anywhere draws a Click ring that expands and fades. Ripple and Click ring come from one pointer listener at the app layer. Transform and opacity only, 150–300ms ease-out. Under reduced motion none of them move; colour fades stay.

**Blocked by:** 05

**Covers:** R13.1, R13.2, R13.4, R13.7 [hover, Ripple, Click ring], N1.5 [hover, Ripple, Click ring]

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [ ] R13.1's criterion holds: hovering a thought link, a contact item and a project title shows the arrow move in within 300ms
- [ ] R13.2's criterion holds: pressing a nav link and the Contact me button shows a Ripple from the pointer that stays inside the element
- [ ] R13.4's criterion holds: clicking empty space shows the ring at the pointer, gone within 600ms
- [ ] With reduced motion on, no arrow slides and no Ripple or ring appears
- [ ] A 10s trace while clicking and scrolling shows no long task over 50ms, and no animation toggles `backdrop-filter`
- [x] `npm run check` passes

_Unverified:_ the first five items need a browser (hover, press, click, reduced-motion OS setting, a 10s trace); they await the user's browser pass. Built as unit tests for the press rules and Ripple geometry, a render test for the project arrow, and a CSS test that the slides sit in a no-preference query. Ported from AN5: contact links nudge a ↗ (as the prototype does), thought links a →.
