# Task: Create `src/pages/analytics.astro` (DataFast-style Sketchbook analytics dashboard)

Output file: `src/pages/analytics.astro`

Build a clean Sketchbook analytics dashboard (`noIndex={true}`):
- Wrap in `<Layout title="Analytics — ToolBox Image" description="Real-human bot-filtered analytics" noIndex={true}>` -> `<AppShell>`.
- `<main class="sb-analytics">` (`max-width: 1120px; margin: 0 auto; padding: 40px 24px 72px;`):
  - `h1`: `Real-Human <span class="sketch-highlight">Analytics</span>`
  - 4 KPI cards (`Real Humans`, `Bots Filtered`, `Tool Uploads`, `Downloads`) with `JetBrains Mono` numbers.
  - Setup notice banner (shown if `/api/stats` returns `configured: false`) explaining `wrangler d1 create toolboximage-analytics` + `migrations/0001_analytics.sql`.
  - Top Tools table (`path`, `humans`, `bots`).
- Client `<script>`: `fetch('/api/stats')` on load and populate KPIs + table cleanly.
