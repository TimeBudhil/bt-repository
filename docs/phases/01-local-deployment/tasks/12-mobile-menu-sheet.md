# 12: Mobile menu sheet

**What to build:** Below 768px, the glass header pill shows BT and a menu button instead of the links (D10). The button opens a native `<dialog>` via `showModal()` styled as a glass sheet with the nav links (D14); Esc or the close button closes it, and picking a link closes it and then scrolls to that section.

**Blocked by:** 11

**Covers:** R5.5

**Status:** `✅` verified (branch `phase/01-local-deployment`)

- [x] R5.5's criterion holds: at 375px the links are reachable through the menu, and tapping one closes the sheet and scrolls to its section
- [x] Esc closes the sheet and focus returns to the menu button
- [x] While the sheet is open, Tab stays inside it
- [x] At 768px and wider the menu button is hidden and the links show in the pill

_Verified 2026-12-07 on the preview build of `phase/01-local-deployment` (after the menu-focus and deep-link fixes):_ Budhil's browser pass plus a headless-Chrome script run by Claude: at 375px Menu shows and the pill links hide; picking Contact closes the sheet and scrolls there; Esc, Close and a backdrop click each close it and return focus to Menu; at 800px Menu hides and the links show. Tab cycles Close → links and, past the last link, leaves only to the browser UI (native `showModal()`: the page behind is inert, no page element outside the sheet gets focus).
