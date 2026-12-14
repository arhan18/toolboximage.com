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
# Task: Upgrade `functions/api/collect.ts` to record country, device, browser, source, and event

Output file: `functions/api/collect.ts`

Write Cloudflare Pages Function `onRequestPost`:
- Parse `User-Agent` into:
  - `device`: `'Tablet'` if `/ipad|tablet|playbook|silk/i`, `'Mobile'` if `/mobi|android|iphone|ipod/i`, else `'Desktop'`.
  - `browser`: `'Edge'` if `/edg/i`, `'Chrome'` if `/chrome|crios/i`, `'Firefox'` if `/firefox|fxios/i`, `'Safari'` if `/safari/i`, else `'Other'`.
  - `isBot`: `/bot|crawl|spider|headless|lighthouse|curl|python|wget|slurp|bingpreview/i.test(ua)`.
- Parse JSON body `{ path, event, source }` safely (clamp strings to 120 chars; default `event` to `'pageview'`, `source` to `'Direct'`).
- `day = new Date().toISOString().slice(0, 10)`, `country = request.cf?.country || 'XX'`.
- If `env.ANALYTICS_DB` is bound, upsert into `analytics_events`:
  `INSERT INTO analytics_events (day, path, event, country, device, browser, source, humans, bots) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(day, path, event, country, device, browser, source) DO UPDATE SET humans = humans + excluded.humans, bots = bots + excluded.bots`
- Return `new Response(null, { status: 204 })`.
