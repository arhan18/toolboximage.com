const BOT_UA_PATTERN = /bot|crawl|spider|headless|lighthouse/i;

const COLLECT_ENDPOINT = '/api/collect';

let initialized = false;

function isHumanEnvironment(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  if (typeof navigator === 'undefined') {
    return false;
  }

  if (navigator.webdriver === true) {
    return false;
  }

  return !BOT_UA_PATTERN.test(navigator.userAgent ?? '');
}

function referrerHostname(): string {
  if (!document.referrer) {
    return '';
  }

  try {
    return new URL(document.referrer).hostname;
  } catch {
    return '';
  }
}

function send(payload: Record<string, string>): void {
  if (typeof navigator === 'undefined') {
    return;
  }

  const body = JSON.stringify(payload);

  if (typeof navigator.sendBeacon === 'function') {
    const blob = new Blob([body], { type: 'application/json' });

    if (navigator.sendBeacon(COLLECT_ENDPOINT, blob)) {
      return;
    }
  }

  if (typeof fetch !== 'function') {
    return;
  }

  void fetch(COLLECT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => {
    // Telemetry is non-critical: a failed send must not affect the page.
  });
}

export function initHumanAnalytics(): void {
  if (initialized || !isHumanEnvironment()) {
    return;
  }

  initialized = true;

  const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll'];

  const onFirstInteraction = (): void => {
    events.forEach((type) => {
      window.removeEventListener(type, onFirstInteraction);
    });

    send({
      path: window.location.pathname,
      event: 'pageview',
      ref: referrerHostname(),
    });
  };

  events.forEach((type) => {
    window.addEventListener(type, onFirstInteraction, { once: true, passive: true });
  });
}

export function trackToolEvent(toolId: string, action: 'upload' | 'download'): void {
  if (!isHumanEnvironment()) {
    return;
  }

  send({
    path: window.location.pathname,
    event: `${toolId}:${action}`,
  });
}
