# Task: Create `src/components/tools/SplitPdfTool.astro`

Output file: `src/components/tools/SplitPdfTool.astro`

Build a 100% browser-local PDF Splitter using `pdf-lib`:
- Import `{ PDFDocument }` from `'pdf-lib'`.
- Upload: `<input type="file" accept="application/pdf" data-sp-input />` + drop zone.
- Controls: `<p data-sp-info></p>` (shows total pages), `<input type="text" value="1" data-sp-range placeholder="e.g. 1-3, 5" />`.
- Action: `<button type="button" class="results-btn results-btn-primary" data-sp-split disabled>Split & Download PDF</button>`.
- Client `<script>`:
  - Parse page ranges (`1-3, 5` -> 0-based indices clamped to `0..pageCount-1`), copy selected pages into a new `PDFDocument`, save, and trigger `<a download="split.pdf">`.
