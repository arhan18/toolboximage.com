import sharp from 'sharp';
import { readFileSync } from 'fs';

const BASE = 'public/og-image.png';
const OUT_DIR = 'public/';
const W = 1200;
const H = 630;

const tools = [
  { slug: 'og-rotator', name: 'Image Rotator' },
  { slug: 'og-converter', name: 'Format Converter' },
  { slug: 'og-resizer', name: 'Image Resizer' },
  { slug: 'og-cropper', name: 'Image Cropper' },
  { slug: 'og-image-to-pdf', name: 'Image to PDF' },
  { slug: 'og-image-sharpen', name: 'Image Sharpen' },
  { slug: 'og-circle-crop', name: 'Circle Crop' },
  { slug: 'og-image-redactor', name: 'Image Redactor' },
  { slug: 'og-color-picker', name: 'Color Picker' },
  { slug: 'og-dominant-color', name: 'Dominant Color' },
  { slug: 'og-svg-optimizer', name: 'SVG Optimizer' },
  { slug: 'og-denoiser', name: 'Image Denoiser' },
  { slug: 'og-ico-converter', name: 'ICO Converter' },
  { slug: 'og-batch-renamer', name: 'Batch Renamer' },
  { slug: 'og-color-correction', name: 'Color Correction' },
  { slug: 'og-blur-image', name: 'Blur Image' },
  { slug: 'og-background-remover', name: 'Bg Remover' },
  { slug: 'og-text-to-image', name: 'Text to Image' },
];

const baseBuffer = readFileSync(BASE);

for (const { slug, name } of tools) {
  const svg = `<svg width="${W}" height="${H}">
    <rect x="0" y="0" width="${W}" height="${H}" fill="rgba(0,0,0,0.45)" />
    <text x="60" y="${H / 2 + 16}" font-family="system-ui, sans-serif" font-size="52" font-weight="700" fill="#ffffff">${name}</text>
    <text x="60" y="${H / 2 + 70}" font-family="system-ui, sans-serif" font-size="22" fill="rgba(255,255,255,0.85)">toolboximage.com — privacy-first, browser-based</text>
  </svg>`;

  await sharp(baseBuffer)
    .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
    .png()
    .toFile(`${OUT_DIR}${slug}.png`);

  console.log(`Created ${slug}.png`);
}

console.log('Done.');
