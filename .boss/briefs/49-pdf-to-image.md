# Task: Create `src/components/tools/PdfToImageTool.astro`

Output file: `src/components/tools/PdfToImageTool.astro`

Build a 100% browser-local PDF to Image converter using `pdfjs-dist`:
- Import `* as pdfjsLib` from `'pdfjs-dist'` and `workerSrc` from `'pdfjs-dist/build/pdf.worker.min.mjs?url'`.
- Set `pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;`.
- Upload: `<input type="file" accept="application/pdf" data-p2i-input />` + drop zone.
- Controls: `<select data-p2i-format>` (`image/png` PNG, `image/jpeg` JPEG), `<select data-p2i-scale>` (`1.5`, `2`).
- Output: `<div data-p2i-pages></div>` rendering each page `<canvas>` + per-page `<a download="page-N.png">` button.
