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
# Task: Create `src/components/tools/ScreenshotMockupTool.astro`

Output file: `src/components/tools/ScreenshotMockupTool.astro`

Build a clean, 100% browser-local Screenshot Mockup Maker:
- Upload: `<input type="file" accept="image/*" data-sm-input />` + drop zone (`Drop screenshot here or click to browse`).
- Controls:
  - Frame style: `<select data-sm-frame>` (`browser`, `window`, `none`)
  - Background: `<select data-sm-bg>` (`#F7F5EE` Paper, `#1F3FD1` Cobalt, `#FFD84D` Sun, `#16181D` Charcoal)
  - Padding: `<input type="range" min="24" max="96" value="48" data-sm-pad />`
  - Corner radius: `<input type="range" min="8" max="24" value="14" data-sm-radius />`
- Preview: `<canvas data-sm-canvas style="max-width:100%;height:auto;border-radius:12px;"></canvas>`
- Action: `<button type="button" class="results-btn results-btn-primary" data-sm-download disabled>Download PNG</button>`
- Client `<script>`:
  - On file select/drop: load `HTMLImageElement`, render onto `<canvas data-sm-canvas>` with chosen background, padding, rounded-rect clip, subtle shadow, and optional macOS/browser title bar (3 dots).
  - Re-render live when any control changes.
  - On `data-sm-download` click: `canvas.toBlob((blob) => { ... }, 'image/png')` and trigger `<a download="mockup.png">`.
