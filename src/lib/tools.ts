import type { ToolConfig, ToolId } from '../types';
import { CREATOR_TOOL_CONFIGS } from './tools/creator-tool-configs';

export const tools: ToolConfig[] = [
  {
    id: 'screenshot-mockup',
    name: 'Screenshot Mockup Maker',
    shortName: 'Mockup',
    description: 'Wrap screenshots in clean browser or window frames with custom backgrounds — 100% local',
    icon: 'image',
    path: '/tools/screenshot-mockup/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp'],
    outputFormats: ['PNG'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'image-upscaler',
    name: '2x / 4x Image Upscaler',
    shortName: 'Upscaler',
    description: 'Upscale photos 2x or 4x locally in your browser with unsharp-mask sharpening',
    icon: 'sparkles',
    path: '/tools/image-upscaler/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp'],
    outputFormats: ['PNG', 'JPEG', 'WebP'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  // ── Live ──────────────────────────────────────────────────────────
  {
    id: 'compressor',
    name: 'Image Compressor',
    description: 'Reduce image file size online — free, no uploads',
    icon: 'compress',
    path: '/compressor/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/svg+xml', 'image/heic', 'image/heif'],
    outputFormats: ['JPEG', 'PNG', 'WebP', 'AVIF', 'GIF', 'SVG'],
    maxInputs: 200,
    maxFileSize: 100 * 1024 * 1024,
    steps: ['upload', 'configure', 'process', 'results'],
  },

  // ── Coming soon ───────────────────────────────────────────────────
  {
    id: 'converter',
    name: 'Image Converter',
    shortName: 'Converter',
    description: 'Convert JPG to PNG, WebP to JPEG, and more in your browser',
    longDescription: 'Batch convert images between formats while preserving quality. Perfect for converting HEIC to JPG, WebP to PNG, or preparing assets for specific platforms.',
    icon: 'convert',
    path: '/tools/converter/',
    category: 'convert',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/svg+xml', 'image/heic'],
    outputFormats: ['JPEG', 'PNG', 'WebP', 'AVIF', 'GIF', 'SVG'],
    maxInputs: 50,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'resizer',
    name: 'Image Resizer',
    shortName: 'Resizer',
    description: 'Resize photo dimensions for Instagram, Twitter, and LinkedIn',
    longDescription: 'Resize images for social media with preset dimension profiles for Instagram, Twitter, LinkedIn, and more. Aspect-ratio lock, fit/fill modes, batch resize.',
    icon: 'resize',
    path: '/tools/resizer/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'],
    maxInputs: 50,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'cropper',
    name: 'Image Cropper',
    shortName: 'Cropper',
    description: 'Crop photos to 4x5 for Instagram, 16x9 for YouTube, and more',
    longDescription: 'Crop images to popular aspect ratios — 1:1 for profile pics, 4:5 for Instagram, 16:9 for YouTube thumbnails. Freeform crop and batch-crop support.',
    icon: 'crop',
    path: '/tools/cropper/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    outputFormats: ['JPEG', 'PNG', 'WebP'],
    maxInputs: 20,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'rotator',
    name: 'Image Rotator',
    shortName: 'Rotator',
    description: 'Rotate images 90°, 180°, 270°, or by a custom angle',
    longDescription: 'Rotate single images or batches by preset angles or a custom degree value. Auto-crop to fit after rotation.',
    icon: 'rotate',
    path: '/tools/rotator/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'],
    outputFormats: ['JPEG', 'PNG', 'WebP', 'AVIF'],
    maxInputs: 50,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'watermark',
    name: 'Image Watermark',
    shortName: 'Watermark',
    description: 'Add text watermarks to images with custom opacity, position, and styling',
    longDescription: 'Add visible text watermarks to protect your images. Customize font, size, color, opacity, rotation, and position. Perfect for branding, copyright notices, and social media content.',
    icon: 'watermark',
    path: '/tools/watermark/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'],
    outputFormats: ['JPEG', 'PNG', 'WebP'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'passport',
    name: 'Passport Photo Maker',
    shortName: 'Passport',
    description: 'Create US passport, UK visa, and India ID photos with correct sizes',
    longDescription: 'Create passport and ID photos for US, UK, EU, India, Canada, Australia, and more. Crop to exact government dimensions, choose background color, print-ready 4x6 layout.',
    icon: 'image',
    path: '/tools/passport/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    outputFormats: ['JPEG', 'PNG'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'heic-converter',
    name: 'HEIC Converter',
    shortName: 'HEIC',
    description: 'Convert HEIC to JPG — open Apple photos on Windows and Android',
    longDescription: 'Convert Apple HEIC/HEIF photos to universally compatible JPG, PNG, or WebP. Essential for Windows, Android, and web upload workflows.',
    icon: 'image',
    path: '/tools/heic-converter/',
    category: 'convert',
    status: 'live',
    inputFormats: ['image/heic', 'image/heif'],
    outputFormats: ['JPEG', 'PNG', 'WebP'],
    maxInputs: 50,
    steps: ['upload', 'configure', 'process', 'results'],
  },

  {
    id: 'image-to-pdf',
    name: 'Image to PDF',
    shortName: 'PDF',
    description: 'Merge multiple JPG and PNG into a single PDF in your browser',
    longDescription: 'Combine multiple images into a single PDF file. Drag to reorder, choose page size (A4, Letter, or Fit to Image), orientation, margins, and image fit. All processing happens in your browser — no uploads.',
    icon: 'image',
    path: '/tools/image-to-pdf/',
    category: 'convert',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/bmp', 'image/tiff'],
    outputFormats: ['PDF'],
    maxInputs: 50,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'circle-crop',
    name: 'Circle Crop',
    shortName: 'Circle Crop',
    description: 'Crop images into perfect circles for profile pictures, logos, and round thumbnails',
    longDescription: 'Crop any image into a perfect circle with a live preview. Adjust the circle position and size, add optional borders, and download as PNG with transparency or JPEG with a solid background. All processing happens in your browser — no uploads, no sign-up.',
    icon: 'crop',
    path: '/tools/circle-crop/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    outputFormats: ['PNG', 'JPEG'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },

  {
    id: 'image-redactor',
    name: 'Image Redactor',
    shortName: 'Redactor',
    description: 'Blur faces, pixelate text, or blackout sensitive info in screenshots',
    longDescription: 'Anonymize screenshots by blurring faces, pixelating text, or blacking out sensitive information. Perfect for preparing images for public sharing, bug reports, and social media. All processing is local — no uploads.',
    icon: 'eye-off',
    path: '/tools/image-redactor/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    outputFormats: ['JPEG', 'PNG', 'WebP'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },

  // ── Planned ───────────────────────────────────────────────────────
  {
    id: 'background-remover',
    name: 'Private AI Background Remover',
    shortName: 'Bg Remover',
    description: 'Remove image background without uploading — private AI background remover, free',
    longDescription: 'Private AI background remover — remove backgrounds from images without uploading to any server. Powered by the U²-Netp model (BritishWerewolf/U-2-Netp) running 100% client-side via ONNX Runtime Web. No uploads, no servers.',
    icon: 'cut',
    path: '/tools/background-remover/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
    requiresWasm: true,
  },
  {
    id: 'metadata',
    name: 'Metadata Viewer',
    shortName: 'Metadata',
    description: 'View, edit, and strip EXIF / XMP / IPTC metadata',
    longDescription: 'Inspect and edit photo metadata: GPS location, camera settings, dates, copyright. Strip all metadata for privacy-sensitive exports.',
    icon: 'info',
    path: '/tools/metadata/',
    category: 'analyze',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'image/tiff'],
    maxInputs: 1,
    steps: ['upload', 'results'],
  },



  {
    id: 'ico-converter',
    name: 'ICO Converter',
    shortName: 'ICO',
    description: 'Convert images to ICO favicon format — create favicon.ico from PNG, JPG, and WebP',
    longDescription: 'Convert any image to ICO format for website favicons, Windows icons, and app icons. Select from 7 sizes (16×16 to 256×256), preview each size before downloading, and get a multi-resolution ICO file. Perfect for favicon.ico generation. All processing happens in your browser — no uploads.',
    icon: 'image',
    path: '/tools/ico-converter/',
    category: 'convert',
    status: 'live',
    inputFormats: ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif'],
    outputFormats: ['ICO'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },


  {
    id: 'color-picker',
    name: 'Color Picker',
    shortName: 'Color Picker',
    description: 'Pick colors from any image — get HEX, RGB, and HSL values with a magnifier',
    longDescription: 'Click on any pixel in your image to instantly get its HEX, RGB, and HSL color values. Features a 3× magnifier lens for precise pixel selection, color history, and one-click copy. All processing happens in your browser — no uploads.',
    icon: 'image',
    path: '/tools/color-picker/',
    category: 'analyze',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'results'],
  },


  {
    id: 'svg-optimizer',
    name: 'SVG Optimizer',
    shortName: 'SVG Optimizer',
    description: 'Optimize and minify SVG files — remove metadata, comments, and redundant data to reduce file size',
    longDescription: 'Optimize SVG files using SVGO engine entirely in your browser. Remove metadata, comments, editor data, empty attributes, unused defs, and redundant code. Configure precision, collapse groups, merge paths, and minify styles. Side-by-side preview with file size comparison — all processing stays on your device.',
    icon: 'image',
    path: '/tools/svg-optimizer/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/svg+xml'],
    outputFormats: ['SVG'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },


  // ── Creator Safe Zone ─────────────────────────────────────────────
  ...Object.values(CREATOR_TOOL_CONFIGS),
];

/** Convenience lookups */
export function getTool(id: ToolId): ToolConfig | undefined {
  return tools.find((t) => t.id === id);
}

export function getAvailableTools(): ToolConfig[] {
  return tools.filter((t) => t.status === 'live');
}

export function getToolsByCategory(category: string): ToolConfig[] {
  return tools.filter((t) => t.category === category);
}

export function getToolsByStatus(status: string): ToolConfig[] {
  return tools.filter((t) => t.status === status);
}

export function getComingSoonTools(): ToolConfig[] {
  return tools.filter((t) => t.status === 'coming-soon' || t.status === 'beta');
}

export function getPlannedTools(): ToolConfig[] {
  return tools.filter((t) => t.status === 'planned');
}
