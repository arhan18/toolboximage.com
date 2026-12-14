# Task: Complete ground-up Sketchbook redesign of `src/components/base/Footer.astro`

Output file: `src/components/base/Footer.astro`

Build a clean, compact Sketchbook footer on `var(--paper-2)` (`border-top: 1px solid var(--line)`):
- Props: `interface Props { lang?: string; }`
- Container `max-width: 1120px; margin: 0 auto; padding: 48px 20px 32px;`.
- Top grid (`grid-template-columns: 1.4fr repeat(3, 1fr); gap: 32px;` collapsing to 1-col on `<= 768px`):
  - Brand column: `toolbox image` + `"Free browser-local image tools. Nothing leaves your device."`
  - **Tools**: `Compress` (`/compressor/`), `Convert` (`/tools/converter/`), `Resize` (`/tools/resizer/`), `Crop` (`/tools/cropper/`), `Remove Background` (`/tools/background-remover/`), `Image to PDF` (`/tools/image-to-pdf/`).
  - **Resources**: `All Tools` (`/image-tools/`), `Blog` (`/blog/`), `FAQ` (`/faq/`), `About` (`/about/`).
  - **Legal**: `Privacy Policy` (`/legal/privacy/`), `Terms` (`/legal/terms/`), `Contact` (`/contact/`).
- Bottom bar: `© {new Date().getFullYear()} ToolBox Image. All processing happens locally in your browser.`
