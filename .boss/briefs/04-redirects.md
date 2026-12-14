# Task: Create `public/_redirects` for Cloudflare Pages

Output file: `public/_redirects`

Write a Cloudflare Pages `_redirects` file with 301 permanent redirects:
1. Merged tools:
   - `/tools/avif-to-jpg /tools/converter/ 301`
   - `/tools/avif-to-jpg/* /tools/converter/ 301`
   - `/tools/flipper /tools/rotator/ 301`
   - `/tools/flipper/* /tools/rotator/ 301`
2. English prefix cleanup:
   - `/en / 301`
   - `/en/* /:splat 301`
3. Dropped languages (`es`, `fr`, `de`, `it`, `pt`, `ru`, `zh`, `ja`, `ko`, `ar`, `hi`, `tr`):
   For each language `<lang>`:
   - `/<lang> / 301`
   - `/<lang>/* /:splat 301`
