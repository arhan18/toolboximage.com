# ToolBox Image Redesign — Execution Plan

## 1. Approved Scope & Tool Disposition

### Remove (fake / off-brand / unimplemented)
- `text-to-image` (sends prompts to Pollinations.ai third-party server, contradicts "nothing leaves your device") + delete `workers/text-to-image-worker/`.
- `watermark-remover` (`status: 'planned'`, no tool exists) + delete `src/lib/tools/watermark-remover.ts`.

### Merge (with 301 redirects in `public/_redirects`)
- `/tools/avif-to-jpg/*` -> `/tools/converter/` (preset AVIF->JPG supported in converter).
- `/tools/flipper/*` -> `/tools/rotator/` (rotator already has flip controls).

### Drop 12 Non-English Languages
- Remove `src/pages/[lang].astro`, `src/pages/[lang]/[...slug].astro`, `src/pages/[lang]/`, and non-English i18n bundles.
- Simplify `src/i18n/` to English-only strings (eliminates all raw i18n keys).

### Fix Broken & Bloated Tools
- **Shared MIME-matched exporter (`src/lib/export-image.ts`):** fixes `rotator`, `sharpen`, `blur-image`, `denoiser`, `watermark`, `color-correction` (stops saving PNG bytes under `.jpg` extension with 6–14x bloat; preserves input MIME or user-chosen output format).
- **Shared Canvas filter engine (`src/lib/filter-engine.ts`):** powers `sharpen`, `blur-image`, `denoiser`, `color-correction`, and `art-filter`.
- **`svg-optimizer`:** fix broken SVGO browser loading with a pure-TS deterministic SVG optimizer + unit & E2E byte-reduction tests.
- **`image-redactor`:** add working Download button using MIME-matched exporter.
- **`resizer`:** fix `snapEdge is not defined` error in crop/resize handle code.
- **`converter`:** prevent JPG->JPG bloat when quality/settings match; support AVIF->JPG preset.
- **`compressor`:** verify default quality achieves real size reduction without growing files.
- **`heic-converter`:** test with real `.heic` fixture or clear unsupported-file error handling.
- **`art-filter`, `image-dimension-checker`, `aspect-ratio-calculator`, `image-to-pdf`, `meme-generator`:** fix all raw i18n keys and missing test fixture `demo-before.png`.
- **Site-wide:** fix duplicate "Live Live" badge in `ToolHeader.astro`.

## 2. Frozen Interfaces

### `src/lib/export-image.ts`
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

export function canvasToExportedImage(canvas: HTMLCanvasElement, opts: ExportOptions): Promise<ExportedImage>;
export function mimeToExtension(mime: OutputFormat): 'jpg' | 'png' | 'webp' | 'avif';
export function detectOutputFormat(inputFile: File, requested?: OutputFormat | 'original'): OutputFormat;
```

### `src/lib/filter-engine.ts`
```ts
export type FilterKind = 'sharpen' | 'blur' | 'denoise' | 'color' | 'art';

export interface FilterParams {
  kind: FilterKind;
  strength: number; // 0..100
  brightness?: number; // -100..100
  contrast?: number; // -100..100
  saturation?: number; // -100..100
  preset?: 'oil' | 'sketch' | 'watercolor' | 'mosaic' | 'neon' | 'pop' | 'pointillism' | 'crosshatch';
}

export function applyFilterToCanvas(
  source: HTMLCanvasElement | ImageBitmap,
  target: HTMLCanvasElement,
  params: FilterParams,
): void;
```

### `src/layouts/Layout.astro`
- Add `enableAds?: boolean` (default `false`; only `BlogIndexPage` and `BlogPostPage` pass `enableAds={true}`).

### `src/components/tools/ToolWorkspace.astro`
- Props: `tool: ToolConfig`
- Named slots: `preview`, `controls`, `result`.

## 3. Execution Phases (Boss Mode via `.boss/builder.py`)
1. **Phase 1 — Cleanup, English-Only & Remove Fake Tools:** Delete `text-to-image`, `workers/text-to-image-worker`, `watermark-remover`, `flipper`, `avif-to-jpg` standalone pages, and `[lang]` routes; add `public/_redirects`; clean `src/types/index.ts`, `src/lib/tools.ts`, and English-only strings.
2. **Phase 2 — Sketchbook Design System & Core Shell:** Rewrite `src/styles/global.css`, `src/styles/fonts.css`, `src/layouts/Layout.astro` (ads gated by `enableAds`), `Navbar.astro`, `Footer.astro`, `ToolHeader.astro` (fix "Live Live"), `ToolWorkspace.astro`.
3. **Phase 3 — Shared Engines & Tool Fixes:** Build `src/lib/export-image.ts` + unit tests, `src/lib/filter-engine.ts` + unit tests, fix `svg-optimizer`, `image-redactor`, `resizer`, `converter`, `rotator`, `sharpen`, `blur-image`, `denoiser`, `watermark`, `color-correction`, `art-filter`, `image-dimension-checker`, `aspect-ratio-calculator`, `image-to-pdf`, `meme-generator`.
4. **Phase 4 — Redesigned Pages (Home, Tool Pages, Blog):** Rebuild Home (`index.astro` / `HomeContent.astro`), migrate tool pages to `ToolWorkspace.astro`, rebuild Blog index & post pages with max 2 fixed labelled ad slots.
5. **Phase 5 — Security, Compliance, Testing & Red-Team:**
   - Add full security headers to `public/_headers` (CSP, HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin` — tuned for local ONNX/WASM workers and blog-only AdSense).
   - Run `npm audit`, Vitest unit tests, full Playwright E2E + `e2e/audit/tool-audit.spec.ts` (real magic bytes, MIME match, no bloat, no console errors, no raw i18n keys).
   - Visual QA on desktop (1440px) & mobile (375px), accessibility check, Lighthouse check, `prelaunch-compliance`, and `python3 .boss/redteam.py`.

## 4. Verification Commands
```bash
npx tsc --noEmit
npm run test:unit
npm run build
npx playwright test
bash .boss/check.sh
python3 .boss/redteam.py
```
