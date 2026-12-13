CREATE TABLE IF NOT EXISTS daily_stats (
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  event TEXT NOT NULL,
  country TEXT NOT NULL,
  humans INTEGER NOT NULL DEFAULT 0,
  bots INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, path, event, country)
);
