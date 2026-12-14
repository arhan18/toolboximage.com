# Task: Upgrade `src/pages/analytics.astro` to DataFast-style dashboard with 3D Canvas Globe & Breakdowns

Output file: `src/pages/analytics.astro`

Build a full DataFast-style Sketchbook analytics dashboard (`noIndex={true}`):
- Import `Layout` from `'../layouts/Layout.astro'` and `AppShell` from `'../components/layout/AppShell.astro'`.
- Layout (`max-width: 1160px; margin: 0 auto; padding: 36px 24px 72px;`):
  1. Header: `Real-Human <span class="sketch-highlight">Analytics</span>` + `"Bot-filtered telemetry from Cloudflare D1."`
  2. **5 KPI Funnel Cards:** `Visited (Humans)`, `Converted / Uploaded`, `Downloaded`, `Conversion Rate`, `Bots Blocked`.
  3. **2-Column Hero Row:**
     - Left: **Interactive Rotating 3D Canvas Globe** (`<canvas data-globe width="420" height="320"></canvas>`) drawing wireframe latitude/longitude lines + glowing cobalt/coral pins for active countries from `/api/stats`.
     - Right: **14-Day Traffic Chart** (clean SVG/CSS bar chart comparing `humans` vs `bots`).
  4. **4 Breakdown Cards (2×2 grid):** `Countries`, `Devices`, `Browsers`, `Source / App` — each showing horizontal percentage bars.
  5. **Top Tools Funnel Table:** `Tool`, `Visited`, `Converted`, `Downloaded`, `Rate`.
- Client `<script>`: `fetch('/api/stats')` on load, populate all KPIs, breakdowns, table, and animate the rotating 3D Canvas globe!
