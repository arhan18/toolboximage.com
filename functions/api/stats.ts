interface Env {
  ANALYTICS_DB?: D1Database;
  ANALYTICS_TOKEN?: string;
}

interface TotalsRow {
  humans: number | null;
  bots: number | null;
  uploads: number | null;
  downloads: number | null;
}

interface TopToolRow {
  path: string;
  humans: number | null;
}

interface DailyRow {
  day: string;
  humans: number | null;
  bots: number | null;
  uploads: number | null;
  downloads: number | null;
}

const emptyTotals = { humans: 0, bots: 0, uploads: 0, downloads: 0 };

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const expected = env.ANALYTICS_TOKEN;

  if (expected) {
    const header = request.headers.get("Authorization");
    const bearer = header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : null;
    const urlToken = new URL(request.url).searchParams.get("token");

    if (bearer !== expected && urlToken !== expected) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  if (!env.ANALYTICS_DB) {
    return Response.json({
      configured: false,
      totals: emptyTotals,
      topTools: [],
      daily: [],
    });
  }

  try {
    const [totalsResult, topToolsResult, dailyResult] = await Promise.all([
      env.ANALYTICS_DB.prepare(
        "SELECT COALESCE(SUM(humans), 0) AS humans, COALESCE(SUM(bots), 0) AS bots, COALESCE(SUM(uploads), 0) AS uploads, COALESCE(SUM(downloads), 0) AS downloads FROM stats",
      ).all<TotalsRow>(),
      env.ANALYTICS_DB.prepare(
        "SELECT path, COALESCE(SUM(humans), 0) AS humans FROM stats GROUP BY path ORDER BY humans DESC LIMIT 10",
      ).all<TopToolRow>(),
      env.ANALYTICS_DB.prepare(
        "SELECT day, COALESCE(SUM(humans), 0) AS humans, COALESCE(SUM(bots), 0) AS bots, COALESCE(SUM(uploads), 0) AS uploads, COALESCE(SUM(downloads), 0) AS downloads FROM stats WHERE day >= date('now', '-13 days') GROUP BY day ORDER BY day ASC",
      ).all<DailyRow>(),
    ]);

    const totalsRow = totalsResult.results?.[0];

    return Response.json({
      configured: true,
      totals: {
        humans: Number(totalsRow?.humans ?? 0),
        bots: Number(totalsRow?.bots ?? 0),
        uploads: Number(totalsRow?.uploads ?? 0),
        downloads: Number(totalsRow?.downloads ?? 0),
      },
      topTools: (topToolsResult.results ?? []).map((row) => ({
        path: row.path,
        humans: Number(row.humans ?? 0),
      })),
      daily: (dailyResult.results ?? []).map((row) => ({
        day: row.day,
        humans: Number(row.humans ?? 0),
        bots: Number(row.bots ?? 0),
        uploads: Number(row.uploads ?? 0),
        downloads: Number(row.downloads ?? 0),
      })),
    });
  } catch {
    return Response.json({ error: "analytics_query_failed" }, { status: 500 });
  }
};
