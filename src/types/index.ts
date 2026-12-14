type ToolId =
  | 'compressor'
  | 'screenshot-mockup'
  | 'image-upscaler'
  | 'converter'
  | 'resizer'
  | 'cropper'
  | 'background-remover'
  | 'heic-converter'
  | 'metadata'
  | 'rotator'
  | 'format-viewer'
  | 'image-to-pdf'
  | 'merge-pdf'
  | 'compress-pdf'
  | 'split-pdf'
  | 'pdf-to-image'
  | 'circle-crop'
  | 'image-redactor'
  | 'color-picker'
  | 'svg-optimizer'
  | 'ico-converter'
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
