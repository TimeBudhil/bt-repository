# 05: Deploy workflow

**What to build:** a separate deploy workflow next to the check workflow, with inline steps (D50). It runs on `release: published` (D34), with one deploy at a time (D52). Its first step fails unless the tagged commit is reachable from `main`, which needs full history (R9.6). It signs in with `aws-actions/configure-aws-credentials` through OIDC, reading the role ARN, bucket and distribution ID from repo variables (D31, D42), and runs `npm run build` only (D42). It uploads hashed `/assets` with `max-age=31536000, immutable` and `/fonts` with `max-age=604800`, then `index.html` and the other root files with `no-cache`, then deletes files no longer in the build, then invalidates `/*` (D45, D36, D52, D35). A push to `main` doesn't trigger it (R9.3). It can't run for real until task 07.

**Blocked by:** None (can start immediately)

**Covers:** R9.3 [workflow], R9.6, R9.7 [upload headers]

**Status:** `🟡` in progress (branch `phase/03-domain-and-aws-launch-t05`)

- [x] The workflow triggers only on `release: published`, has a concurrency group that queues a second deploy, and grants `id-token: write`
- [x] Its first step checks out full history and fails when the release commit isn't an ancestor of `main`
- [x] The role ARN, bucket and distribution ID come from repo variables; the workflow names no secret and no access key
- [x] Uploads run in D45 order with the D36 and D52 Cache-Control values, stale files are deleted last, and `/*` is invalidated
- [x] The workflow file passes a YAML lint and `npm run check` passes
