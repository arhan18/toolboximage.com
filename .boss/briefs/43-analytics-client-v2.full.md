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
# Task: Upgrade `src/lib/analytics.ts` for DataFast-style funnel & source tracking

Output file: `src/lib/analytics.ts`

Export `initHumanAnalytics(): void` and `trackToolEvent(toolId: string, action: 'upload' | 'download'): void`:
- Guard: if `typeof window === 'undefined'`, `navigator.webdriver === true`, or `/bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)`, return immediately.
- Helper `detectSource()`: reads `document.referrer`; if empty return `'Direct'`; match hostname: `google` -> `'Google'`, `reddit` -> `'Reddit'`, `t.co|twitter|x.com` -> `'X'`, `youtube|youtu.be` -> `'YouTube'`, `instagram` -> `'Instagram'`, `whatsapp` -> `'WhatsApp'`, `bing` -> `'Bing'`, `duckduckgo` -> `'DuckDuckGo'`, otherwise `hostname`.
- Helper `sendEvent(event: string)`: sends `{ path: window.location.pathname, event, source: detectSource() }` to `'/api/collect'` via `navigator.sendBeacon` (or `fetch` with `keepalive: true`).
- In `initHumanAnalytics()`:
  - Wait for first real human interaction (`pointerdown`, `keydown`, or `scroll` with `{ once: true, passive: true }`) before firing `sendEvent('pageview')`.
  - Attach global delegated `change` listener on `document`: if `target instanceof HTMLInputElement && target.type === 'file' && target.files && target.files.length > 0`, call `sendEvent('upload')`.
  - Attach global delegated `click` listener on `document`: if `target instanceof Element && target.closest('a[download], button[data-download], [data-sm-download], [data-up-download], [data-ir-download-btn], [data-rotator-download-btn]')`, call `sendEvent('download')`.
