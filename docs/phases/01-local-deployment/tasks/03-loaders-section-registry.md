# 03: Content loaders and section registry

**What to build:** Port the shared content-validation step with its error format (file plus every bad field), the shared image and slug schemas, and the profile content loader (pure parse plus cached getter) with the placeholder profile (D1, D4). Port the section registry with entries that hold their component directly (D13) and pure selectors for visible sections and nav items. The main page renders one plain block per visible section, in registry order, with About as the first entry.

**Blocked by:** 01

**Covers:** R2.1, R2.2, R3.1 [profile], R3.2

**Status:** `🟡` in progress (branch `phase/01-local-deployment-t03`)

- [x] The main page renders the registry's visible sections in order as plain blocks with their anchor ids
- [x] R2.1's criterion holds: Vitest shows reordering the list reorders both selector outputs identically
- [x] R2.2's criterion holds: Vitest shows a hidden entry is absent from sections and nav items
- [x] R3.1's criterion holds for the profile: Vitest covers its parse step with valid and invalid fixtures
- [x] R3.2's criterion holds: Vitest asserts the error message names the file and each bad field path, and a bad profile fixture fails `npm run build`

_Checks run: first item via a Vitest server-render of the page (the built HTML is client-rendered, so it holds no section ids); the build-fails item via a temporarily emptied profile name, which failed `npm run build` naming `src/content/profile.ts` and `name`, then restored._
