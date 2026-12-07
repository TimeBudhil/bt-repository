# 07: Kind words section and empty-section hiding

**What to build:** Port the endorsements loader and placeholder endorsements and render each as a plain quote with "— Name, Role" ("— Name" when there's no role). Make the registry selectors drop any section whose content is empty from both the page and the nav.

**Blocked by:** 04

**Covers:** R3.1 [endorsements], R6.3, R2.3

**Status:** `🟡` in progress (branch `phase/01-local-deployment-t07`)

- [ ] R3.1's criterion holds for endorsements: Vitest covers the parse step
- [ ] R6.3's criterion holds: Kind words renders each quote with its caption, without a role when none is given
- [ ] R2.3's criterion holds: Vitest shows empty endorsements yield no Kind words section and no nav item
