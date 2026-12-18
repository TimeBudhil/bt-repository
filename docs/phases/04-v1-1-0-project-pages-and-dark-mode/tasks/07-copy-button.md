# 07: Copy button


**What to build:** Turn the Contact email item into the copy button (D61): a button with a copy icon (two overlapping squares) that copies the address, swaps the copy icon for an SVG checkmark for 2s while the handle text and the button width stay the same, announces Copied in an aria-live region (amended 2026-12-17), and selects the address if the clipboard rejects. It has no href, no mailto and no new tab.

**Blocked by:** None (can start immediately)

**Covers:** R6.6, N2.8 [copy button]

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R6.6's criterion holds in a render test: click calls `clipboard.writeText` with the address, the checkmark replaces the copy icon with the handle text unchanged, and Copied is in an `aria-live` region
- [x] A rejected write selects the address (render test)
- [x] The item has no `href` (render test)
- [x] N2.8's criterion holds for the copy button: it has an accessible name (render test)
- [x] The checkmark returns to the copy icon after 2s (fake-timer test)
- [ ] The button width does not change when copied (manual)
  _Unverified:_ manual check by Budhil
- [x] npm run check passes
