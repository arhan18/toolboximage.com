# Task: Update `src/layouts/Layout.astro` (gate ads to blog + Sketchbook fonts + theme-color)

Output file: `src/layouts/Layout.astro`

Make these exact minimal changes to `src/layouts/Layout.astro`:
1. Add `enableAds?: boolean;` to `Props` (default `enableAds = false`).
2. Gate the AdSense `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8576044511592722" crossorigin="anonymous"></script>` behind `{enableAds && ( ... )}`.
3. Add Google Fonts `<link rel="preconnect" href="https://fonts.googleapis.com" />` and `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Caveat:wght@600&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" />` after the `fonts.gstatic.com` preconnect.
4. Update `theme-color` meta tags to `#F7F5EE` (light) and `#141518` (dark).
5. Keep all other lines, slots, and scripts identical.
