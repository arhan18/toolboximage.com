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
# Task: Sketchbook redesign of `src/components/tools/ToolHeader.astro`

Output file: `src/components/tools/ToolHeader.astro`

Clean `hf-B-tool.jpg` header (NO status badge pill):
- Props: `interface Props { tool: ToolConfig; lang?: LangCode; }`
- Render:
```astro
<header class="sb-tool-header">
  <h1 class="sb-tool-h1">{tool.name}</h1>
  <p class="sb-tool-desc">{tool.longDescription ?? tool.description}</p>
  <slot name="header-meta" />
</header>
```
- Style: `max-width: 680px; margin-top: 8px;`, `.sb-tool-h1` (`font-family: var(--font-display); font-weight: 800; font-size: clamp(1.75rem, 3.5vw, 2.5rem); line-height: 1.1; margin: 0 0 8px; color: var(--ink);`), `.sb-tool-desc` (`color: var(--ink-2); font-size: 1rem; margin: 0;`).
