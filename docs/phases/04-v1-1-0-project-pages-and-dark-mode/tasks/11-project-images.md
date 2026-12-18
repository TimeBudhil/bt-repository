# 11: Project images

**What to build:** Add a Vite plugin using image-size (D73) that reads each project image's width and height and fails the build on a missing image file, a missing alt text or a file over 300 KB, naming the file. Figure and Markdown images render with those sizes and lazy loading below the fold.

**Blocked by:** 10

**Covers:** R15.5, N1.7

**Status:** `✅` verified (branch `phase/04-v1-1-0-project-pages-and-dark-mode`)

- [x] R15.5's criterion holds: fixtures with a missing image and a missing alt each fail naming the file
- [x] N1.7's criterion holds: a fixture image over 300 KB fails the check
- [x] Render test: Figure and Markdown images carry width, height and `loading="lazy"`
- [x] Lighthouse shows no CLS from project images (manual)
- [x] npm run check passes

_Checked:_ local Lighthouse 12.8.2 (mobile) on `/projects/japanese-dictionary` with its 9 images, 2026-12-17: CLS 0, at Budhil's request.
