# Phase 03: Domain and AWS launch

_Written 2026-12-08 · closes R9.3, R9.4, R9.5, R9.6, R9.7, R9.8, R14 · checks N1.1, N4, N6.1, N7 · decisions D7, D11, D24, D31, D32, D33, D34, D35, D36, D37, D38, D39, D40, D41, D42, D43, D44, D45, D46, D47, D48, D49, D50, D51, D52 · blocked by: 02 · status `🟡`_

## Problem Statement

The site is finished locally but nobody can visit it. budhilthijm.com isn't registered, there is no AWS hosting, and nothing ships a build to production. Link previews show nothing, the tab has no favicon, nothing tells crawlers what they may read, and Budhil has no written path through the AWS console to set it all up or rebuild it later.

## Solution

Budhil registers budhilthijm.com in Route 53 and builds the hosting by hand from a gitignored deploy guide: a private S3 bucket behind a CloudFront distribution on the Free plan, with an ACM certificate, a CloudFront Function for deep links and the apex redirect, security headers, DNS records, a GitHub OIDC deploy role and an AWS Budget. A separate deploy workflow publishes the site whenever Budhil publishes a Release whose tag is on `main`. The repo gains the launch extras that ship with the build: Open Graph and canonical tags with an OG card, a favicon, robots.txt that blocks AI crawlers, and a tab title per thought. Tasks land `🔵` while Budhil troubleshoots the deployment; one final task writes the tests and runs the verification pass once the site is live.

## User Stories

