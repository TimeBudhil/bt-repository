# 08: Contact section

**What to build:** Port the contact loader and placeholder contact details and render Contact as one sentence with inline underlined email, LinkedIn and GitHub links, built by a pure helper that leaves out any blank link without breaking the sentence.

**Blocked by:** 04

**Covers:** R3.1 [contact], R6.5

**Status:** `🟡` in progress (branch `phase/01-local-deployment-t08`)

- [ ] R3.1's criterion holds for contact: Vitest covers the parse step
- [ ] R6.5's criterion holds: Vitest shows a blank GitHub or LinkedIn value yields no link for it and a grammatical sentence
- [ ] Contact renders in the rail as one sentence of links
