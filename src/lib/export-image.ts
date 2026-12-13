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

const DEFAULT_QUALITY = 0.88;

const SUPPORTED_INPUT_TYPES: readonly OutputFormat[] = [
  'image/png',
  'image/webp',
  'image/avif',
  'image/jpeg',
];

const EXTENSION_BY_MIME: Record<OutputFormat, 'jpg' | 'png' | 'webp' | 'avif'> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
};

export function mimeToExtension(mime: OutputFormat): 'jpg' | 'png' | 'webp' | 'avif' {
  return EXTENSION_BY_MIME[mime];
}

export function detectOutputFormat(
  inputFile: File,
  requested?: OutputFormat | 'original',
): OutputFormat {
  if (requested !== undefined && requested !== 'original') {
    return requested;
  }

  const fileType = inputFile.type;
  const match = SUPPORTED_INPUT_TYPES.find((type) => type === fileType);
  return match ?? 'image/jpeg';
}

/**
 * Resolve the extension for whatever MIME the browser actually produced.
 * Browsers may ignore the requested type (most notably for AVIF), so the
 * saved filename must always follow the real blob type.
 */
function extensionForBlobType(blobType: string): 'jpg' | 'png' | 'webp' | 'avif' {
  const normalised = blobType.split(';')[0]?.trim().toLowerCase() ?? '';

  switch (normalised) {
    case 'image/png':
      return 'png';
    case 'image/webp':
      return 'webp';
    case 'image/avif':
      return 'avif';
    case 'image/jpeg':
    case 'image/jpg':
      return 'jpg';
    default:
      return 'jpg';
  }
}

function clampQuality(quality: number | undefined): number {
  if (quality === undefined || Number.isNaN(quality)) {
    return DEFAULT_QUALITY;
  }

  return Math.min(1, Math.max(0.1, quality));
}

function sanitizeBase(base: string): string {
  const withoutExtension = base.replace(/\.[a-z0-9]+$/i, '');
  const sanitized = withoutExtension
    .replace(/[^a-z0-9-_]+/gi, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');

  return sanitized.length > 0 ? sanitized : 'export';
}

function sanitizeSuffix(suffix: string): string {
  return suffix
    .replace(/[^a-z0-9-_]+/gi, '-')
    .replace(/-{2,}/g, '-');
}

function toBlob(
  canvas: HTMLCanvasElement,
  format: OutputFormat,
  quality: number | undefined,
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), format, quality);
  });
}

export async function canvasToExportedImage(
  canvas: HTMLCanvasElement,
  opts: ExportOptions,
): Promise<ExportedImage> {
  const { format, filenameBase, suffix } = opts;
  const isLossy = format !== 'image/png';
  const quality = isLossy ? clampQuality(opts.quality) : undefined;

  let blob = await toBlob(canvas, format, quality);
  let effectiveFormat: OutputFormat = format;

  if (format === 'image/avif' && (blob === null || blob.type !== 'image/avif')) {
    effectiveFormat = 'image/webp';
    blob = await toBlob(canvas, 'image/webp', clampQuality(opts.quality));
  }

  if (blob === null) {
    throw new Error(`Canvas export failed: no blob produced for ${effectiveFormat}.`);
  }

  const extension = extensionForBlobType(blob.type);
  const safeBase = sanitizeBase(filenameBase);
  const safeSuffix = suffix === undefined ? '' : sanitizeSuffix(suffix);
  const filename = `${safeBase}${safeSuffix}.${extension}`;

  return {
    blob,
    filename,
    mime: effectiveFormat,
    size: blob.size,
    width: canvas.width,
    height: canvas.height,
  };
}
