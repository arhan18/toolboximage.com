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
