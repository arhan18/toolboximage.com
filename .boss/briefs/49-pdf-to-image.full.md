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
# Task: Create `src/components/tools/PdfToImageTool.astro`

Output file: `src/components/tools/PdfToImageTool.astro`

Build a 100% browser-local PDF to Image converter using `pdfjs-dist`:
- Import `* as pdfjsLib` from `'pdfjs-dist'` and `workerSrc` from `'pdfjs-dist/build/pdf.worker.min.mjs?url'`.
- Set `pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;`.
- Upload: `<input type="file" accept="application/pdf" data-p2i-input />` + drop zone.
- Controls: `<select data-p2i-format>` (`image/png` PNG, `image/jpeg` JPEG), `<select data-p2i-scale>` (`1.5`, `2`).
- Output: `<div data-p2i-pages></div>` rendering each page `<canvas>` + per-page `<a download="page-N.png">` button.
