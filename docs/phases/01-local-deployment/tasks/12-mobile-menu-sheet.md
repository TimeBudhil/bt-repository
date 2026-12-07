# 12: Mobile menu sheet

**What to build:** Below 768px, the glass header pill shows BT and a menu button instead of the links (D10). The button opens a native `<dialog>` via `showModal()` styled as a glass sheet with the nav links (D14); Esc or the close button closes it, and picking a link closes it and then scrolls to that section.

**Blocked by:** 11

**Covers:** R5.5

**Status:** `🔵` built, not verified (branch `phase/01-local-deployment`)

- [ ] R5.5's criterion holds: at 375px the links are reachable through the menu, and tapping one closes the sheet and scrolls to its section
- [ ] Esc closes the sheet and focus returns to the menu button
- [ ] While the sheet is open, Tab stays inside it
- [ ] At 768px and wider the menu button is hidden and the links show in the pill

_Unverified:_ Item 1 (375px tap closes the sheet and scrolls): needs a real browser at 375px; only the reduced-motion scroll helper and the server-rendered markup are unit-tested.
_Unverified:_ Item 2 (Esc closes, focus returns to the menu button): native `<dialog>` behaviour, no browser run here (jsdom not installed, X1).
_Unverified:_ Item 3 (Tab stays inside the open sheet): needs a browser; relies on `showModal()` making the page inert.
_Unverified:_ Item 4 (button hidden and links shown at 768px and wider): markup carries `md:hidden` / `hidden md:flex`, but rendered visibility needs a browser pass.
