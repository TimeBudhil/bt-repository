# F3: Add a project

_Last updated: 2026-12-17_

## Kind

dev

## Trigger

Budhil wants a new project on the site

## Steps

1. **F3.1:** Budhil creates the project folder `src/content/projects/<slug>/` (R15.1, D55)
2. **F3.2:** Budhil writes `project.ts` with title, summary, tech, dates, featured, links and preview (R15.1)
3. **F3.3:** Budhil adds exactly one of `page.md` or `page.tsx`, built from page blocks and site links (R15.2, R15.4, R17.4, D56)
4. **F3.4:** Budhil adds images with alt text under `images/`, plus an optional `og.png` (R15.5, R18.2)
5. **F3.5:** Budhil runs `npm run check` and `npm run build` until they pass (R9.1, R18.1)
6. **F3.6:** Budhil releases as usual (R9.3)

## End state

The project page exists at `/projects/<slug>` with its own link preview, and the project shows on the main page if featured
