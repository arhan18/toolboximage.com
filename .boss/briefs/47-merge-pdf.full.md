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
# Task: Create `src/components/tools/MergePdfTool.astro`

Output file: `src/components/tools/MergePdfTool.astro`

Build a 100% browser-local PDF Merger using `pdf-lib`:
- Import `{ PDFDocument }` from `'pdf-lib'`.
- Upload: `<input type="file" accept="application/pdf" multiple data-mp-input />` + drop zone (`Drop PDF files here or click to browse`).
- File list `<ul data-mp-list></ul>` showing selected PDFs + remove button.
- Action: `<button type="button" class="results-btn results-btn-primary" data-mp-merge disabled>Merge PDFs</button>` + `<p data-mp-status></p>`.
- Client `<script>`:
  - On merge click: create `const merged = await PDFDocument.create()`, loop through files, `PDFDocument.load(await f.arrayBuffer())`, `copyPages`, `addPage`, `merged.save()`, create `Blob([bytes], { type: 'application/pdf' })`, and trigger `<a download="merged.pdf">`.
