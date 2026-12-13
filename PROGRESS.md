# ToolBox Image Redesign — Progress

## Project Objective
Full redesign of `toolboximage.com` (Astro 7 + Tailwind v4 on Cloudflare Pages) on branch `redesign` (`arhan18/toolboximage.com`): unify tool workspace, fix broken/bloated tools, drop 12 non-English languages, and restrict ads to at most 2 fixed blog slots.

## Completed
- Deep tool audit in `.boss/AUDIT.md` (30+ tools tested in Chromium via `e2e/audit/tool-audit.spec.ts`).
- Design direction draft in `.boss/DESIGN-DRAFT.md` ("Sketchbook" family: paper `#F7F5EE`, cobalt `#1F3FD1`, sunflower `#FFD84D`, coral notes `#E4572E`; Bricolage Grotesque 800, DM Sans, JetBrains Mono, Excalifont).
- Design Gate approved by user; final `DESIGN.md` and `.boss/PLAN.md` written.
- Rotated secrets scrubbed from `AGENTS.md`.
- Higgsfield mockups generated in `.boss/mockups/hf-A-home.jpg`, `hf-B-tool.jpg`, and `hf-C-blog.jpg`.
- Agreed scope cuts: English only, one shared filter engine, merge `avif-to-jpg` into converter and `flipper` into rotator, cut `text-to-image` and `watermark-remover`, ads on blog only (max 2 fixed slots).
- Project copied from `/Volumes/Arhan/Claude/toolboximage.com` to `/Volumes/Arhan/Antigravity/toolboximage.com` (excluding `node_modules`, `dist`, `.astro`) and `.boss/` upgraded to Antigravity 3-tier chain.

## Currently Working On
- Ready for Phase 1 (cleanup, English-only, remove fake/duplicate tools) pending `node_modules` decision.

## Pending
- Move or install `node_modules` (~4.6 GB) on `/Volumes/Arhan` (14 GiB free).
- Re-smoke `.boss/chain.txt` free OpenCode models.
- Phase 1: Remove fake/duplicate tools (`text-to-image`, `watermark-remover`, `flipper`, `avif-to-jpg`) and drop 12 non-English languages.
- Phase 2–5: Sketchbook design system, shared engines, tool fixes, redesigned pages, security headers, full E2E + red-team.

## Known Issues
- 6 tools (`rotator`, `flipper`, `sharpen`, `blur-image`, `denoiser`, `watermark`) save PNG bytes under a `.jpg` filename, bloating files 6–14x.
- `svg-optimizer` is broken (`Unexpected token 'export'` + `SVGO not loaded`).
- `image-redactor` has no download button; `resizer` throws `snapEdge is not defined`.
- `art-filter`, `image-dimension-checker`, `aspect-ratio-calculator`, `image-to-pdf`, `text-to-image` show raw i18n keys; status badge reads "Live Live" on every tool page.
- `AGENTS.md` (symlinked as `CLAUDE.md`) in the public repo contains a live dev.to API key, Gmail app password, and personal UPI ID.
- Native OpenCode free models timed out on HTML mockup briefs in Claude session (2026-12-11).

## Architecture Decisions
- Stack: Astro 7 + TypeScript + Tailwind v4 on Cloudflare Pages.
- English-only site; drop 12 translated language trees.
- One shared tool workspace layout (before/after preview on left, settings on right, result bar with old → new size, % saved, Download).
- Ads restricted to blog only, max 2 fixed slots.

## Last Verification
- 2026-12-11 (Claude): `astro build` + `astro preview` + Chromium audit (`e2e/audit/tool-audit.spec.ts`); `e2e/tools.spec.ts`: 186 passed, 7 failed.
- 2026-12-14 (Antigravity): Verified copy to `/Volumes/Arhan/Antigravity/toolboximage.com` on branch `redesign` and `.boss/` upgrade.

## Next Steps
1. Get user confirmation on Design Gate, secret rotation, and `node_modules` handling.
2. Scrub secrets from `AGENTS.md` if rotated.
3. Re-smoke `.boss/chain.txt` and write `DESIGN.md` + `PLAN.md`.