1. As Budhil, I want a step-by-step deploy guide that names each console page and the exact values to enter, so that I can set up AWS without guessing (R14.1).
2. As Budhil, I want the deploy guide to start with registering budhilthijm.com in Route 53, which also creates its hosted zone, so that DNS is ready for the later steps (R14.1, D30).
3. As Budhil, I want the guide to check that my account can use CloudFront's flat-rate plans before I create the distribution, so that I don't find out halfway through (R14.1, D38).
4. As Budhil, I want the guide to have me request an ACM certificate in `us-east-1` covering both budhilthijm.com and www.budhilthijm.com, validated through Route 53, so that CloudFront can serve HTTPS on both names (R14.1, R9.4, D42).
5. As Budhil, I want the guide to have me create a private bucket in `us-east-1` with Block Public Access on, so that nobody can read the bucket directly (R14.1, N7.2, D7).
6. As Budhil, I want the guide to give me the bucket policy that lets only the distribution's origin access control read objects and list the bucket, so that the site works and missing files return 404 (R14.1, R9.8, D37).
7. As Budhil, I want the guide to have me create the distribution on the Free plan with both domain names, the certificate, HTTP-to-HTTPS redirect and the origin access control, so that the site is served cheaply over HTTPS (R14.1, R9.4, D38, N6.1).
8. As Budhil, I want the guide to have me paste the committed CloudFront Function and attach it on viewer request, so that deep links and the apex redirect work (R14.1, R9.4, R9.5, D33, D44).
9. As Budhil, I want the guide to have me attach the managed security headers policy to the default behaviour, so that every response carries the security headers (R14.1, N7.1, D40).
10. As a visitor with a thought open, I want the page to carry a robots `noindex` meta tag, so that thought pages stay out of search results (N4.4, D39).
11. As Budhil, I want the guide to have me create alias records for the apex and www pointing at the distribution, so that both names reach the site (R14.1, R9.4).
12. As Budhil, I want the guide to have me add GitHub's OIDC provider and a deploy role that trusts only this repo's `v*` release tags and may only write the site bucket and invalidate the distribution, so that no access keys exist and a leak can't reach anything else (R14.1, N7.3, D31).
13. As Budhil, I want the guide to have me store the role ARN, bucket name and distribution ID as GitHub repo secrets, so that the deploy workflow finds them without exposing them (R14.1, D42).
14. As Budhil, I want the guide to have me create an AWS Budget that alerts above $2/month, so that I hear about unexpected cost (R14.1, N6.1).
15. As Budhil, I want the guide to walk me through publishing release `v1.0.0`, so that the first deploy is a known path (R14.1, R9.3, D34).
16. As Budhil, I want the guide to explain rollback: merge a revert and publish a new patch release, or re-run an earlier release's workflow run, so that a bad release is quick to undo (R14.1, F1.9).
17. As Budhil, I want account-specific values in the guide shown as `<PLACEHOLDER>`s, so that the steps stay correct for any account (R14.1).
18. As Budhil, I want the deploy guide gitignored, so that it stays my own notes and never reaches the public repo (R14.2, D32).
19. As Budhil, I want the guide to end with a checklist of copy-pasteable `curl` commands and their expected results, so that I can confirm the launch in a minute (R14.3).
20. As Budhil, I want publishing a Release to build and deploy the site with no manual step, so that shipping is one click (R9.3, D34, F1.2).
21. As Budhil, I want a merge to `main` alone to leave production unchanged, so that I choose when visitors see changes (R9.3, D34, D11).
22. As Budhil, I want a release tagged on a commit that isn't on `main` to fail before anything is uploaded, so that code that never passed the PR check can't ship (R9.6, D34, F1.3).
23. As Budhil, I want the deploy job to sign in through OIDC with no stored keys, so that there's nothing to leak or rotate (N7.3, D31, F1.4).
24. As Budhil, I want the deploy job to run only the build, since `main` already passed `check`, so that deploys are fast (D42, F1.5).
25. As a visitor, I want hashed assets cached for a year and `index.html` never cached, so that repeat visits are fast and a new release shows up right away (R9.7, D36, F1.6).
26. As a visitor, I want the fonts cached for a week, so that pages render quickly without the fonts going stale forever (R9.7, D36, D24).
27. As a visitor arriving during a deploy, I want `index.html` uploaded only after the files it points at, so that I never load a page with missing assets (D45, F1.6).
28. As Budhil, I want files no longer in the build deleted from the bucket, so that the bucket matches the release (R9.3, D35).
29. As a visitor, I want each release to invalidate the cache, so that I see the new site at once (R9.3, D36, F1.7).
30. As Budhil, I want a failed deploy to email me through GitHub and a re-run to redeploy the same release, so that failures don't go unnoticed and recovery is one click (D41, F1.8).
31. As a visitor, I want https://www.budhilthijm.com to serve the site, and the apex domain and http to redirect there, so that every way of typing the address works (R9.4, D33).
32. As a visitor, I want refreshing or opening a link to `/thoughts/<slug>` to load that thought, so that deep links work (R9.5, D33).
33. As a visitor, I want a mistyped path to show the site's 404 page, so that I can get back home (R9.5, D33).
34. As a visitor, I want a missing file to return 404 rather than 403, so that broken links say what they are (R9.8, D37).
35. As a visitor opening an S3 object URL directly, I want to be refused, so that the bucket isn't a second public copy of the site (N7.2).
36. As a recruiter sharing the link on LinkedIn or Slack, I want a preview card with Budhil's name and tagline, so that the link looks credible (N4.1, D43, D46, D49).
37. As a search engine, I want a canonical URL on the page, so that I index one address (N4.1, D46).
38. As a visitor with a thought open, I want the tab to show the thought's title and Budhil's name, and the name alone again when I go back, so that tabs are easy to tell apart (N4.1, D47).
39. As a visitor, I want a BT favicon in the tab and on an iOS home screen, so that the site is recognisable (N4.2, D48).
40. As Google or Bing, I want robots.txt to let me crawl, so that recruiters can find Budhil by name (N4.3, D39).
41. As a known AI crawler, I want robots.txt to tell me to stay out, so that the site isn't scraped for training by well-behaved bots (N4.3, D39).
42. As Budhil, I want thought pages to carry `noindex` while the main page doesn't, so that thoughts stay out of search while the site stays findable (N4.4, D39).
43. As a visitor, I want every response to carry the security headers, so that the site can't be framed or MIME-sniffed and stays on HTTPS (N7.1, D40).
44. As Budhil, I want CloudFront on the Free plan and an AWS Budget alert, so that bot traffic can't run up a bill and costs stay under $2/month apart from the domain (N6.1, D38).
45. As a visitor on a phone, I want the live site to load fast, so that I don't leave before it renders (N1.1).
46. As Budhil, I want the automated tests and the full verification pass to run only after the site is live and I've confirmed, so that I can troubleshoot the deployment by hand first (D51).

