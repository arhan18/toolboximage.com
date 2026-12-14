interface Env {
  ANALYTICS_DB?: D1Database;
  ANALYTICS_TOKEN?: string;
}

interface D1Result<T> {
  results?: T[];
}

interface D1PreparedStatement {
  all<T>(): Promise<D1Result<T>>;
  first<T>(): Promise<T | null>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface TotalsRow {
  humans: number | string | null;
  bots: number | string | null;
  uploads: number | string | null;
  downloads: number | string | null;
}

interface CountryRow {
  country: string | null;
  humans: number | string | null;
}

interface DeviceRow {
  device: string | null;
  humans: number | string | null;
}

interface BrowserRow {
  browser: string | null;
  humans: number | string | null;
}

interface SourceRow {
  source: string | null;
  humans: number | string | null;
}

interface TopToolRow {
  path: string | null;
  humans: number | string | null;
  uploads: number | string | null;
  downloads: number | string | null;
}

interface DailyRow {
  day: string | null;
  humans: number | string | null;
  bots: number | string | null;
  uploads: number | string | null;
  downloads: number | string | null;
}

function toNumber(value: number | string | null | undefined): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function rows<T>(result: D1Result<T>): T[] {
  return result.results ?? [];
}

export async function onRequestGet(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { request, env } = context;
  const url = new URL(request.url);

  if (env.ANALYTICS_TOKEN) {
    const authorization = request.headers.get("Authorization");
    const bearer =
      authorization && authorization.toLowerCase().startsWith("bearer ")
        ? authorization.slice(7).trim()
        : null;
    const provided = bearer ?? url.searchParams.get("token");

    if (provided !== env.ANALYTICS_TOKEN) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  if (!env.ANALYTICS_DB) {
    return Response.json({
      configured: false,
      totals: {
        humans: 0,
        bots: 0,
        uploads: 0,
        downloads: 0,
        conversionRate: 0,
      },
      countries: [],
      devices: [],
      browsers: [],
      sources: [],
      topTools: [],
      daily: [],
    });
  }

  try {
    const [
      totalsRow,
      countriesResult,
      devicesResult,
      browsersResult,
      sourcesResult,
      topToolsResult,
      dailyResult,
    ] = await Promise.all([
      env.ANALYTICS_DB.prepare(
        `SELECT
          COALESCE(SUM(CASE WHEN event = 'pageview' THEN humans ELSE 0 END), 0) AS humans,
          COALESCE(SUM(bots), 0) AS bots,
          COALESCE(SUM(CASE WHEN event = 'upload' THEN humans ELSE 0 END), 0) AS uploads,
          COALESCE(SUM(CASE WHEN event = 'download' THEN humans ELSE 0 END), 0) AS downloads
        FROM analytics_events`,
      ).first<TotalsRow>(),
      env.ANALYTICS_DB.prepare(
        `SELECT country, COALESCE(SUM(humans), 0) AS humans
        FROM analytics_events
        WHERE event = 'pageview'
        GROUP BY country
        ORDER BY humans DESC
        LIMIT 20`,
      ).all<CountryRow>(),
      env.ANALYTICS_DB.prepare(
        `SELECT device, COALESCE(SUM(humans), 0) AS humans
        FROM analytics_events
        WHERE event = 'pageview'
        GROUP BY device
        ORDER BY humans DESC`,
      ).all<DeviceRow>(),
      env.ANALYTICS_DB.prepare(
        `SELECT browser, COALESCE(SUM(humans), 0) AS humans
        FROM analytics_events
        WHERE event = 'pageview'
        GROUP BY browser
        ORDER BY humans DESC`,
      ).all<BrowserRow>(),
      env.ANALYTICS_DB.prepare(
        `SELECT source, COALESCE(SUM(humans), 0) AS humans
        FROM analytics_events
        WHERE event = 'pageview'
        GROUP BY source
        ORDER BY humans DESC`,
      ).all<SourceRow>(),
      env.ANALYTICS_DB.prepare(
        `SELECT path,
          COALESCE(SUM(CASE WHEN event = 'pageview' THEN humans ELSE 0 END), 0) AS humans,
          COALESCE(SUM(CASE WHEN event = 'upload' THEN humans ELSE 0 END), 0) AS uploads,
          COALESCE(SUM(CASE WHEN event = 'download' THEN humans ELSE 0 END), 0) AS downloads
        FROM analytics_events
        GROUP BY path
        ORDER BY humans DESC
        LIMIT 15`,
      ).all<TopToolRow>(),
      env.ANALYTICS_DB.prepare(
        `SELECT day,
          COALESCE(SUM(CASE WHEN event = 'pageview' THEN humans ELSE 0 END), 0) AS humans,
          COALESCE(SUM(bots), 0) AS bots,
          COALESCE(SUM(CASE WHEN event = 'upload' THEN humans ELSE 0 END), 0) AS uploads,
          COALESCE(SUM(CASE WHEN event = 'download' THEN humans ELSE 0 END), 0) AS downloads
        FROM analytics_events
        GROUP BY day
        ORDER BY day DESC
        LIMIT 14`,
      ).all<DailyRow>(),
    ]);

    const humans = toNumber(totalsRow?.humans);
    const bots = toNumber(totalsRow?.bots);
    const uploads = toNumber(totalsRow?.uploads);
    const downloads = toNumber(totalsRow?.downloads);

    const totals = {
      humans,
      bots,
      uploads,
      downloads,
      conversionRate:
        humans > 0 ? Math.round((downloads / humans) * 100) : 0,
    };

    const countries = rows(countriesResult).map((row) => ({
      country: row.country ?? "unknown",
      humans: toNumber(row.humans),
    }));

    const devices = rows(devicesResult).map((row) => ({
      device: row.device ?? "unknown",
      humans: toNumber(row.humans),
    }));

    const browsers = rows(browsersResult).map((row) => ({
      browser: row.browser ?? "unknown",
      humans: toNumber(row.humans),
    }));

    const sources = rows(sourcesResult).map((row) => ({
      source: row.source ?? "unknown",
      humans: toNumber(row.humans),
    }));

    const topTools = rows(topToolsResult).map((row) => ({
      path: row.path ?? "",
      humans: toNumber(row.humans),
      uploads: toNumber(row.uploads),
      downloads: toNumber(row.downloads),
    }));

    const daily = rows(dailyResult)
      .map((row) => ({
        day: row.day ?? "",
        humans: toNumber(row.humans),
        bots: toNumber(row.bots),
        uploads: toNumber(row.uploads),
        downloads: toNumber(row.downloads),
      }))
      .reverse();

    return Response.json({
      configured: true,
      totals,
      countries,
      devices,
      browsers,
      sources,
      topTools,
      daily,
    });
  } catch {
    return Response.json(
      { error: "Analytics query failed" },
      { status: 500 },
    );
  }
}
