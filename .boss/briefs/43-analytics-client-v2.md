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
