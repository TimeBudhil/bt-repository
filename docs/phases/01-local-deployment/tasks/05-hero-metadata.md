# 05: Hero and profile-driven metadata

**What to build:** Render the hero above the first section: name, tagline and the status line (accent dot plus current focus), styled per VISUAL-IDENTITY. Build the browser tab title and meta description from the profile with a pure helper.

**Blocked by:** 02, 03

**Covers:** R5.4, R3.4

**Status:** `🟡` in progress (branch `phase/01-local-deployment-t05`)

- [x] R5.4's criterion holds: editing the profile's name, tagline or current focus changes the hero
- [x] R3.4's criterion holds: Vitest shows the title helper yields the name and the description helper yields `<name>: <tagline>`, and the built page's tab title matches
- [x] The status line's dot uses the decorative accent token and its text the soft ink token
