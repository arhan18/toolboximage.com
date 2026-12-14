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
# Task: Complete Sketchbook redesign of `src/pages/image-tools.astro`

Output file: `src/pages/image-tools.astro`

Build a clean Sketchbook "All image tools" directory page:
- Import `Layout` from `'../layouts/Layout.astro'`, `AppShell` from `'../components/layout/AppShell.astro'`, `Breadcrumbs` from `'../components/shared/Breadcrumbs.astro'`, and `{ breadcrumbSchema, softwareAppSchema }` from `'../lib/seo'`.
- Wrap in `<Layout title="All Image Tools — ToolBox Image" description="Browse all 21 free, browser-local image tools: compress, convert, resize, crop, edit, and creator safe-zone previews." schemas={[softwareAppSchema(), breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Image Tools', href: '/image-tools/' }])]}>` -> `<AppShell>`.
- `<main class="sb-tools-dir">` (`max-width: 1120px; margin: 0 auto; padding: 40px 24px 72px;`):
  - `<Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Image Tools', href: '/image-tools/' }]} />`
  - `<h1 class="sb-page-h1"><span class="sketch-highlight">All image tools</span></h1>`
  - Subtitle: `"21 focused tools that run 100% in your browser. Zero uploads, zero sign-up."`
  - Interactive category filter pills (`All`, `Compress`, `Convert`, `Resize & Crop`, `Edit`, `Analyze`, `Creators`) with `data-dir-pill="<cat>"`.
  - 3-column responsive grid (`grid-template-columns: repeat(3, 1fr); gap: 16px;`, 2-col on `<= 900px`, 1-col on `<= 580px`) of crisp `#FFFFFF` Sketchbook cards (`border: 1.25px solid var(--line-strong); border-radius: 14px; padding: 18px;`) for all 16 curated tools + 5 Creator Safe-Zone tools (`/tools/youtube-thumbnail-safe-zone/`, `/tools/youtube-shorts-safe-zone/`, `/tools/instagram-reels-safe-zone/`, `/tools/youtube-banner-safe-area/`, `/tools/youtube-title-thumbnail-preview/`).
  - Client `<script>` filtering `[data-dir-card]` by `data-cat` when clicking `[data-dir-pill]`.
