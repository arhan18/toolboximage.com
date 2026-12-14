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
