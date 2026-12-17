# 08: Tests and verification pass

**What to build:** once the site is live, and only after Budhil confirms it should start (D51): write the Vitest tests at the three seams (the CloudFront Function's handler with request events for apex, www, extensionless, nested thought and asset paths; the build output's head tags, robots.txt, favicons and OG card; a thought page's tab title, its robots meta tag and their restore), then run the verification pass on production and move the phase's rows from `🔵` to `✅`. The tests reach `main` in a second, small PR.

**Blocked by:** 07

**Covers:** N1.1, R9.3, R9.4, R9.5, R9.6, R9.7, R9.8, R14.1, R14.2, R14.3, N4.1, N4.2, N4.3, N4.4, N6.1, N7.1, N7.2, N7.3

**Status:** `✅` verified (branch `phase/03-domain-and-aws-launch`)

- [x] Budhil has confirmed the pass may start
- [x] The function, build-output and thought-title tests (title and the robots `noindex` meta tag, both removed on leaving) pass in `npm run check`
- [x] Each row's acceptance criterion (R9.3–R9.8, N4.3, N4.4, N7.1–N7.3) holds on production through the deploy guide's checklist (N4.4 by the robots meta tag in the open thought page), including a phase-branch release failing (R9.6) and a merge alone leaving production unchanged (R9.3)
- [x] N1.1's criterion holds: Lighthouse mobile Performance ≥ 95 and LCP < 2.5s; N4.1's criterion holds: Lighthouse SEO ≥ 95 and LinkedIn Post Inspector shows the OG card
- [x] N6.1's criterion holds: the distribution shows the Free plan and the budget exists

_Verified 2026-12-17:_
- curl on production: R9.4 (http apex ends at `https://www.budhilthijm.com/ 200`), R9.5 (`/thoughts/a-free-heart` 200), R9.7 (`no-cache` index.html, `max-age=31536000, immutable` hashed asset, `max-age=604800` font), R9.8 (`/assets/nope.js` 404), N4.2, N4.3 (5 AI crawlers blocked, Googlebot/Bingbot not), N7.1 (four security headers; distribution uses Managed-SecurityHeadersPolicy); R14.2 (`git check-ignore` prints the path).
- R9.6: pre-release `v0.0.1-test` on a branch not on main; deploy run 50170488189 failed at "Require the release commit to be on main" ("not on main; nothing was uploaded"), upload and invalidation steps skipped; release, tag and branch deleted.
- R9.3: `deploy.yml` triggers only on `release: published`; no deploy run has event `push`. Publishing a release goes live: `gh run list --workflow deploy.yml` shows `release` runs 48241866603 (v1.0.0, success, 2026-12-09) and 48640061539 (v1.0.1, success, 2026-12-10); the only failure is 50170488189 (the R9.6 `v0.0.1-test` run).
- N7.2 (AWS CLI, read-only): Block Public Access all four on; bucket policy allows only `cloudfront.amazonaws.com` with SourceArn on the distribution; direct S3 URL 403.
- N7.3: trust policy limited to the GitHub OIDC provider, `aud` sts.amazonaws.com, `sub` this repo's `refs/tags/v*`; one inline policy with S3 List/Put/Get/Delete on the site bucket and `cloudfront:CreateInvalidation` on the distribution only; repo secrets are only role ARN, bucket and distribution ID.
- N4.4: Budhil saw the robots `noindex` meta tag on an open thought page.
- N1.1 / N4.1: Budhil on pagespeed.web.dev (mobile): Performance 100, LCP 0.9 s, SEO 100; LinkedIn Post Inspector shows the OG card.
- N6.1: Budhil saw the Free plan in the CloudFront console; budget `bt-portfolio-site` $2/month with 50%/80% actual and 100% forecast alerts.
- R14.1 / R14.3 (read `docs/DEPLOY.md`, gitignored): each step names the console page (for example Route 53 > Registered domains, CloudFront > Create distribution, IAM > Identity providers) and the exact values to enter (region `us-east-1`, plan Free, cache policy CachingOptimized, trust-policy subject `ref:refs/tags/v*`), with placeholders for account values. Section 14 gives each check as a copy-pasteable command (curl for R9.4, R9.5, R9.7, R9.8, N4.3, N7.1, N7.2) with a `# expect:` line under it; the by-hand checks (R9.6, N4.4) say what to do and what to see. Budhil followed this guide to the live v1.0.0 (task 07).
- N4.2 (browser tab): Budhil confirmed on 2026-12-17 that the tab on https://www.budhilthijm.com shows the BT icon.
