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
