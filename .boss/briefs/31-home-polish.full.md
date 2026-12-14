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
# Task: Polish `src/components/home/HomeContent.astro` (right-side coral arrow + Bricolage Grotesque + Excalifont)

Output file: `src/components/home/HomeContent.astro`

Keep the clean Sketchbook homepage (`hf-A-home.jpg`), with these exact fixes:
1. All headings (`h1`, `h2`) use `font-family: var(--font-display)` (`Bricolage Grotesque 800`), zero serif fonts anywhere.
2. Wrap the browser-framed drop zone in `<div class="sb-drop-wrap">` (`max-width: 720px; margin: 0 auto; position: relative;`).
3. Position the coral `Excalifont` note `try it, nothing uploads` + curved coral SVG arrow **to the RIGHT of the browser-framed drop zone** on desktop:
   - `@media (min-width: 1024px) { .sb-drop-note { position: absolute; right: -175px; top: 38%; width: 160px; text-align: left; } }`
   - On `< 1024px`, center `.sb-drop-note` cleanly below the drop zone (`margin-top: 12px`).
4. Ensure generous horizontal padding (`padding: 0 24px`) on all sections.
5. Keep the 6 interactive category filter pills (`All`, `Compress`, `Convert`, `Resize & Crop`, `Edit`, `Analyze`), 16-tool grid, Tool Picker Modal (`storeFiles` / `clearStoredFiles`), and compact Creator Safe Zones + Privacy strip.
