# 08: Hover nudge, Ripple and Click ring

**What to build:** Hovering a thought or contact link slides in a `→` (opacity 0→1, −6px→0) and the project `↗` nudges (D19). Pressing a link or button starts a Ripple from the press point, clipped to the element. Clicking anywhere draws a Click ring that expands and fades. Ripple and Click ring come from one pointer listener at the app layer. Transform and opacity only, 150–300ms ease-out. Under reduced motion none of them move; colour fades stay.

**Blocked by:** 05

**Covers:** R13.1, R13.2, R13.4, R13.7 [hover, Ripple, Click ring], N1.5 [hover, Ripple, Click ring]

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [x] R13.1's criterion holds: hovering a thought link, a contact item and a project title shows the arrow move in within 300ms
- [ ] R13.2's criterion holds: pressing a nav link and the Contact me button shows a Ripple from the pointer that stays inside the element
- [ ] R13.4's criterion holds: clicking empty space shows the ring at the pointer, gone within 600ms
- [x] With reduced motion on, no arrow slides and no Ripple or ring appears
- [ ] A 10s trace while clicking and scrolling shows no long task over 50ms, and no animation toggles `backdrop-filter`
- [x] `npm run check` passes

_Unverified:_ R13.2: the Ripple on a nav link passed the user's browser pass; the Contact me half waits for task 04.
_Unverified:_ R13.4 Click ring and the N1.5 10s trace: await the user's browser pass.
