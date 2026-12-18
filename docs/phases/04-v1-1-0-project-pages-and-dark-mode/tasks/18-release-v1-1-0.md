# 18: v1.1.0 release and verification

**What to build:** Close the phase: confirm project code stays out of the main bundle, run Budhil's manual pass, and publish release v1.1.0 (D34), which deploys production.

**Blocked by:** 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 16, 17

**Covers:** N1.8, N2.7

**Status:** `✅` verified

- [x] Build-output test: project code is in separate chunks outside the main bundle, and N1.2 still passes (N1.8)
- [x] Lighthouse mobile Performance is at least 95 on a production project page (manual)
- [x] N2.7's criterion holds: Lighthouse Accessibility is 100 on the main page and a project page, in light and dark (manual)
- [x] LinkedIn Post Inspector and `curl` on a project URL show that project's tags, covering task 15's moved checks (manual)
- [x] Phase acceptance holds: v1.1.0 is live at www.budhilthijm.com, a project page and its preview work, the theme switch flips to the P1a dark theme with no flash (a brief white canvas in Safari is accepted), the pill, Contact me button and menu sheet are liquid glass in light and frosted in dark (manual)
- [x] Lighthouse SEO is at least 95 and LinkedIn Post Inspector shows the new card on the main URL, covering task 16's moved check (manual)
- [x] Release `v1.1.0` is published
- [x] npm run check passes
