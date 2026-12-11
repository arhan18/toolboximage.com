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

# Brief 01: generic deep tool audit spec

Write exactly ONE file: `e2e/audit/tool-audit.spec.ts`

Purpose: for every tool page, act like a real user (upload a real image, press the main action, download the result) and RECORD what happened. Tests must never fail on tool problems; they only record. Results go to one JSON file per tool plus a screenshot.

## Exact imports (use only these)
```ts
import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
```

## Constants (copy verbatim)
```ts
const OUT_DIR = path.resolve('audit-results');
const IMG_JPG = path.resolve('public/images/demo-before.jpg');
const IMG_EXIF = path.resolve('e2e/fixtures/with-exif.jpg');
const IMG_SVG = path.resolve('e2e/fixtures/test.svg');

const TOOLS: { url: string; file: string | null }[] = [
  { url: '/compressor/', file: IMG_JPG },
  { url: '/tools/converter/', file: IMG_JPG },
  { url: '/tools/avif-to-jpg/', file: IMG_JPG },
  { url: '/tools/art-filter/', file: IMG_JPG },
  { url: '/tools/resizer/', file: IMG_JPG },
  { url: '/tools/cropper/', file: IMG_JPG },
  { url: '/tools/rotator/', file: IMG_JPG },
  { url: '/tools/watermark/', file: IMG_JPG },
  { url: '/tools/passport/', file: IMG_JPG },
  { url: '/tools/flipper/', file: IMG_JPG },
  { url: '/tools/signature/', file: IMG_JPG },
  { url: '/tools/heic-converter/', file: IMG_JPG },
  { url: '/tools/image-to-pdf/', file: IMG_JPG },
  { url: '/tools/circle-crop/', file: IMG_JPG },
  { url: '/tools/image-redactor/', file: IMG_JPG },
  { url: '/tools/background-remover/', file: IMG_JPG },
  { url: '/tools/watermark-remover/', file: IMG_JPG },
  { url: '/tools/metadata/', file: IMG_EXIF },
  { url: '/tools/sharpen/', file: IMG_JPG },
  { url: '/tools/blur-image/', file: IMG_JPG },
  { url: '/tools/denoiser/', file: IMG_JPG },
  { url: '/tools/ico-converter/', file: IMG_JPG },
  { url: '/tools/batch-renamer/', file: IMG_JPG },
  { url: '/tools/color-picker/', file: IMG_JPG },
  { url: '/tools/dominant-color-extractor/', file: IMG_JPG },
  { url: '/tools/svg-optimizer/', file: IMG_SVG },
  { url: '/tools/color-correction/', file: IMG_JPG },
  { url: '/tools/text-to-image/', file: null },
  { url: '/tools/aspect-ratio-calculator/', file: IMG_JPG },
  { url: '/tools/meme-generator/', file: IMG_JPG },
  { url: '/tools/image-to-base64/', file: IMG_JPG },
  { url: '/tools/image-dimension-checker/', file: IMG_JPG },
  { url: '/tools/qr-code-generator/', file: null },
  { url: '/tools/youtube-thumbnail-safe-zone/', file: IMG_JPG },
  { url: '/tools/youtube-shorts-safe-zone/', file: IMG_JPG },
  { url: '/tools/youtube-banner-safe-area/', file: IMG_JPG },
  { url: '/tools/instagram-reels-safe-zone/', file: IMG_JPG },
  { url: '/tools/youtube-title-thumbnail-preview/', file: IMG_JPG },
];

const ACTION_RE = /^(compress|convert|apply|process|remove|generate|resize|crop|rotate|flip|sharpen|blur|denoise|redact|optimi[sz]e|create|make|extract|rename|export|start|run|encode|check)/i;
const DOWNLOAD_RE = /download|save/i;
const MAGIC: Record<string, number[]> = {
  jpeg: [0xff, 0xd8, 0xff],
  png: [0x89, 0x50, 0x4e, 0x47],
  webp: [0x52, 0x49, 0x46, 0x46],
  pdf: [0x25, 0x50, 0x44, 0x46],
  gif: [0x47, 0x49, 0x46],
  ico: [0x00, 0x00, 0x01, 0x00],
  zip: [0x50, 0x4b, 0x03, 0x04],
};
```

