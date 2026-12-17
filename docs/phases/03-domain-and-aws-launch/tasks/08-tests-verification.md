# 08: Tests and verification pass

**What to build:** once the site is live, and only after Budhil confirms it should start (D51): write the Vitest tests at the three seams (the CloudFront Function's handler with request events for apex, www, extensionless, nested thought and asset paths; the build output's head tags, robots.txt, favicons and OG card; a thought page's tab title, its robots meta tag and their restore), then run the verification pass on production and move the phase's rows from `🔵` to `✅`. The tests reach `main` in a second, small PR.

**Blocked by:** 07

**Covers:** N1.1, R9.3, R9.4, R9.5, R9.6, R9.7, R9.8, R14.1, R14.2, R14.3, N4.1, N4.2, N4.3, N4.4, N6.1, N7.1, N7.2, N7.3

**Status:** `🟡` in progress (branch `phase/03-domain-and-aws-launch-t08`)

- [ ] Budhil has confirmed the pass may start
- [ ] The function, build-output and thought-title tests (title and the robots `noindex` meta tag, both removed on leaving) pass in `npm run check`
- [ ] Each row's acceptance criterion (R9.3–R9.8, N4.3, N4.4, N7.1–N7.3) holds on production through the deploy guide's checklist (N4.4 by the robots meta tag in the open thought page), including a phase-branch release failing (R9.6) and a merge alone leaving production unchanged (R9.3)
- [ ] N1.1's criterion holds: Lighthouse mobile Performance ≥ 95 and LCP < 2.5s; N4.1's criterion holds: Lighthouse SEO ≥ 95 and LinkedIn Post Inspector shows the OG card
- [ ] N6.1's criterion holds: the distribution shows the Free plan and the budget exists
