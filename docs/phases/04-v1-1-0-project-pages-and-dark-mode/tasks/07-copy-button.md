# 07: Copy button

**What to build:** Turn the Contact email item into the copy button (D61): a button with a copy icon (two overlapping squares) that copies the address, shows Copied in place of the handle for 2s in an aria-live region, and selects the address if the clipboard rejects. It has no href, no mailto and no new tab.

**Blocked by:** None (can start immediately)

**Covers:** R6.6, N2.8 [copy button]

**Status:** `🟡` in progress (branch `phase/04-v1-1-0-project-pages-and-dark-mode-t07`)

- [ ] R6.6's criterion holds in a render test: click calls `clipboard.writeText` with the address and Copied shows in an `aria-live` region
- [ ] A rejected write selects the address (render test)
- [ ] The item has no `href` (render test)
- [ ] N2.8's criterion holds for the copy button: it has an accessible name (render test)
- [ ] Copied returns to the handle after 2s (fake-timer test)
- [ ] npm run check passes
