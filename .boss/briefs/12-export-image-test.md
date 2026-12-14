# Retry 2: Fix `src/lib/export-image.test.ts`

Output file: `src/lib/export-image.test.ts`

`detectOutputFormat` returns `OutputFormat` (`'image/jpeg' | 'image/png' | 'image/webp' | 'image/avif'`), NOT `'png'`/`'webp'`.
Write this exact test file:
```ts
import { describe, it, expect } from 'vitest';
import { mimeToExtension, detectOutputFormat } from './export-image';

describe('mimeToExtension', () => {
  it('maps all OutputFormat values to extensions', () => {
    expect(mimeToExtension('image/jpeg')).toBe('jpg');
    expect(mimeToExtension('image/png')).toBe('png');
    expect(mimeToExtension('image/webp')).toBe('webp');
    expect(mimeToExtension('image/avif')).toBe('avif');
  });
});

describe('detectOutputFormat', () => {
  it('preserves supported source formats when requested is original or omitted', () => {
    expect(detectOutputFormat({ type: 'image/png' } as File, 'original')).toBe('image/png');
    expect(detectOutputFormat({ type: 'image/webp' } as File)).toBe('image/webp');
    expect(detectOutputFormat({ type: 'image/avif' } as File, 'original')).toBe('image/avif');
    expect(detectOutputFormat({ type: 'image/jpeg' } as File)).toBe('image/jpeg');
  });

  it('honours explicit requested format', () => {
    expect(detectOutputFormat({ type: 'image/png' } as File, 'image/webp')).toBe('image/webp');
  });

  it('falls back to image/jpeg for unsupported or empty MIME types', () => {
    expect(detectOutputFormat({ type: 'image/gif' } as File)).toBe('image/jpeg');
    expect(detectOutputFormat({ type: '' } as File)).toBe('image/jpeg');
  });
});
```
