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
