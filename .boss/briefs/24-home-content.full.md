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
# Task: Complete ground-up Sketchbook redesign of `src/components/home/HomeContent.astro`

Output file: `src/components/home/HomeContent.astro`

Completely replace the old homepage with the clean Sketchbook design (`hf-A-home.jpg`). ZERO old sections, ZERO carousel, ZERO `MeshGradient`.
Props: `interface Props { lang?: string; }`

Structure:
1. **Hero (`padding: 48px 0 32px; text-align: center;`)**:
   - `<h1 class="sb-hero-h1">Every image tool you need.<br />Nothing <span class="sketch-highlight">leaves your device.</span></h1>`
   - `<p class="sb-hero-sub">Compress, convert, resize and edit images right in your browser. Free, no sign-up, no uploads.</p>`
2. **Browser-framed Drop Zone (`max-width: 720px; margin: 0 auto; position: relative;`)**:
   - Crisp `#FFFFFF` (`var(--card)`) window (`border: 1.5px solid var(--ink-3); border-radius: 16px; overflow: hidden;`).
   - Top chrome bar (`padding: 10px 16px; border-bottom: 1px solid var(--line); display: flex; align-items: center; gap: 12px;`): 3 small dots (`#9CA3AF`) + pill URL `toolboximage.com`.
   - Inner dashed drop zone (`margin: 18px; border: 1.5px dashed var(--ink-3); border-radius: 12px; padding: 36px 20px; text-align: center; cursor: pointer;`):
     - Cobalt upload SVG icon, bold `Drop images here or click to browse`, solid cobalt button `Choose images` (`background: var(--cobalt); color: #fff; border-radius: 10px; padding: 10px 24px; font-weight: 600;`), hidden `<input type="file" multiple accept="image/*" data-home-file-input />`.
   - Floating coral note (`class="sketch-note sb-drop-note"`): `try it, nothing uploads` + small curved coral SVG arrow pointing left to the drop zone.
   - Tool Picker Modal (`data-tool-picker-overlay hidden`) with the 16 curated tools + `Cancel — remove files` button (`data-tool-picker-close`).
3. **`Pick a tool` section (`max-width: 1120px; margin: 44px auto 0; padding: 0 20px 56px;`)**:
   - Centered `<h2 class="sb-section-h2">Pick a tool</h2>`
   - Interactive category filter pills (`All`, `Compress`, `Convert`, `Resize & Crop`, `Edit`, `Analyze`) with `data-filter-pill="<cat>"`. Active pill (`All` by default) has `background: var(--cobalt); color: #fff; border-color: var(--cobalt);`.
   - 4-column grid (`grid-template-columns: repeat(4, 1fr); gap: 14px;`, 2-col on `<= 900px`, 1-col on `<= 540px`) of the 16 curated tools:
     - Compress: `Compress` (`/compressor/`)
     - Convert: `Convert` (`/tools/converter/`), `Image to PDF` (`/tools/image-to-pdf/`), `HEIC to JPG` (`/tools/heic-converter/`), `ICO Converter` (`/tools/ico-converter/`)
     - Resize & Crop: `Resize` (`/tools/resizer/`), `Crop` (`/tools/cropper/`), `Passport photo` (`/tools/passport/`), `Circle Crop` (`/tools/circle-crop/`)
     - Edit: `Remove background` (`/tools/background-remover/`), `Rotate & Flip` (`/tools/rotator/`), `Watermark` (`/tools/watermark/`), `Redact PII` (`/tools/image-redactor/`), `Optimize SVG` (`/tools/svg-optimizer/`)
     - Analyze: `Metadata` (`/tools/metadata/`), `Color Picker` (`/tools/color-picker/`)
   - Each card is `<a href={t.href} class="sketch-card" data-tool-cat={t.cat}>` with a 22px cobalt SVG icon on the left + bold tool name on the right.
4. **Compact Creator Safe Zones + Privacy strip (`max-width: 1120px; margin: 0 auto 56px; padding: 24px; background: var(--paper-2); border: 1px solid var(--line); border-radius: 16px;`)**:
   - Row of 5 Creator Safe-Zone links (`/tools/youtube-thumbnail-safe-zone/`, `/tools/youtube-shorts-safe-zone/`, `/tools/instagram-reels-safe-zone/`, `/tools/youtube-banner-safe-area/`, `/tools/youtube-title-thumbnail-preview/`).
   - 3 concise trust items: `100% browser-local` · `Zero uploads or sign-up` · `No ads on tool pages`.

Client `<script>`:
- Wire drop zone click/drag/drop + file input -> `storeFiles(files)` from `../../lib/file-transfer` -> show `[data-tool-picker-overlay]`.
- Wire `[data-tool-picker-close]` and `Escape` -> hide overlay + `void clearStoredFiles()`.
- Wire `[data-tool-picker-link]` -> `sessionStorage.setItem('toolboximage:transfer', '1')` -> navigate.
- Wire `[data-filter-pill]` -> toggle active class and show/hide `[data-tool-cat]` cards.
