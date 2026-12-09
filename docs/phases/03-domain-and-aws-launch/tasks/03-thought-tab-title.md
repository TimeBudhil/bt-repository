# 03: Thought tab title

**What to build:** opening a thought page sets the browser tab title to `<thought title> · <profile name>`; leaving it (back to the main page, or to the 404) restores the profile title from the existing profile title helper (D47, R3.4).

**Blocked by:** None (can start immediately)

**Covers:** N4.1 [thought title]

**Status:** `🔵` built, not verified (branch `phase/03-domain-and-aws-launch`)

- [ ] Opening a thought shows `<thought title> · Budhil Thijm` in the tab
- [ ] Going back to the main page shows `Budhil Thijm` again
- [ ] Opening an unknown slug doesn't leave a thought's title in the tab
- [x] `npm run check` passes

_Unverified:_ the first three items are browser-tab checks that the user verifies in `npm run dev`: open `/thoughts/<slug>` and read the tab (expect `<thought title> · Budhil Thijm`), click "Back to thoughts" (expect `Budhil Thijm`), then open `/thoughts/nope` (expect `Budhil Thijm`, no thought title).
