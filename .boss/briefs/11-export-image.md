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
