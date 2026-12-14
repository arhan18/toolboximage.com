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
# Task: Create `src/lib/export-image.ts` (shared MIME-matched image exporter)

Output file: `src/lib/export-image.ts`

Implement the frozen interface:
```ts
export type OutputFormat = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/avif';

export interface ExportOptions {
  format: OutputFormat;
  quality?: number; // 0.1..1.0, default 0.88 for lossy
  filenameBase: string;
  suffix?: string;
}

export interface ExportedImage {
  blob: Blob;
  filename: string;
  mime: OutputFormat;
  size: number;
  width: number;
  height: number;
}

export function mimeToExtension(mime: OutputFormat): 'jpg' | 'png' | 'webp' | 'avif';
export function detectOutputFormat(inputFile: File, requested?: OutputFormat | 'original'): OutputFormat;
export function canvasToExportedImage(canvas: HTMLCanvasElement, opts: ExportOptions): Promise<ExportedImage>;
```

Rules:
- `mimeToExtension`: `'image/jpeg' -> 'jpg'`, `'image/png' -> 'png'`, `'image/webp' -> 'webp'`, `'image/avif' -> 'avif'`.
- `detectOutputFormat(inputFile, requested)`: if `requested` is provided and not `'original'`, return `requested`. Otherwise check `inputFile.type`: if it is `'image/png'`, `'image/webp'`, `'image/avif'`, or `'image/jpeg'`, return it; otherwise default to `'image/jpeg'`.
- `canvasToExportedImage(canvas, opts)`: use `canvas.toBlob(resolve, format, quality)` where `quality` defaults to `0.88` for lossy formats (ignored for `'image/png'`). If `format === 'image/avif'` and `blob` is null or `blob.type !== 'image/avif'`, fall back to `'image/webp'`. Always derive the final filename extension from the actual `blob.type` (never save PNG bytes as `.jpg`), using `filenameBase` (sanitized/stripped of any trailing extension) + `(suffix ?? '')` + `.` + `ext`.
