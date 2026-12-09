# 04: CloudFront Function

**What to build:** one committed JS file written for the CloudFront Functions runtime (JS 2.0), run on viewer request (D44, D33). A request whose host is the apex budhilthijm.com gets a 301 to the same path and query on https://www.budhilthijm.com; a path whose last segment has no file extension is rewritten to `/index.html`; any other request passes through unchanged, so a missing asset reaches S3 and returns 404 (D37). The file is ready to paste into the console; its Vitest test is written in task 08 (D51).

**Blocked by:** None (can start immediately)

**Covers:** R9.4 [apex to www redirect], R9.5 [deep-link rewrite], R9.8 [assets pass through]

**Status:** `🟡` in progress (branch `phase/03-domain-and-aws-launch-t04`)

- [x] The file uses only features the CloudFront Functions JS 2.0 runtime supports (no imports, no Node APIs) and exports nothing beyond its handler
- [x] An apex request for a path with a query returns a 301 whose location is the www URL with the same path and query
- [x] A www request for `/thoughts/<slug>` and for `/` comes back with the uri `/index.html`
- [x] A www request for an asset path with an extension comes back unchanged
- [x] `npm run check` passes (lint and prettier cover the file)
