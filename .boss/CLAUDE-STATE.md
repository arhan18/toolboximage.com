---
name: toolboximage-redesign
description: "toolboximage.com redesign state as of 2026-12-11 — audit done, mockups made, paused 1-2 days by user"
metadata:
  node_type: memory
  type: project
  originSessionId: 070d74a7-4eff-43c6-bf86-895d4de06123
  modified: 2026-12-11T14:58:04.976Z
---

On 2026-12-11 the user started a full redesign of toolboximage.com: the site, every tool, the blog, and fewer ads.

- **Working copy:** `/Volumes/Arhan/Claude/toolboximage.com` on branch `redesign` (repo arhan18/toolboximage.com). `~/Documents/toolboximage.com` is a stale copy.
- **Stack:** Astro 7 + Tailwind v4 on Cloudflare Pages.
- **Done so far:**
  - Tool audit in `.boss/AUDIT.md`.
  - Design draft in `.boss/DESIGN-DRAFT.md` (Sketchbook family: paper #F7F5EE, cobalt #1F3FD1, sunflower #FFD84D, coral notes #E4572E).
  - Higgsfield mockups in `.boss/mockups/hf-*.jpg`.
- **Cuts the user agreed to:**
  - English only (drop 12 languages).
  - One shared filter engine.
  - Merge avif-to-jpg into converter and flipper into rotator; cut text-to-image and watermark-remover.
  - Cheaper reviewers.
- **Ads:** blog only, at most 2 fixed slots.
- **Status:** the user replied "yes, wait 1-2 days" to the design approval question. Resume by confirming that the design is approved, then write the final DESIGN.md and the build plan.
- **Blocker:** on 2026-12-11 every native OpenCode free model failed the mockup briefs. Re-smoke the chain (chain.txt order) before building.
- **Open security item:** AGENTS.md in the public repo leaks a dev.to API key and a Gmail app password. The user was told to rotate them; confirm this was done.

**Why:** the redesign spans multiple sessions.

**How to apply:** read `.boss/AUDIT.md` and `.boss/DESIGN-DRAFT.md` first, and do not redo the audit. Related: [[startplate-pivot]], [[commit-after-every-change]], [[boss-mode-global-chain]].
