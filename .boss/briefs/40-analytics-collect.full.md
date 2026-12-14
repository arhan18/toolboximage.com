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
# Task: Create `functions/api/collect.ts` (Cloudflare Pages Function for bot-filtered analytics)

Output file: `functions/api/collect.ts`

Write a Cloudflare Pages Function `onRequestPost`:
- Check `User-Agent` against `/bot|crawl|spider|headless|lighthouse|curl|python|wget|slurp|bingpreview/i`.
- Parse JSON body `{ path?: string, event?: string }` safely (cap string lengths to 120 chars).
- Compute `day = new Date().toISOString().slice(0, 10)` and `country = request.cf?.country || 'XX'`.
- If `env.ANALYTICS_DB` is bound, run:
  `INSERT INTO daily_stats (day, path, event, country, humans, bots) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(day, path, event, country) DO UPDATE SET humans = humans + excluded.humans, bots = bots + excluded.bots`
  incrementing `bots = 1` if bot UA else `humans = 1`.
- Return `new Response(null, { status: 204 })` (even if `ANALYTICS_DB` is not bound).
