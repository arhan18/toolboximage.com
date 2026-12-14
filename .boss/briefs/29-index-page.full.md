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
# Task: Remove `CreatorToolsSection` from `src/pages/index.astro`

Output file: `src/pages/index.astro`

Remove `import CreatorToolsSection from '../components/home/CreatorToolsSection.astro';` and `<CreatorToolsSection />`. Keep everything else identical:
```astro
---
import Layout from '../layouts/Layout.astro';
import AppShell from '../components/layout/AppShell.astro';
import HomeContent from '../components/home/HomeContent.astro';
import { softwareAppSchema, breadcrumbSchema } from '../lib/seo';
---
<Layout
  title="ToolBox Image — Free Image Tools"
  description="Free online image tools — compress, resize, convert, crop, and edit images instantly in your browser. No uploads. No limits. No sign-up."
  lang="en"
  ogImage="/og-image.png"
  ogType="website"
  schemas={[
    softwareAppSchema(),
    breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Image Tools', href: '/image-tools' }]),
  ]}
>
  <AppShell>
    <HomeContent lang="en" />
  </AppShell>
</Layout>
```
