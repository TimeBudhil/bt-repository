# 14: Faster transitions for projects

**What to build:** Extend the page transition between the main page and project pages: circle reveal on opening, terracotta spill then reveal on going back, landing on Projects (D26). The spill uses the --spill token so it follows the theme (D65). Reveal and spill shorten to about 300ms (D23, D27, D71), and once the main page settles, the thought chunk and each featured project's page chunk are prefetched in idle time. R13.6's text still names terracotta; build on the token.

**Blocked by:** 10

**Covers:** R13.6, N1.6

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] Pure test: main page to project page gives open, and back gives back (transition kind)
- [x] The spill reads the `--spill` token and no colour literal (token scan)
- [x] Test: prefetch targets the thought chunk and each featured project's chunk, in idle time
- [ ] R13.6's criterion holds: opening and leaving a thought and a project shows both transitions (manual)
- [ ] N1.6's criterion holds under Chrome mid-tier mobile throttling: the heading shows within 300ms of the tap (manual)
- [x] npm run check passes

_Unverified:_ manual check by Budhil (R13.6 both transitions for a thought and a project; N1.6 heading within 300ms under Chrome mid-tier mobile throttling).
