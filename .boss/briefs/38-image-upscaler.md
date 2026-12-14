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
