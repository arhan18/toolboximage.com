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
# Task: Create `src/components/tools/ImageUpscalerTool.astro`

Output file: `src/components/tools/ImageUpscalerTool.astro`

Build a clean, 100% browser-local 2x / 4x Image Upscaler:
- Import `{ canvasToExportedImage, detectOutputFormat, type OutputFormat }` from `'../../lib/export-image'`.
- Upload: `<input type="file" accept="image/*" data-up-input />` + drop zone.
- Controls:
  - Scale: `<select data-up-scale>` (`2`, `4`)
  - Sharpen strength: `<input type="range" min="0" max="100" value="35" data-up-sharpen />`
  - Format: `<select data-up-format>` (`original`, `image/png`, `image/jpeg`, `image/webp`)
- Preview & stats: `<p data-up-stats></p>`, `<canvas data-up-canvas style="max-width:100%;height:auto;"></canvas>`
- Actions:
  - `<button type="button" class="results-btn results-btn-primary" data-up-run disabled>Upscale</button>`
  - `<button type="button" class="results-btn results-btn-primary" data-up-download hidden>Download</button>`
- Client `<script>`:
  - On `Upscale` click: compute target `w = Math.min(4096, img.naturalWidth * scale)`, `h = Math.min(4096, img.naturalHeight * scale)` (preserving aspect ratio if capped), draw with `ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';`, apply a fast 3x3 unsharp-mask pass proportional to `sharpen / 100`, call `canvasToExportedImage(canvas, { format: detectOutputFormat(currentFile, fmt), filenameBase: currentFile.name, suffix: `_${scale}x` })`, update stats (`old -> new` dimensions & bytes), and reveal `data-up-download`.
