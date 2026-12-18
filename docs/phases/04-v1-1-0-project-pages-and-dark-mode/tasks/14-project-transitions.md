# 14: Faster transitions for projects


**What to build:** Extend the page transition between the main page and project pages, on pointer (non-touch) devices only; on touch devices (coarse pointer, no hover) pages switch instantly with the same focus and scroll landing (D27, amended 2026-12-17): circle reveal on opening, terracotta spill then reveal on going back, landing on Projects (D26). The spill uses the --spill token so it follows the theme (D65). Reveal and spill shorten to about 300ms (D23, D27, D71), and once the main page settles, the thought chunk and each featured project's page chunk are prefetched in idle time.

**Blocked by:** 10

**Covers:** R13.6, N1.6

**Status:** `✅` verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] Pure test: main page to project page gives open, and back gives back (transition kind)
- [x] The spill reads the `--spill` token and no colour literal (token scan)
- [x] Test: prefetch targets the thought chunk and each featured project's chunk, in idle time
- [x] Pure test: on a touch device the transition kind is none for every navigation, and pointer devices keep open/back
- [x] R13.6's criterion holds: on a desktop, opening and leaving a thought and a project shows both transitions; on a phone they switch instantly and back still lands on the section (manual)
- [x] N1.6's criterion holds under Chrome mid-tier mobile throttling: the heading shows within 300ms of the tap (manual)
- [x] npm run check passes

_Checked:_ by Budhil on 2026-12-17: transitions play on the Mac and pages switch instantly and load quickly on the iPhone for thoughts and projects. N1.6 was confirmed on a real phone, not under Chrome throttling; headless Chromium at 4x CPU measured ~125ms to the project heading after the slow-load fix.
