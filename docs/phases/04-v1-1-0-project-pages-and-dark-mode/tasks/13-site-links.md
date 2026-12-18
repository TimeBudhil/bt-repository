# 13: Site links

**What to build:** One link component serves thoughts, `page.md` and SiteLink (D57). Site paths are router links that stay in the tab and play the transition. Full URLs open in a new tab with rel noreferrer and an SVG up-right icon. A Markdown link to a missing thought, project or section fails the content check, and a SiteLink `to` must be a literal that a Vitest scan checks (D72).

**Blocked by:** 10

**Covers:** R17.1, R17.2, R17.3, R17.4

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R17.1 and R17.2 hold in render tests: an internal link is a router link with no `target`; an external one has `target="_blank"`, `rel="noreferrer"` and the icon
- [x] R17.3's criterion holds: SiteLink matches both for an internal and an external `to`
- [x] R17.4's criterion holds: a Markdown link to `/thoughts/nope` fails the content check
- [x] The SiteLink scan fails on `to="/projects/nope"` and on a non-literal `to`
- [ ] Clicking an internal link plays the circle reveal (manual)
- [x] npm run check passes

_Unverified:_ manual check by Budhil: clicking an internal link plays the circle reveal (no headless runs).
