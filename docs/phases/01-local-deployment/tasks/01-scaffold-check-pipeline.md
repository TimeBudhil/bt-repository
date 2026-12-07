# 01: Scaffold and check pipeline

**What to build:** Create the bt-portfolio git repository and a React 19 + Vite + TypeScript + Tailwind v4 app (D2), porting `../portfolio`'s ESLint setup: layer boundary zones derived from the folders under the features layer, kebab-case naming, no barrel files inside features, the `@/` alias (D1). Add Prettier and Vitest, one `npm run check` that runs lint, typecheck, Prettier check, Vitest and the content check, and a GitHub Actions workflow that runs it on every pull request (D11). The app renders an empty page.

**Blocked by:** None (can start immediately)

**Covers:** R1.1, R1.2, R1.3, R9.1, R9.2

**Status:** `🔵` built, not verified (branch `phase/01-local-deployment`)

- [x] `npm run dev` serves an empty page and `npm run check` passes
- [x] R1.1's criterion holds: a cross-feature import, a feature→app import and a shared→feature import each fail `npm run lint`
- [x] R1.2's criterion holds: a new feature folder with a bad import fails lint with the ESLint config unchanged
- [x] R1.3's criterion holds: a PascalCase file name and an `index.ts` inside a feature each fail lint
- [x] R9.1's criterion holds: a deliberately failing Vitest test makes `npm run check` exit non-zero
- [ ] R9.2's criterion holds: a pull request with a failing test shows a failed check on GitHub (branch protection noted for Budhil to enable)

_Unverified:_ R9.2: the `.github/workflows/check.yml` workflow runs `npm run check` on pull_request, but there is no GitHub remote yet, so no PR could show a failed check. Branch protection (require the `check` job before merge) is for Budhil to enable once the repo is on GitHub.
