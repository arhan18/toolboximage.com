# ToolBox Image

**22 free, privacy-first image tools that run entirely in your browser. Nothing leaves your device.**

[![Deployed on Cloudflare](https://img.shields.io/badge/Cloudflare_Pages-F38020?logo=cloudflare&logoColor=fff)](https://toolboximage.com)
[![Astro](https://img.shields.io/badge/Astro-7.0-BC52EE?logo=astro)](https://astro.build)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)
[![Made in India](https://img.shields.io/badge/Made%20in-India-FF6600.svg)](https://toolboximage.com)

![ToolBox Image — Screenshot of the compressor tool](public/og-image.png)

**→ [Use the Compressor](https://toolboximage.com/compressor/)** • **[View All Tools](https://toolboximage.com/image-tools/)** • **[Read the Blog](https://toolboximage.com/blog/)** • **[Report a Bug](https://github.com/arhan18/toolboximage.com/issues)**

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **100% client-side** | Canvas API + WebAssembly — files never leave your device |
| **22 tools** | Compress, resize, convert, crop, rotate, sharpen, denoise, and more |
| **Batch processing** | Compress up to 200 images at once with parallel Web Workers |
| **6 formats** | JPG, PNG, WebP, AVIF, GIF, SVG — convert between any of them |
| **Target-size mode** | Set an exact KB limit; the compressor hits it automatically |
| **Metadata stripping** | Remove EXIF, XMP, and IPTC data for privacy |
| **Clipboard paste** | Screenshot → ⌘V → processed — no files needed |
| **Zero tracking** | Cookieless analytics — no data collected about your images |
| **13 languages** | Fully translated into ES, FR, DE, IT, PT, RU, ZH, JA, KO, AR, HI, TR |
| **No sign-up** | No accounts, no limits, free for personal and commercial use |

## 🛠 All 22 Tools

### Compress
| Tool | Purpose |
|------|---------|
| [Image Compressor](https://toolboximage.com/compressor/) | All formats, batch, target-size |
| [Bulk Compressor](https://toolboximage.com/bulk-image-compressor/) | Batch 200 images at once |
| [Compress JPEG](https://toolboximage.com/compress-jpeg/) | JPEG with mozJPEG encoder |
| [Compress PNG](https://toolboximage.com/compress-png/) | PNG lossless/lossy |
| [Compress WebP](https://toolboximage.com/compress-webp/) | WebP for modern browsers |
| [Compress AVIF](https://toolboximage.com/compress-avif/) | 30-50% smaller than WebP |
| [Compress GIF](https://toolboximage.com/compress-gif/) | GIF optimization |
| [Compress for Discord](https://toolboximage.com/compress-for-discord/) | 8 MB limit |
| [Compress for Email](https://toolboximage.com/compress-for-email/) | 25 MB Gmail/Outlook |
| [Compress for WhatsApp](https://toolboximage.com/compress-for-whatsapp/) | Pre-compress |
| [Compress for Instagram](https://toolboximage.com/compress-for-instagram/) | 1080px resize + compress |
| [Compress to 100 KB](https://toolboximage.com/image-compressor-100kb/) | Exact target size |
| [Compress for Web](https://toolboximage.com/compress-for-web/) | Web-optimized output |
| [Compress for Ecommerce](https://toolboximage.com/compress-for-ecommerce/) | Product image optimization |

### Transform
| Tool | Purpose |
|------|---------|
| [Image Resizer](https://toolboximage.com/resizer/) | Resize with aspect ratio lock |
| [Image Cropper](https://toolboximage.com/cropper/) | Freeform + preset aspect ratios |
| [Image Rotator](https://toolboximage.com/rotator/) | Rotate + flip horizontal/vertical |
| [Circle Crop](https://toolboximage.com/circle-crop/) | Circular profile pictures |
| [Image Sharpen](https://toolboximage.com/sharpen/) | Canvas convolution sharpen |
| [Image Denoiser](https://toolboximage.com/denoiser/) | Median filter noise reduction |
| [Image Blur](https://toolboximage.com/blur/) | Gaussian blur |

### Convert
| Tool | Purpose |
|------|---------|
| [Format Converter](https://toolboximage.com/converter/) | JPEG ↔ PNG ↔ WebP ↔ AVIF ↔ GIF |
| [HEIC Converter](https://toolboximage.com/heic-converter/) | Apple HEIC to JPG/PNG |
| [Image to PDF](https://toolboximage.com/image-to-pdf/) | Images to PDF document |

### Edit
| Tool | Purpose |
|------|---------|
| [Image Redactor](https://toolboximage.com/image-redactor/) | Pixelate/blur sensitive areas |
| [Background Remover](https://toolboximage.com/background-remover/) | Remove image backgrounds |
| [Watermark Remover](https://toolboximage.com/watermark-remover/) | Remove watermarks |
| [Watermark](https://toolboximage.com/watermark/) | Add text/image watermark |

### Create
| Tool | Purpose |
|------|---------|
| [Passport Photo Maker](https://toolboximage.com/passport/) | ID photos with sizing |
| [Signature Resizer](https://toolboximage.com/signature/) | Signature size adjustment |

### Analyze
| Tool | Purpose |
|------|---------|
| [EXIF Viewer](https://toolboximage.com/metadata/) | Read photo metadata |
| [Color Picker](https://toolboximage.com/color-picker/) | Pick colors from images |
| [Dominant Color Extractor](https://toolboximage.com/dominant-color-extractor/) | Extract color palette |
| [SVG Optimizer](https://toolboximage.com/svg-optimizer/) | Clean and minify SVGs |
| [Format Viewer](https://toolboximage.com/format-viewer/) | View image format details |

## 🚀 Quick Start

```bash
git clone https://github.com/arhan18/toolboximage.com.git
cd toolboximage.com
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## 🏗 Architecture

```
User's Browser
│
├─ File API / Clipboard API  ← reads images (never leaves device)
├─ Canvas API                ← decode, resize, preview, filter
├─ Web Workers (× CPU cores) ← parallel processing
├─ WebAssembly               ← codec implementations
└─ download as Blob          ← ZIP or individual files
```

**Zero backend.** The only server requests are static assets (HTML, CSS, JS, fonts) from Cloudflare's CDN.

## 📋 Commands

| Command | Action |
|---------|--------|
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Preview production build |
| `npm run deploy` | Build + deploy to Cloudflare Pages |
| `npm run test` | Run Playwright E2E tests |

## 🌐 i18n

13 languages: EN, ES, FR, DE, IT, PT, RU, ZH, JA, KO, AR, HI, TR. Translations are persisted across language switches via IndexedDB.

## 🧰 Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | [Astro 7](https://astro.build) — static-first with island architecture |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) via Vite plugin |
| CSS | Lightning CSS for minification |
| Icons | Inline SVG — zero extra requests |
| Hosting | [Cloudflare Pages](https://pages.cloudflare.com/) — global edge CDN |
| Analytics | [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) — cookieless |
| Testing | [Playwright](https://playwright.dev/) — 4200+ E2E tests, 6 browser profiles |

## 📂 Project Structure

```
src/
├── components/   # Shared UI components (upload, tool panels, SEO)
├── layouts/      # Layouts (Layout, ToolLayout, CompressorPageLayout)
├── lib/          # Processing logic, SEO helpers, blog, translations
├── pages/        # Routes — 1100+ pages across 13 languages
├── styles/       # Global CSS, fonts
└── types/        # TypeScript definitions
```

## 🤝 Contributing

PRs welcome! If you find a bug or have an idea:

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/amazing`)
3. Commit your changes
4. Open a PR

Found a security issue? Email `toolboximageofficial@gmail.com` instead.

## 📄 License

MIT — free for personal and commercial use.

---

**[toolboximage.com](https://toolboximage.com)** • [All Tools](https://toolboximage.com/image-tools/) • [Blog](https://toolboximage.com/blog/) • [FAQ](https://toolboximage.com/faq/) • [Privacy](https://toolboximage.com/legal/privacy/) • [Support](https://toolboximage.com/support/)
