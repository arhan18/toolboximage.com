# Task: Complete Sketchbook redesign of `src/pages/about.astro`

Output file: `src/pages/about.astro`

Completely replace `src/pages/about.astro` with a clean Sketchbook page (NO `MeshGradient`, NO old Vercel blocks):
- Import `Layout` from `'../layouts/Layout.astro'`, `AppShell` from `'../components/layout/AppShell.astro'`, `Breadcrumbs` from `'../components/shared/Breadcrumbs.astro'`, and `{ breadcrumbSchema }` from `'../lib/seo'`.
- `<main class="sb-about-page">` (`max-width: 860px; margin: 0 auto; padding: 48px 24px 80px;`):
  - `<Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'About', href: '/about/' }]} />`
  - `<h1 class="sb-page-h1">Built so your images <span class="sketch-highlight">never leave your device.</span></h1>`
  - Lead paragraph: `"ToolBox Image is a fast, private image toolkit. Every compression, conversion, resize, and redaction runs locally in your browser."`
  - 3-column Sketchbook cards (`100% Browser-Local`, `Zero Uploads or Sign-up`, `Fast, Focused Tools`).
  - Privacy & tech card explaining HTML5 Canvas, WebAssembly, and local ONNX inference.
  - Cobalt CTA button `<a href="/image-tools/" class="sb-cta-btn">Browse all tools</a>`.