## Implementation Decisions

- **Hosting shape:** a private S3 bucket behind one CloudFront distribution with origin access control, TLS from ACM, domain and DNS in Route 53, canonical URL https://www.budhilthijm.com (D7). The bucket and certificate live in `us-east-1` (D42). The distribution is on CloudFront's flat-rate Free plan (D38).
- **Made by hand:** every AWS resource is created in the console by Budhil from the deploy guide; no infrastructure-as-code (D32, X15). The domain is registered in Route 53, which creates its hosted zone (D30).
- **Deploy guide:** one gitignored Markdown file in `docs/`, written in console order: domain, certificate, bucket and policy, distribution (Free plan check first), function, the managed security headers policy, DNS records, OIDC provider and deploy role, repo secrets, budget, first release, rollback, then the curl checklist (R14.1–R14.3, D32). Account-specific values are `<PLACEHOLDER>`s. Because it's gitignored, it is written in the main checkout's `docs/`, not inside a task worktree, and committed tasks refer to it only by path.
- **Release trigger:** a separate deploy workflow runs on `release: published` for semver tags `vX.Y.Z`, v1.0.0 at launch; pushes to `main` don't deploy (D34, D11, F1.2). Its first step fails unless the tagged commit is reachable from `main`, which needs full history in the checkout (R9.6, F1.3). A redeploy is a re-run of that release's workflow run (D34, F1.8).
- **Workflow shape:** inline steps in the deploy workflow, signing in with `aws-actions/configure-aws-credentials` through OIDC and using the AWS CLI already on the runner (D50, D31, F1.4). The role ARN, bucket and distribution ID come from repo secrets (D42). The job runs `npm run build` only (D42, F1.5). One deploy runs at a time; a second release waits (D52).
- **Upload order and caching:** hashed `/assets` go up with `max-age=31536000, immutable` and `/fonts` with `max-age=604800`; then `index.html` and the other root files (robots.txt, favicons, OG card) with `no-cache`, so a change to any of them shows up on the next visit; then files no longer in the build are deleted; then `/*` is invalidated (D45, D36, D52, D35, F1.6, F1.7).
- **Deploy role:** trusts GitHub's OIDC provider for `repo:TimeBudhil@71571047/bt-repository@1487207396:ref:refs/tags/v*` only (the repo uses GitHub's immutable OIDC subject); its permissions are listing, writing and deleting objects in the site bucket and creating invalidations on the distribution (D31, N7.3).
- **CloudFront Function:** one committed JS file for the CloudFront Functions runtime, run on viewer request (D44, D33). A request whose host is the apex gets a 301 to the same path on www; a path whose last segment has no file extension is rewritten to `/index.html`; anything else passes through, so a missing asset reaches S3 and returns 404 (D33, D37). The guide says to paste it into the console; changing the file means pasting it again.
- **Headers:** the managed SecurityHeadersPolicy on the default behaviour, the only one (D40); the Free plan offers no custom response headers policy, so thought pages are kept out of search by a `<meta name="robots" content="noindex">` the thought page adds in JavaScript and removes on leaving (D39, N4.4).
- **Open Graph and canonical:** all of them sit in `index.html` next to the existing title and description: canonical and `og:url` with the site URL written in, `og:title` and `og:description` reusing the profile placeholders the build already fills, `og:type`, and `og:image` pointing at the OG card by absolute URL (D46, D43). No per-thought tags and no prerendering (D43, X13).
- **OG card:** a committed 1200×630 SVG source with the name and tagline in Newsreader on the sand background, using the token values, converted once to a committed PNG with an npx tool; no dependency is added (D49). VISUAL-IDENTITY is the source of its colours and type.
- **Thought title:** a thought page sets the tab title to `<thought title> · <profile name>` and restores the profile title when it unmounts (D47). The profile title keeps coming from the existing profile title helper (R3.4).
- **Favicon:** an SVG BT monogram on sand plus a 180×180 apple-touch PNG, linked from `index.html` (D48).
- **robots.txt:** a static file shipped with the build: no rule against search engines, and `Disallow: /` for known AI crawlers (GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-Web, anthropic-ai, CCBot, Google-Extended, Applebot-Extended, PerplexityBot, Bytespider, meta-externalagent and similar) (D39). No sitemap (X9).
- **Monitoring:** GitHub's failed-workflow email only (D41, X11).
- **Flow:** the deploy follows F1.1–F1.9 of the release and deploy flow.
- **Merge mode:** by hand (D21); the phase branch reaches `main` through a PR that passes `check` (D11).

