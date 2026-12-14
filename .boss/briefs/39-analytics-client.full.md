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
# Task: Create `src/lib/analytics.ts` (zero-cookie bot-filtered human telemetry)

Output file: `src/lib/analytics.ts`

Export:
1. `initHumanAnalytics(): void`:
   - If `typeof window === 'undefined'` or `navigator.webdriver === true` or `/bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)`, return immediately.
   - Wait for first real human interaction (`pointerdown`, `keydown`, or `scroll` with `{ once: true, passive: true }`), then send `{ path: window.location.pathname, event: 'pageview', ref: document.referrer ? new URL(document.referrer).hostname : '' }` to `'/api/collect'` via `navigator.sendBeacon` (or `fetch` with `keepalive: true` fallback).
2. `trackToolEvent(toolId: string, action: 'upload' | 'download'): void`:
   - Same webdriver/bot guard, sends `{ path: window.location.pathname, event: `${toolId}:${action}` }` via `navigator.sendBeacon('/api/collect', ...)`.
