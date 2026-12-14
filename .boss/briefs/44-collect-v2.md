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