## Result type (copy verbatim)
```ts
interface AuditResult {
  url: string;
  httpStatus: number | null;
  h1: string | null;
  consoleErrors: string[];
  pageErrors: string[];
  failedRequests: string[];
  hasFileInput: boolean;
  uploaded: boolean;
  previewAfterUpload: boolean;
  actionClicked: string | null;
  downloadClicked: string | null;
  download: { name: string; bytes: number; detected: string | null } | null;
  textOutputChars: number;
  notes: string[];
  ms: number;
}
```

## Behaviour
1. `test.describe.configure({ mode: 'parallel' });` and `test.setTimeout(120_000);`
2. `test.beforeAll`: `fs.mkdirSync(OUT_DIR, { recursive: true })`.
3. Helper `detect(buf: Buffer): string | null` — return the MAGIC key whose bytes match the start of buf; if none, and buf starts with `<` (after trimming whitespace, utf8 first 200 chars) return `'svg-or-xml'`; if first 200 chars contain `data:image` return `'data-url'`; else null.
4. Helper `slug(url)` → url with slashes replaced by `_`, trimmed of leading/trailing `_` (e.g. `tools_converter`).
5. Helper `visibleButtons(page)` → `page.locator('button:visible, a[download]:visible, [role="button"]:visible')`. Read each element's trimmed innerText (limit 40 elements) with index.
6. For each entry in TOOLS, `test(entry.url, async ({ page }) => { ... })`:
   - start timer; init result with defaults (nulls, empty arrays, false, 0).
   - listen: `page.on('console', m => m.type()==='error' && push text)`, `page.on('pageerror', e => push e.message)`, `page.on('requestfailed', r => push r.url())`, `page.on('response', r => { if (r.status() >= 400) push \`${r.status()} ${r.url()}\` into failedRequests })`.
   - `const resp = await page.goto(entry.url, { waitUntil: 'load' })`; httpStatus = resp?.status() ?? null.
   - h1 = first `h1` textContent trimmed, or null (use `.first().textContent({ timeout: 3000 }).catch(() => null)`).
   - fileInput = `page.locator('input[type="file"]').first()`; hasFileInput = (await page.locator('input[type="file"]').count()) > 0.
   - If entry.file and hasFileInput: `await fileInput.setInputFiles(entry.file)`, uploaded = true, wait 2500 ms. previewAfterUpload = evaluate in page: true if any visible `img` with naturalWidth>0 and src starting with `blob:` or `data:`, OR any visible `canvas` with width>0 and height>0.
   - If entry.file is null: if a visible `textarea` exists, fill first with `a red apple on a wooden table`; else if a visible `input[type="text"], input[type="url"]` exists, fill first with `https://toolboximage.com`. Add note `'filled text input'`.
   - Action: among visible buttons, find first whose innerText matches ACTION_RE and NOT DOWNLOAD_RE and is enabled. If found, set actionClicked = its text, click it, then wait up to 20 s for either a download-ish visible button/link to appear or 8 s to pass (use `page.waitForTimeout(8000)` simple approach is acceptable). Wrap in try/catch → push error message into notes.
   - Download: among visible buttons/links, find first enabled whose innerText matches DOWNLOAD_RE. If found, set downloadClicked; `const dlPromise = page.waitForEvent('download', { timeout: 20_000 }).catch(() => null)`; click; `const dl = await dlPromise`. If dl: path = await dl.path(); buf = fs.readFileSync(path); download = { name: dl.suggestedFilename(), bytes: buf.length, detected: detect(buf) }. Else push note `'download button clicked but no file'`.
   - textOutputChars = longest value length among visible `textarea, output, pre, code` (evaluate in page), excluding the textarea we filled.
   - Screenshot full page to `path.join(OUT_DIR, slug(entry.url) + '.png')`.
   - ms = elapsed; write JSON (2-space) to `path.join(OUT_DIR, slug(entry.url) + '.json')`.
   - Wrap the whole body after goto in try/catch; on catch push `'fatal: ' + message` to notes and still write the JSON.
7. No `expect` calls anywhere. No console.log. Strict TypeScript, explicit types for helpers (use `import type { Page } from '@playwright/test'` is NOT allowed — instead type page params as `Parameters<Parameters<typeof test>[1]>[0]['page']`).
8. File must be under 250 lines.
