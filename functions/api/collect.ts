interface AnalyticsStatement {
  bind(...values: unknown[]): AnalyticsStatement;
  run(): Promise<unknown>;
}

interface AnalyticsDatabase {
  prepare(query: string): AnalyticsStatement;
}

interface Env {
  ANALYTICS_DB?: AnalyticsDatabase;
}

type RequestContext = {
  request: Request;
  env: Env;
};

type Body = {
  path?: unknown;
  event?: unknown;
  source?: unknown;
};

const MAX_LENGTH = 120;

function clampString(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (trimmed.length === 0) return fallback;
  return trimmed.slice(0, MAX_LENGTH);
}

function parseBody(raw: string): Body {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed !== null && typeof parsed === 'object') {
      return parsed as Body;
    }
    return {};
  } catch {
    return {};
  }
}

function parseDevice(ua: string): 'Tablet' | 'Mobile' | 'Desktop' {
  if (/ipad|tablet|playbook|silk/i.test(ua)) return 'Tablet';
  if (/mobi|android|iphone|ipod/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function parseBrowser(ua: string): 'Edge' | 'Chrome' | 'Firefox' | 'Safari' | 'Other' {
  if (/edg/i.test(ua)) return 'Edge';
  if (/chrome|crios/i.test(ua)) return 'Chrome';
  if (/firefox|fxios/i.test(ua)) return 'Firefox';
  if (/safari/i.test(ua)) return 'Safari';
  return 'Other';
}

const BOT_PATTERN = /bot|crawl|spider|headless|lighthouse|curl|python|wget|slurp|bingpreview/i;

export async function onRequestPost(context: RequestContext): Promise<Response> {
  const { request, env } = context;

  const ua = request.headers.get('User-Agent') ?? '';
  const device = parseDevice(ua);
  const browser = parseBrowser(ua);
  const isBot = BOT_PATTERN.test(ua);

  const rawBody = await request.text();
  const body = parseBody(rawBody);

  const path = clampString(body.path, '/');
  const event = clampString(body.event, 'pageview');
  const source = clampString(body.source, 'Direct');

  const day = new Date().toISOString().slice(0, 10);
  const country =
    (request as Request & { cf?: { country?: string } }).cf?.country || 'XX';

  const humans = isBot ? 0 : 1;
  const bots = isBot ? 1 : 0;

  if (env.ANALYTICS_DB) {
    await env.ANALYTICS_DB.prepare(
      `INSERT INTO analytics_events (day, path, event, country, device, browser, source, humans, bots)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(day, path, event, country, device, browser, source)
       DO UPDATE SET humans = humans + excluded.humans, bots = bots + excluded.bots`,
    )
      .bind(day, path, event, country, device, browser, source, humans, bots)
      .run();
  }

  return new Response(null, { status: 204 });
}
