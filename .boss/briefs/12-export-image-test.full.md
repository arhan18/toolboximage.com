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
