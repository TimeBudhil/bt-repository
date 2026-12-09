# 06: Deploy guide

**What to build:** the deploy guide, `docs/DEPLOY.md`, gitignored, written in the main checkout (not a task worktree, which can't see ignored files) (D32, R14.2). It walks Budhil through the AWS console in order, naming each console page and the exact values, with `<PLACEHOLDER>`s for account-specific ones: register budhilthijm.com in Route 53 (D30); check the account can use flat-rate plans; ACM certificate in `us-east-1` for apex and www; private bucket with Block Public Access and the policy granting the origin access control read and list (D37, N7.2); distribution on the Free plan with both names, the certificate and HTTP-to-HTTPS redirect (D38); paste and attach task 04's function (D44); managed SecurityHeadersPolicy on the default behaviour and a `/thoughts/*` behaviour with a custom headers policy adding `X-Robots-Tag: noindex` plus the security headers (D39, D40); apex and www alias records; GitHub OIDC provider and the deploy role (D31, N7.3); the repo variables task 05 reads (D42); an AWS Budget above $2/month (N6.1); merging the phase PR and publishing `v1.0.0` (D34); rollback (F1.9). It ends with the curl checklist (R14.3). After this task Budhil merges the phase branch (tasks 01–06) into `main` by PR (D21, D11).

**Blocked by:** 04, 05

**Covers:** R14.1, R14.2, R14.3, N4.4 [behaviour and headers policy steps], N6.1 [Free plan and budget steps], N7.1 [setup step], N7.2 [setup step], N7.3 [setup step]

**Status:** `🔵` built, not verified (branch `phase/03-domain-and-aws-launch`)

- [ ] `git check-ignore docs/DEPLOY.md` prints the path, and the `.gitignore` change is committed
- [x] Every step names its console page and exact values, with `<PLACEHOLDER>` for account-specific ones and no real account values
- [x] The steps run in the order above and include task 04's function source and task 05's repo variable names
- [x] The guide ends with a checklist of copy-pasteable `curl` commands for R9.4–R9.8, N4.3, N4.4 and N7.1, each with its expected result
- [x] The rollback section covers releasing a revert and re-running an earlier release

_Unverified:_ the guide was written from the committed files and requirements, not run against AWS. Console labels (Free plan selection, Billing account plan page) are flagged in the guide as uncertain, and the managed SecurityHeadersPolicy's X-Frame-Options value (SAMEORIGIN vs N7.1's DENY) is to be confirmed with the N7.1 curl.
