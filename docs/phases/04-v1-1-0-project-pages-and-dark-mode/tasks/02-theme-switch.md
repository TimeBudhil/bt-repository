# 02: Theme switch and remembered theme

**What to build:** Add the theme switch, a sun/moon SVG icon button at the right end of the header pill on every page and width. Clicking it or pressing Enter or Space flips the theme attribute on the root and keeps `aria-pressed` in step. The choice is stored under `theme` in local storage, and a small inline script in the page head applies a stored dark before first paint. With nothing stored, or storage blocked, the site is light whatever the OS says (D16, D70).

**Blocked by:** None (can start immediately)

**Covers:** R10.6, R10.7, R10.8, N2.8 [theme switch]

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] Pure theme-resolution test: stored dark gives dark; nothing stored, blocked storage or OS dark gives light (R10.6, R10.8)
- [x] R10.7's criterion holds in a render test: click and Enter flip `data-theme` and `aria-pressed` matches
- [x] N2.8's criterion holds for the theme switch: it has an accessible name (render test)
- [ ] A first visit with the OS set to dark renders light (manual)
- [ ] After choosing dark, a reload renders dark with no flash of light (manual)
- [ ] The switch shows at 375px and 1280px, on the main page and a thought page (manual)
- [x] npm run check passes

_Unverified:_ manual check by Budhil: first visit with OS dark renders light; reload after choosing dark has no flash; switch visible at 375px and 1280px on main and thought pages. The dark token block comes from another task, so the colours only change once it merges.
