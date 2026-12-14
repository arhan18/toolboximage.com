IMPORTANT: Do NOT call any tools, do NOT read files, and do NOT run shell commands. Output ONLY exact === FILE: relative/path.ext === ... === END === blocks as plain text.

# Worker rules
- Output format per file, nothing else outside blocks:
  === FILE: relative/path.ext ===
  <full file contents>
  === END ===
- Write only the files named in the brief. Full file contents, no diffs, no "rest unchanged".
- Use exactly the imports, interfaces, and copy given in the brief. Invent nothing.
- Stack: Astro 7 + TypeScript (strict) + Tailwind v4. Playwright for e2e tests. Client JS in <script> tags inside .astro files.
- Design: use only the tokens/CSS variables from DESIGN.md (colors, fonts, spacing). No raw hex or arbitrary px in components.
- Accessibility: semantic HTML, one h1 per page, alt text on images, visible focus states, WCAG AA contrast, buttons are <button>, links are <a>/<Link>.
- Real copy only: use the exact text given in the brief. Never invent business names, phone numbers, prices, or testimonials.
- Banned: lorem ipsum, TODO, FIXME, placeholder, "your text here", console.log leftovers.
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
