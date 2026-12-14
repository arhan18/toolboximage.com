# Task: Fix & upgrade `functions/api/stats.ts` to query `analytics_events`

Output file: `functions/api/stats.ts`

Write Cloudflare Pages Function `onRequestGet`:
- Optional `env.ANALYTICS_TOKEN` bearer/query check (`401` if mismatch).
- If `!env.ANALYTICS_DB`, return `{ configured: false, totals: { humans: 0, bots: 0, uploads: 0, downloads: 0, conversionRate: 0 }, countries: [], devices: [], browsers: [], sources: [], topTools: [], daily: [] }`.
- Query `analytics_events`:
  1. `totals`: `COALESCE(SUM(CASE WHEN event='pageview' THEN humans ELSE 0 END), 0) AS humans`, `COALESCE(SUM(bots), 0) AS bots`, `COALESCE(SUM(CASE WHEN event='upload' THEN humans ELSE 0 END), 0) AS uploads`, `COALESCE(SUM(CASE WHEN event='download' THEN humans ELSE 0 END), 0) AS downloads`. Compute `conversionRate = humans > 0 ? Math.round((downloads / humans) * 100) : 0`.
  2. `countries`: top 20 countries by `humans` (`WHERE event='pageview'`).
  3. `devices`: grouped by `device` (`WHERE event='pageview'`).
  4. `browsers`: grouped by `browser` (`WHERE event='pageview'`).
  5. `sources`: grouped by `source` (`WHERE event='pageview'`).
  6. `topTools`: top 15 `path` with `humans`, `uploads`, `downloads`.
  7. `daily`: last 14 days (`day, humans, bots, uploads, downloads`).
- Return `Response.json({ configured: true, totals, countries, devices, browsers, sources, topTools, daily })`.
