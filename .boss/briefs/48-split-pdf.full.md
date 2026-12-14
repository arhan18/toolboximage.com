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
# Task: Create `src/components/tools/SplitPdfTool.astro`

Output file: `src/components/tools/SplitPdfTool.astro`

Build a 100% browser-local PDF Splitter using `pdf-lib`:
- Import `{ PDFDocument }` from `'pdf-lib'`.
- Upload: `<input type="file" accept="application/pdf" data-sp-input />` + drop zone.
- Controls: `<p data-sp-info></p>` (shows total pages), `<input type="text" value="1" data-sp-range placeholder="e.g. 1-3, 5" />`.
- Action: `<button type="button" class="results-btn results-btn-primary" data-sp-split disabled>Split & Download PDF</button>`.
- Client `<script>`:
  - Parse page ranges (`1-3, 5` -> 0-based indices clamped to `0..pageCount-1`), copy selected pages into a new `PDFDocument`, save, and trigger `<a download="split.pdf">`.
