# 04: Contact me button

**What to build:** A "Contact me →" button in the shared liquid glass (D25) sits under the Status line in the Hero, text `--ink-strong` 15px medium. Clicking it scrolls Contact into view centred: smoothly normally, instantly under reduced motion (D9). It lifts 2px on hover.

**Blocked by:** 02

**Covers:** R12.3

**Status:** `✅` verified (branch `phase/02-refinement`)

- [x] Vitest render: the Hero has a button named "Contact me"
- [x] R12.3's criterion holds: clicking it lands on Contact centred; under reduced motion the jump is instant
- [x] Pressing it shows a Ripple from the pointer that stays inside the button (R13.2, carried from task 08)
- [x] Hovering lifts it 2px; keyboard focus shows a visible ring and Enter activates it
- [x] In Chrome it shows the same liquid glass as the header pill; in Safari and Firefox it is blurred and readable
- [x] `npm run check` passes

_Note:_ all browser items passed the user's browser pass (2026-12-08).
