# 02: Tokens and page canvas

**What to build:** Put every colour, type size and spacing value from VISUAL-IDENTITY into one tokens file as CSS custom properties mapped into Tailwind `@theme` (D6), with the default theme on `:root` and an override hook for `[data-theme=…]` blocks. Apply the fixed sand gradient background and the system sans stack (D15). Add a Vitest test that scans the source for colour literals outside the tokens file, and a contrast test over every text token on the three background tones.

**Blocked by:** 01

**Covers:** R4.1, R4.2, N2.1

**Status:** `✅` verified (branch `phase/01-local-deployment`)

- [x] The page shows the fixed sand gradient and system sans text, styled only through token-backed utilities
- [x] R4.1's criterion holds: the colour-literal scan passes, and fails when a hex colour is added to a component
- [x] R4.2's criterion holds: a test `[data-theme]` token block set on the root recolours the page with no component edits
- [x] N2.1's criterion holds: the contrast test passes for every text token on `--bg-top`, `--bg-mid` and `--bg-bottom`

_Verified 2026-12-07 on the preview build of `phase/01-local-deployment` (after the menu-focus and deep-link fixes):_ Budhil's browser pass plus a headless-Chrome script run by Claude: gradient and system sans seen by Budhil; injecting a `[data-theme="test"]` token block recoloured the body gradient and heading ink with no component edits.
