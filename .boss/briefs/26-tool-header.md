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
