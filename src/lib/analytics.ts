const BOT_PATTERN = /bot|crawl|spider|headless|lighthouse/i;

const DOWNLOAD_SELECTOR =
  'a[download], button[data-download], [data-sm-download], [data-up-download], [data-ir-download-btn], [data-rotator-download-btn]';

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

  if (BOT_PATTERN.test(navigator.userAgent)) {
    return false;
  }

  if (window.location.pathname === '/analytics' || window.location.pathname.startsWith('/analytics/')) {
    return false;
  }

  try {
    if (window.localStorage.getItem('tbi_analytics_ignore') === '1') {
      return false;
    }
  } catch {
    // ignore storage errors
  }

  return true;
}

function detectSource(): string {
  const referrer = document.referrer;

  if (!referrer) {
    return 'Direct';
  }

  let hostname: string;

  try {
    hostname = new URL(referrer).hostname;
  } catch {
    return 'Direct';
  }

  if (!hostname) {
    return 'Direct';
  }

  if (/google/.test(hostname)) {
    return 'Google';
  }

  if (/reddit/.test(hostname)) {
    return 'Reddit';
  }

  if (/t\.co|twitter|x\.com/.test(hostname)) {
    return 'X';
  }

  if (/youtube|youtu\.be/.test(hostname)) {
    return 'YouTube';
  }

  if (/instagram/.test(hostname)) {
    return 'Instagram';
  }

  if (/whatsapp/.test(hostname)) {
    return 'WhatsApp';
  }

  if (/bing/.test(hostname)) {
    return 'Bing';
  }

  if (/duckduckgo/.test(hostname)) {
    return 'DuckDuckGo';
  }

  return hostname;
}

function sendEvent(event: string): void {
  const payload = JSON.stringify({
    path: window.location.pathname,
    event,
    source: detectSource(),
  });

  if (typeof navigator.sendBeacon === 'function') {
    const body = new Blob([payload], { type: 'application/json' });

    if (navigator.sendBeacon(COLLECT_ENDPOINT, body)) {
      return;
    }
  }

  void fetch(COLLECT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true,
  }).catch(() => undefined);
}

export function initHumanAnalytics(): void {
  if (initialized) {
    return;
  }

  if (!isHumanEnvironment()) {
    return;
  }

  initialized = true;

  const interactionEvents: Array<'pointerdown' | 'keydown' | 'scroll'> = [
    'pointerdown',
    'keydown',
    'scroll',
  ];

  let pageviewSent = false;

  const handleFirstInteraction = (): void => {
    if (pageviewSent) {
      return;
    }

    pageviewSent = true;

    for (const eventName of interactionEvents) {
      document.removeEventListener(eventName, handleFirstInteraction);
    }

    const today = new Date().toISOString().slice(0, 10);
    try {
      if (window.localStorage.getItem('tbi_v_day') === today) {
        return;
      }
      window.localStorage.setItem('tbi_v_day', today);
    } catch {
      // ignore storage errors
    }

    sendEvent('pageview');
  };

  for (const eventName of interactionEvents) {
    document.addEventListener(eventName, handleFirstInteraction, {
      once: true,
      passive: true,
    });
  }

  document.addEventListener(
    'change',
    (event: Event): void => {
      const target = event.target;

      if (
        target instanceof HTMLInputElement &&
        target.type === 'file' &&
        target.files &&
        target.files.length > 0
      ) {
        sendEvent('upload');
      }
    },
    { passive: true },
  );

  document.addEventListener('click', (event: Event): void => {
    const target = event.target;

    if (target instanceof Element && target.closest(DOWNLOAD_SELECTOR)) {
      sendEvent('download');
    }
  });
}

export function trackToolEvent(toolId: string, action: 'upload' | 'download'): void {
  if (!isHumanEnvironment()) {
    return;
  }

  sendEvent(`${toolId}:${action}`);
}
