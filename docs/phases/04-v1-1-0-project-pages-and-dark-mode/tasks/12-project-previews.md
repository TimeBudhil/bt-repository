# 12: Project previews

**What to build:** Show a project's preview image, named in its `project.ts`. From 640px on pointer devices it fades in beside the row on hover and focus in 200ms, with no fade under reduced motion. Below 640px or on touch-only devices it shows inline as a small thumbnail (D59). A project with no preview shows nothing.

**Blocked by:** 11

**Covers:** R16.1, R16.2

**Status:** `🔵` built, not verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] Render test: a row with a preview names it and a row without one renders nothing extra
- [ ] R16.1's criterion holds: hover and Tab focus show the preview, and reduced motion shows it without a fade (manual)
- [ ] R16.2's criterion holds: at 375px each row with a preview shows the thumbnail with no hover (manual)
- [x] npm run check passes

_Unverified:_ the two manual items (hover/Tab focus and reduced motion at 640px+; thumbnail at 375px), manual check by Budhil. The hover preview sits to the right of the row (left: 100% + gap), so check it does not clip at 640-1000px wide.
