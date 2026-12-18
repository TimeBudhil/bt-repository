# 01: Dark token block

**What to build:** Add the P1a dusk palette (D65) as one dark-theme token block in the tokens file, with the blob screen-blend as a token (normal in light) plus the nav hover/active, contact hover, band, grain, spill and glass tokens. Setting the theme attribute on the root recolours every page with no component edits (D6). Values come from the prototype d60-dark-type-glass (P1a block plus its shared dark block).

**Blocked by:** None (can start immediately)

**Covers:** R10.5, N2.6

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R10.5's criterion holds: a scan finds the dark token block and no colour literal outside the tokens file
- [x] The blob blend token is `normal` in light and the P1a screen blend in dark (token test)
- [x] N2.6's criterion holds: each dark text token is at least 4.5:1 on each dark background token (contrast test)
- [ ] Setting `data-theme='dark'` by hand recolours every page, blobs, band, frosted surfaces and spill included (manual)
- [x] npm run check passes

_Unverified:_ the data-theme=dark recolour item is a manual check by Budhil.
