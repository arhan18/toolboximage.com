export type CompressionMode = 'auto' | 'high' | 'low';

export type OutputFormat = 'auto' | 'original' | 'jpeg' | 'png' | 'webp' | 'avif';

export interface ResizeOptions {
  maxWidth?: number;
  maxHeight?: number;
  width?: number;
  height?: number;
  maintainAspectRatio?: boolean;
}

export interface CompressionSettings {
  mode: CompressionMode;
  quality: number;
  webpQuality: number;
  outputFormat: OutputFormat;
  removeMetadata: boolean;
  resize?: ResizeOptions;
}

type ResolvedOutputFormat = 'jpeg' | 'png' | 'webp' | 'avif';

export const DEFAULT_SETTINGS: CompressionSettings = {
  mode: 'auto',
  quality: 72,
  webpQuality: 72,
  outputFormat: 'original',
  removeMetadata: true,
};

export const MODE_PRESETS: Record<CompressionMode, CompressionSettings> = {
  auto: {
    mode: 'auto',
    quality: 72,
    webpQuality: 72,
    outputFormat: 'original',
    removeMetadata: true,
  },
  high: {
    mode: 'high',
    quality: 82,
    webpQuality: 82,
    outputFormat: 'original',
    removeMetadata: true,
  },
  low: {
    mode: 'low',
    quality: 55,
    webpQuality: 55,
    outputFormat: 'original',
    removeMetadata: true,
  },
};

export const SOURCE_MIME = {
  'image/jpeg': 'jpeg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
} as const satisfies Record<string, ResolvedOutputFormat>;

export const OUTPUT_MIME = {
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  avif: 'image/avif',
} as const satisfies Record<ResolvedOutputFormat, string>;

export const OUTPUT_EXT = {
  jpeg: 'jpg',
  png: 'png',
  webp: 'webp',
  avif: 'avif',
} as const satisfies Record<ResolvedOutputFormat, string>;

export function resolveOutputFormat(
  sourceMime: string,
  requested: OutputFormat = 'original',
): ResolvedOutputFormat {
  if (requested === 'jpeg' || requested === 'png' || requested === 'webp' || requested === 'avif') {
    return requested;
  }

  return SOURCE_MIME[sourceMime as keyof typeof SOURCE_MIME] ?? 'jpeg';
}

export function resolveMime(format: OutputFormat): string {
  const resolved: ResolvedOutputFormat = format === 'jpeg' || format === 'png' || format === 'webp' || format === 'avif' ? format : 'jpeg';

  return OUTPUT_MIME[resolved];
}

export function qualityFor(settings: CompressionSettings, format: OutputFormat): number {
  const quality = format === 'webp' ? settings.webpQuality : settings.quality;

  return Math.min(100, Math.max(1, Math.round(quality)));
}
