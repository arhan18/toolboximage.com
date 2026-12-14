# Task: Create `src/components/tools/MergePdfTool.astro`

Output file: `src/components/tools/MergePdfTool.astro`

Build a 100% browser-local PDF Merger using `pdf-lib`:
- Import `{ PDFDocument }` from `'pdf-lib'`.
- Upload: `<input type="file" accept="application/pdf" multiple data-mp-input />` + drop zone (`Drop PDF files here or click to browse`).
- File list `<ul data-mp-list></ul>` showing selected PDFs + remove button.
- Action: `<button type="button" class="results-btn results-btn-primary" data-mp-merge disabled>Merge PDFs</button>` + `<p data-mp-status></p>`.
- Client `<script>`:
  - On merge click: create `const merged = await PDFDocument.create()`, loop through files, `PDFDocument.load(await f.arrayBuffer())`, `copyPages`, `addPage`, `merged.save()`, create `Blob([bytes], { type: 'application/pdf' })`, and trigger `<a download="merged.pdf">`.
