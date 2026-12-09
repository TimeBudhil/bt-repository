# F1: Release and deploy

_Last updated: 2026-12-08_

## Kind

dev

## Trigger

Budhil publishes a GitHub Release with a semver tag vX.Y.Z on a commit on main

## Steps

1. **F1.1:** Budhil merges the phase PR into main after the check job passes (D11, R9.2)
2. **F1.2:** Budhil publishes a GitHub Release tagged vX.Y.Z on main (D34, R9.3)
3. **F1.3:** The deploy job starts on release: published and fails if the tagged commit isn't on main (R9.6, D34)
4. **F1.4:** The job assumes the deploy role through GitHub OIDC using repo variables for role ARN, bucket and distribution (D31, D42)
5. **F1.5:** The job runs npm run build (D42)
6. **F1.6:** The job syncs dist to the S3 bucket with per-type Cache-Control, deleting files no longer in the build (R9.7, D35, D36)
7. **F1.7:** The job invalidates /* on the CloudFront distribution (R9.3, D36)
8. **F1.8:** On failure GitHub emails Budhil and a redeploy is a re-run of that workflow run (D41, D34)
9. **F1.9:** A bad release is rolled back by merging a revert and publishing a new patch release (R14.1)

## End state

https://www.budhilthijm.com serves the released build
