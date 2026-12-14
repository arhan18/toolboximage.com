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
# Task: Update `src/types/index.ts`

Output file: `src/types/index.ts`

Remove `'watermark-remover'`, `'flipper'`, `'avif-to-jpg'`, and `'text-to-image'` from `ToolId`. Keep everything else identical to the original file below:

```ts
type ToolId =
  | 'compressor'
  | 'converter'
  | 'resizer'
  | 'cropper'
  | 'background-remover'
  | 'watermark-remover'
  | 'heic-converter'
  | 'metadata'
  | 'rotator'
  | 'flipper'
  | 'format-viewer'
  | 'signature'
  | 'image-to-pdf'
  | 'circle-crop'
  | 'image-redactor'
  | 'sharpen'
  | 'color-picker'
  | 'dominant-color-extractor'
  | 'svg-optimizer'
  | 'denoiser'
  | 'ico-converter'
  | 'batch-renamer'
  | 'color-correction'
  | 'blur-image'
  | 'avif-to-jpg'
  | 'art-filter'
  | 'text-to-image'
  | 'meme-generator'
  | 'image-to-base64'
  | 'qr-code-generator'
  | 'aspect-ratio-calculator'
  | 'image-dimension-checker'
  | 'youtube-thumbnail-safe-zone'
  | 'youtube-title-thumbnail-preview'
  | 'youtube-shorts-safe-zone'
  | 'instagram-reels-safe-zone'
  | 'youtube-banner-safe-area';

type CreatorSafeZoneToolId =
  | 'youtube-thumbnail-safe-zone'
  | 'youtube-title-thumbnail-preview'
  | 'youtube-shorts-safe-zone'
  | 'instagram-reels-safe-zone'
  | 'youtube-banner-safe-area';

export type { ToolId, CreatorSafeZoneToolId };
```
