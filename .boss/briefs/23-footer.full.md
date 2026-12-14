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
# Task: Complete ground-up Sketchbook redesign of `src/components/base/Footer.astro`

Output file: `src/components/base/Footer.astro`

Build a clean, compact Sketchbook footer on `var(--paper-2)` (`border-top: 1px solid var(--line)`):
- Props: `interface Props { lang?: string; }`
- Container `max-width: 1120px; margin: 0 auto; padding: 48px 20px 32px;`.
- Top grid (`grid-template-columns: 1.4fr repeat(3, 1fr); gap: 32px;` collapsing to 1-col on `<= 768px`):
  - Brand column: `toolbox image` + `"Free browser-local image tools. Nothing leaves your device."`
  - **Tools**: `Compress` (`/compressor/`), `Convert` (`/tools/converter/`), `Resize` (`/tools/resizer/`), `Crop` (`/tools/cropper/`), `Remove Background` (`/tools/background-remover/`), `Image to PDF` (`/tools/image-to-pdf/`).
  - **Resources**: `All Tools` (`/image-tools/`), `Blog` (`/blog/`), `FAQ` (`/faq/`), `About` (`/about/`).
  - **Legal**: `Privacy Policy` (`/legal/privacy/`), `Terms` (`/legal/terms/`), `Contact` (`/contact/`).
- Bottom bar: `© {new Date().getFullYear()} ToolBox Image. All processing happens locally in your browser.`