## Testing Decisions

- **Seam:** none during the build (D51). Tasks land `🔵` while Budhil deploys and troubleshoots by hand. A final task, started only after Budhil confirms the site is live, writes the automated tests at three seams and runs the verification pass: the CloudFront Function's handler called with request events in Vitest (catches rewrite and redirect mistakes; misses CloudFront's runtime quirks); the build output (built `index.html` head tags, and robots.txt, favicons and OG card present in the output; catches missing or wrong tags; misses how crawlers read them); and a render test of a thought page's tab title (catches the title and its restore; misses real browser tabs).
- **Fixtures:** request events for the apex host, the www host, an extensionless path, a nested thought path and an asset path; the existing thought fixtures for the title test; the real build output for the head-tag checks.
- **Checks:** R9.3: publishing `v1.0.0` deploys with no manual step, and a later merge to `main` alone changes nothing on production. R9.4: `curl -I http://budhilthijm.com` ends at `https://www.budhilthijm.com` with 200. R9.5: refreshing `/thoughts/<slug>` returns 200; the function test covers the rewrite. R9.6: a release tagged on a phase branch fails at its first step and the bucket is unchanged. R9.7: `curl -I` shows the three Cache-Control values. R9.8: `/assets/nope.js` returns 404. R14.1: following the guide produced the working deploy. R14.2: `git check-ignore docs/DEPLOY.md` prints the path. R14.3: every checklist line is a command with an expected result. N1.1: Lighthouse mobile Performance ≥ 95 and LCP < 2.5s on production. N4.1: Lighthouse SEO ≥ 95 on the main page, LinkedIn Post Inspector shows the card, the build-output test finds the tags, the title test passes. N4.2: the favicon returns 200 and shows in the tab. N4.3: production robots.txt blocks each listed AI crawler and not Googlebot or Bingbot. N4.4: an open thought page has `<meta name="robots" content="noindex">` in its head and the main page doesn't; the thought-title test covers adding and removing it. N6.1: the distribution shows the Free plan and the budget exists. N7.1: `curl -I` shows the four security headers. N7.2: a direct S3 object URL returns 403. N7.3: the trust policy names only the `v*` tag subject, the permissions are the listed ones, and the repo has no AWS key secrets.
- **Acceptance for the phase:** publishing release `v1.0.0` makes https://www.budhilthijm.com serve the site; the deploy guide's curl checklist passes (http and apex redirect, a refreshed thought returns 200, its open page carries the robots `noindex` meta tag, a missing file returns 404, security headers present); Lighthouse mobile Performance is ≥ 95 on production.
- **Prior art:** the font preload check in the typography tests reads the built `index.html`, the pattern for the head-tag checks; the profile meta tests cover the title helper; the thoughts section tests render thought content with fixtures.

## Out of Scope

- Staging environment (X8), sitemap (X9), paid bot management (X10), uptime monitoring (X11), reloading stale tabs after a deploy (X12), per-thought link previews (X13), release-notes automation (X14), infrastructure as code (X15), email at the domain (X7).
- Visit analytics (S6) and RSS (S5): wait until after launch.
- Dark mode (S8–S12): not planned.

## Further Notes

- The flat-rate plans can't be used by accounts on the AWS Free Tier; the guide checks this before the distribution step, and if the account can't use them, Budhil stops and the plan choice (D38) is revisited with `/amend`.
- The deploy guide lives only on Budhil's machine; implementers working in worktrees can't see it. Its task is written in the main checkout.
- The first release is the end-to-end test of the deploy workflow; expect to troubleshoot it by hand (D51).
