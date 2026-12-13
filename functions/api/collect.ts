interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<unknown>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

interface Env {
  ANALYTICS_DB?: D1DatabaseLike;
}

interface CollectContext {
  request: Request & { cf?: { country?: string } };
  env: Env;
}

interface CollectBody {
  path?: unknown;
  event?: unknown;
}

const BOT_PATTERN = /bot|crawl|spider|headless|lighthouse|curl|python|wget|slurp|bingpreview/i;
const MAX_FIELD_LENGTH = 120;
const UPSERT_SQL =
  'INSERT INTO daily_stats (day, path, event, country, humans, bots) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(day, path, event, country) DO UPDATE SET humans = humans + excluded.humans, bots = bots + excluded.bots';

function clampField(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  return value.slice(0, MAX_FIELD_LENGTH);
}

async function readBody(request: Request): Promise<CollectBody> {
  try {
    const parsed: unknown = await request.json();
    if (parsed && typeof parsed === 'object') return parsed as CollectBody;
    return {};
  } catch {
    return {};
  }
}

export async function onRequestPost(context: CollectContext): Promise<Response> {
  const { request, env } = context;

  const userAgent = request.headers.get('User-Agent') ?? '';
  const isBot = BOT_PATTERN.test(userAgent);

  const body = await readBody(request);
  const path = clampField(body.path, '');
  const event = clampField(body.event, '');
  const day = new Date().toISOString().slice(0, 10);
  const country = request.cf?.country || 'XX';

  const humans = isBot ? 0 : 1;
  const bots = isBot ? 1 : 0;

  if (env.ANALYTICS_DB) {
    try {
      await env.ANALYTICS_DB.prepare(UPSERT_SQL)
        .bind(day, path, event, country, humans, bots)
        .run();
    } catch (error) {
      console.error('analytics collect failed', error);
    }
  }

  return new Response(null, { status: 204 });
}
