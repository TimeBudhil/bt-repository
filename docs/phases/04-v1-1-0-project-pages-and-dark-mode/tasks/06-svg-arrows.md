# 06: SVG arrows and icons

**What to build:** Replace every arrow glyph with an inline SVG: the up-right and right arrows in components and the CSS hover-nudge pseudo-element arrows. The nudge keeps its transform-only motion (D19, D62), so no platform can render an arrow as an emoji.

**Blocked by:** None (can start immediately)

**Covers:** R13.8

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R13.8's criterion holds: a scan finds no up-right or right arrow character in `src/` components or CSS
- [x] The nudge animation still moves with transform only (existing motion scan passes)
- [ ] On iOS the project and contact arrows render as line icons (manual)
- [x] npm run check passes

_Unverified:_ iOS line-icon rendering of the project and contact arrows: manual check by Budhil
