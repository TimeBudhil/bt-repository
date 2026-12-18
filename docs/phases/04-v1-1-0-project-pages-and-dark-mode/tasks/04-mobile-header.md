# 04: Mobile header

**What to build:** Below 640px the header pill shows BT, the theme switch and an SVG menu icon (hamburger, an X while open) with an accessible name; from 640px the nav links show and the menu icon is hidden (D53). The icon opens the glass sheet, still the native dialog (D14), in the same glass as the pill: liquid glass in light, frosted in dark (D67). Tapping a link closes the sheet and scrolls to its section.

**Blocked by:** 02, 03

**Covers:** R5.5, N2.8 [menu icon]

**Status:** `🟡` in progress (branch `phase/04-v1-1-0-project-pages-and-dark-mode-t04`)

- [ ] Render test: the menu icon has an accessible name and toggles hamburger and X (R5.5, N2.8)
- [ ] Render test: the glass sheet uses liquid glass in light and the frosted mode in dark
- [ ] At 639px the icon shows and the links are hidden; at 640px the links show (manual)
- [ ] At 375px tapping a link closes the sheet and scrolls to its section (manual)
- [ ] The sheet's links are readable over the blobs in the light and dark theme (manual)
- [ ] npm run check passes
