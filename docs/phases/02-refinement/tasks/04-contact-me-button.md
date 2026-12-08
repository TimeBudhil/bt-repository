# 04: Contact me button

**What to build:** A "Contact me →" button in the shared liquid glass (D25) sits under the Status line in the Hero, text `--ink-strong` 15px medium. Clicking it scrolls Contact into view centred: smoothly normally, instantly under reduced motion (D9). It lifts 2px on hover.

**Blocked by:** 02

**Covers:** R12.3

**Status:** `🔵` built, not verified (branch `phase/02-refinement`)

- [x] Vitest render: the Hero has a button named "Contact me"
- [ ] R12.3's criterion holds: clicking it lands on Contact centred; under reduced motion the jump is instant
- [ ] Pressing it shows a Ripple from the pointer that stays inside the button (R13.2, carried from task 08)
- [ ] Hovering lifts it 2px; keyboard focus shows a visible ring and Enter activates it
- [ ] In Chrome it shows the same liquid glass as the header pill; in Safari and Firefox it is blurred and readable
- [x] `npm run check` passes

_Unverified:_ the click-centres/instant-under-reduced-motion, Ripple inside the button, 2px hover lift, focus ring with Enter, and Chrome/Safari/Firefox glass items await the user's browser pass (Vitest covers only the scroll options and target, not a real click).
