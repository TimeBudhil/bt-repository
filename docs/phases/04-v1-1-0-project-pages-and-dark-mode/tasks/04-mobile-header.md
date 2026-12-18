# 04: Mobile header

**What to build:** Below 640px the header pill shows BT, the theme switch and an SVG menu icon (hamburger, an X while open) with an accessible name; from 640px the nav links show and the menu icon is hidden (D53). The icon opens the glass sheet, still the native dialog (D14), in the same glass as the pill: liquid glass in light, frosted in dark (D67). Tapping a link closes the sheet and scrolls to its section.

**Blocked by:** 02, 03

**Covers:** R5.5, N2.8 [menu icon]

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] Render test: the menu icon has an accessible name and toggles hamburger and X (R5.5, N2.8)
- [x] Render test: the glass sheet uses liquid glass in light and the frosted mode in dark
- [ ] At 639px the icon shows and the links are hidden; at 640px the links show (manual)
- [ ] At 375px tapping a link closes the sheet and scrolls to its section (manual)
- [ ] The sheet's links are readable over the blobs in the light and dark theme (manual)
- [x] npm run check passes

_Unverified:_ manual check by Budhil: the 639px/640px switch, tapping a link at 375px, and sheet link readability over the blobs in light and dark (iPhone and Mac).
