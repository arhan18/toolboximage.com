IMPORTANT: Do NOT call any tools, do NOT read files, and do NOT run shell commands. Output ONLY exact === FILE: relative/path.ext === ... === END === blocks as plain text.

# Worker rules
- Output format per file, nothing else outside blocks:
  === FILE: relative/path.ext ===
  <full file contents>
  === END ===
- Write only the files named in the brief. Full file contents, no diffs, no "rest unchanged".
- Use exactly the imports, interfaces, and copy given in the brief. Invent nothing.
- Stack: Astro 7 + TypeScript (strict) + Tailwind v4. Playwright for e2e tests. Client JS in <script> tags inside .astro files.
- Design: use only the tokens/CSS variables from DESIGN.md (colors, fonts, spacing). No raw hex or arbitrary px in components.
- Accessibility: semantic HTML, one h1 per page, alt text on images, visible focus states, WCAG AA contrast, buttons are <button>, links are <a>/<Link>.
- Real copy only: use the exact text given in the brief. Never invent business names, phone numbers, prices, or testimonials.
- Banned: lorem ipsum, TODO, FIXME, placeholder, "your text here", console.log leftovers.
# Task: Create `functions/api/stats.ts` (Cloudflare Pages Function for analytics dashboard)

Output file: `functions/api/stats.ts`

Write a Cloudflare Pages Function `onRequestGet`:
- If `env.ANALYTICS_TOKEN` is set, require `Authorization: Bearer <token>` or `?token=<token>`, returning `401` if missing/mismatch.
- If `!env.ANALYTICS_DB`, return `Response.json({ configured: false, totals: { humans: 0, bots: 0, uploads: 0, downloads: 0 }, topTools: [], daily: [] })`.
- Otherwise query `env.ANALYTICS_DB`:
  - Totals (`SUM(humans)`, `SUM(bots)`, uploads, downloads)
  - Top 10 paths by `humans`
  - Last 14 days daily breakdown
  Return `Response.json({ configured: true, totals, topTools, daily })`.
