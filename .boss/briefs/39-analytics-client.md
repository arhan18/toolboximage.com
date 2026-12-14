# Task: Create `src/lib/analytics.ts` (zero-cookie bot-filtered human telemetry)

Output file: `src/lib/analytics.ts`

Export:
1. `initHumanAnalytics(): void`:
   - If `typeof window === 'undefined'` or `navigator.webdriver === true` or `/bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)`, return immediately.
   - Wait for first real human interaction (`pointerdown`, `keydown`, or `scroll` with `{ once: true, passive: true }`), then send `{ path: window.location.pathname, event: 'pageview', ref: document.referrer ? new URL(document.referrer).hostname : '' }` to `'/api/collect'` via `navigator.sendBeacon` (or `fetch` with `keepalive: true` fallback).
2. `trackToolEvent(toolId: string, action: 'upload' | 'download'): void`:
   - Same webdriver/bot guard, sends `{ path: window.location.pathname, event: `${toolId}:${action}` }` via `navigator.sendBeacon('/api/collect', ...)`.
