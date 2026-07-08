# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /en/tools/blur-image/ has translated content
- Location: e2e/translations.spec.ts:134:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  - 1
+ Received string     + 4

- Blur Image
+   Skip to content          ToolBox Image     Tools              All Image Tools   Compressor   Compressor   Compress JPEG   Compress PNG   Compress WebP   Compress AVIF   Bulk Compressor   Compress to 100KB   Discord Compressor   Email Compressor   WhatsApp Compressor   Instagram Compressor     More Tools   Converter  AVIF to JPG  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color     Coming Soon   Format Info     Planned   Watermark        Blog   FAQ   About           EN        EN English ✓  ES Español   FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Contact                     Light Dark                 404 Page not found 
+ The page you are looking for does not exist or has been moved.
+    Go home    Open Compressor                ToolBox Image   Fast image tools that run entirely in your browser. No uploads. No compromises.     Tools  CompressorRotate ImageFormat ConverterImage ResizerImage CropperAll Image Tools   Resources  BlogFAQ   Company  AboutSupportContactPrivacyTerms      
+ © 2026 ToolBox Image. All rights reserved.          EN        EN English ✓  ES Español   FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         All systems operational           

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    22 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
       - unexpected value "  Skip to content          ToolBox Image     Tools              All Image Tools   Compressor   Compressor   Compress JPEG   Compress PNG   Compress WebP   Compress AVIF   Bulk Compressor   Compress to 100KB   Discord Compressor   Email Compressor   WhatsApp Compressor   Instagram Compressor     More Tools   Converter  AVIF to JPG  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color     Coming Soon   Format Info     Planned   Watermark        Blog   FAQ   About           EN        EN English ✓  ES Español   FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Contact                     Light Dark                 404 Page not found 
The page you are looking for does not exist or has been moved.
   Go home    Open Compressor                ToolBox Image   Fast image tools that run entirely in your browser. No uploads. No compromises.     Tools  CompressorRotate ImageFormat ConverterImage ResizerImage CropperAll Image Tools   Resources  BlogFAQ   Company  AboutSupportContactPrivacyTerms      
© 2026 ToolBox Image. All rights reserved.          EN        EN English ✓  ES Español   FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         All systems operational           "

```

```yaml
- link "Skip to content":
  - /url: "#main"
- banner:
  - navigation "Main navigation":
    - link "ToolBox Image — Home":
      - /url: /
      - text: ToolBox Image
    - button "Tools"
    - link "Blog":
      - /url: /blog/
    - link "FAQ":
      - /url: /faq/
    - link "About":
      - /url: /about/
    - button "Select language": EN
    - link "Contact":
      - /url: /contact/
    - button "Switch to light mode": Light Dark
- main:
  - paragraph: "404"
  - heading "Page not found" [level=1]
  - paragraph: The page you are looking for does not exist or has been moved.
  - link "Go home":
    - /url: /
  - link "Open Compressor":
    - /url: /compressor/
- contentinfo:
  - link "ToolBox Image — Home":
    - /url: /
    - text: ToolBox Image
  - paragraph: Fast image tools that run entirely in your browser. No uploads. No compromises.
  - heading "Tools" [level=4]
  - list:
    - listitem:
      - link "Compressor":
        - /url: /compressor/
    - listitem:
      - link "Rotate Image":
        - /url: /rotator/
    - listitem:
      - link "Format Converter":
        - /url: /converter/
    - listitem:
      - link "Image Resizer":
        - /url: /resizer/
    - listitem:
      - link "Image Cropper":
        - /url: /cropper/
    - listitem:
      - link "All Image Tools":
        - /url: /image-tools/
  - heading "Resources" [level=4]
  - list:
    - listitem:
      - link "Blog":
        - /url: /blog/
    - listitem:
      - link "FAQ":
        - /url: /faq/
  - heading "Company" [level=4]
  - list:
    - listitem:
      - link "About":
        - /url: /about/
    - listitem:
      - link "Support":
        - /url: /support/
    - listitem:
      - link "Contact":
        - /url: /contact/
    - listitem:
      - link "Privacy":
        - /url: /legal/privacy/
    - listitem:
      - link "Terms":
        - /url: /legal/terms/
  - paragraph: © 2026 ToolBox Image. All rights reserved.
  - button "Select language": EN
  - paragraph: All systems operational
- region "Notifications"
```

# Test source

```ts
  38  |   { url: '/es/tools/watermark/', present: ['Watermark Text', 'Apply Watermark'] },
  39  |   { url: '/fr/tools/watermark/', present: ['Watermark Text', 'Download'] },
  40  |   { url: '/de/tools/watermark/', present: ['Watermark Text', 'Apply Watermark'] },
  41  |   /* HEIC Converter translations */
  42  |   { url: '/es/tools/heic-converter/', present: ['Formato Destino', 'Descargar'] },
  43  |   { url: '/fr/tools/heic-converter/', present: ['Format de Sortie', 'Télécharger'] },
  44  |   { url: '/de/tools/heic-converter/', present: ['Zielformat', 'Herunterladen'] },
  45  |   { url: '/ja/tools/heic-converter/', present: ['変換先形式', 'ダウンロード'] },
  46  |   { url: '/hi/tools/heic-converter/', present: ['लक्ष्य प्रारूप', 'डाउनलोड करें'] },
  47  |   /* Signature Resizer translations */
  48  |   { url: '/es/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  49  |   { url: '/fr/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  50  |   { url: '/de/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  51  |   /* Image Redactor translations (UI mostly EN fallback) */
  52  |   { url: '/es/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  53  |   { url: '/fr/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  54  |   { url: '/de/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  55  |   { url: '/ja/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  56  |   /* Image to PDF translations */
  57  |   { url: '/es/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  58  |   { url: '/fr/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  59  |   { url: '/de/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  60  |   /* Color Picker translations */
  61  |   { url: '/es/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  62  |   { url: '/fr/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  63  |   { url: '/de/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  64  |   /* Dominant Color Extractor translations */
  65  |   { url: '/es/tools/dominant-color-extractor/', present: ['Number of Colors', 'Extract Palette'] },
  66  |   { url: '/fr/tools/dominant-color-extractor/', present: ['Number of Colors', 'Extract Palette'] },
  67  |   { url: '/de/tools/dominant-color-extractor/', present: ['Number of Colors', 'Extract Palette'] },
  68  |   /* SVG Optimizer translations */
  69  |   { url: '/es/tools/svg-optimizer/', present: ['Optimize', 'Download Optimized SVG'] },
  70  |   { url: '/fr/tools/svg-optimizer/', present: ['Optimize', 'Download Optimized SVG'] },
  71  |   { url: '/de/tools/svg-optimizer/', present: ['Optimize', 'Download Optimized SVG'] },
  72  |   { url: '/ja/tools/svg-optimizer/', present: ['Optimize', 'Download Optimized SVG'] },
  73  |   /* Denoiser translations */
  74  |   { url: '/es/tools/denoiser/', present: ['Median', 'Denoising Strength'] },
  75  |   { url: '/fr/tools/denoiser/', present: ['Median', 'Denoising Strength'] },
  76  |   { url: '/de/tools/denoiser/', present: ['Median', 'Denoising Strength'] },
  77  |   { url: '/ja/tools/denoiser/', present: ['Median', 'Denoising Strength'] },
  78  |   /* ICO Converter translations */
  79  |   { url: '/es/tools/ico-converter/', present: ['Seleccionar Tamaños de Icono', 'Descargar ICO'] },
  80  |   { url: '/fr/tools/ico-converter/', present: ['Sélectionner les Tailles', 'Télécharger ICO'] },
  81  |   { url: '/de/tools/ico-converter/', present: ['Icon-Größen wählen', 'ICO herunterladen'] },
  82  |   { url: '/ja/tools/ico-converter/', present: ['サイズを選択', 'ICOをDL'] },
  83  |   /* Batch Image Renamer translations */
  84  |   { url: '/es/tools/batch-renamer/', present: ['Patrón de Nombres', 'Prefijo + Número + Sufijo'] },
  85  |   { url: '/fr/tools/batch-renamer/', present: ['Modèle de Nom', 'Préfixe + Numéro + Suffixe'] },
  86  |   { url: '/de/tools/batch-renamer/', present: ['Namensmuster', 'Präfix + Nummer + Suffix'] },
  87  |   { url: '/ja/tools/batch-renamer/', present: ['命名パターン', '接頭辞 + 番号 + 接尾辞'] },
  88  |   /* Sharpen translations */
  89  |   { url: '/es/tools/sharpen/', present: ['Afinar', 'Fuerza'] },
  90  |   { url: '/fr/tools/sharpen/', present: ['Affiner', 'Force'] },
  91  |   { url: '/de/tools/sharpen/', present: ['Schärfen', 'Stärke'] },
  92  |   { url: '/ja/tools/sharpen/', present: ['シャープ', '強さ'] },
  93  |   /* Flipper translations */
  94  |   { url: '/es/tools/flipper/', present: ['Voltear', 'Voltear Horizontal'] },
  95  |   { url: '/fr/tools/flipper/', present: ['Retourner', 'Retourner Horizontalement'] },
  96  |   { url: '/de/tools/flipper/', present: ['Spiegeln', 'Horizontal Spiegeln'] },
  97  |   { url: '/ja/tools/flipper/', present: ['反転', '水平反転'] },
  98  |   /* Color Correction translations */
  99  |   { url: '/es/tools/color-correction/', present: ['Corrección de Color'] },
  100 |   { url: '/fr/tools/color-correction/', present: ['Correction des Couleurs'] },
  101 |   { url: '/de/tools/color-correction/', present: ['Farbkorrektur'] },
  102 |   { url: '/ja/tools/color-correction/', present: ['色補正'] },
  103 |   /* Blur Image translations */
  104 |   { url: '/en/tools/blur-image/', present: ['Blur Image'] },
  105 |   { url: '/es/tools/blur-image/', present: ['Desenfocar Imagen'] },
  106 |   { url: '/fr/tools/blur-image/', present: ['Flouter une Image'] },
  107 |   { url: '/de/tools/blur-image/', present: ['Bild Unschärfe'] },
  108 |   /* Passport Photo Maker translations */
  109 |   { url: '/es/tools/passport/', present: ['Photo Size', 'Background Color'] },
  110 |   { url: '/fr/tools/passport/', present: ['Photo Size', 'Background Color'] },
  111 |   { url: '/de/tools/passport/', present: ['Photo Size', 'Background Color'] },
  112 |   /* Circle Crop translations */
  113 |   { url: '/es/tools/circle-crop/', present: ['Circle Crop', 'Border'] },
  114 |   { url: '/fr/tools/circle-crop/', present: ['Circle Crop', 'Border'] },
  115 |   { url: '/de/tools/circle-crop/', present: ['Circle Crop', 'Border'] },
  116 |   /* Metadata translations */
  117 |   { url: '/es/tools/metadata/', present: ['Metadata Viewer', 'Camera Info'] },
  118 |   { url: '/fr/tools/metadata/', present: ['Metadata Viewer', 'Camera Info'] },
  119 |   { url: '/de/tools/metadata/', present: ['Metadata Viewer', 'Camera Info'] },
  120 |   /* AVIF to JPG translations */
  121 |   { url: '/tools/avif-to-jpg/', present: ['AVIF to JPG Converter'] },
  122 |   { url: '/es/tools/avif-to-jpg/', present: ['AVIF to JPG Converter'] },
  123 |   { url: '/fr/tools/avif-to-jpg/', present: ['AVIF to JPG Converter'] },
  124 | 
  125 |   /* Background Remover translations */
  126 |   { url: '/tools/background-remover/', present: ['Background Remover', 'Background Color', 'Transparent'] },
  127 |   { url: '/es/tools/background-remover/', present: ['Background Remover', 'Background Color', 'Transparent'] },
  128 |   { url: '/fr/tools/background-remover/', present: ['Background Remover', 'Background Color', 'Transparent'] },
  129 |   { url: '/de/tools/background-remover/', present: ['Background Remover', 'Background Color', 'Transparent'] },
  130 | ];
  131 | 
  132 | test.describe('Translations render correctly per language', () => {
  133 |   for (const { url, present } of LANG_CHECKS) {
  134 |     test(`${url} has translated content`, async ({ page }) => {
  135 |       await page.goto(url, { waitUntil: 'load' });
  136 | 
  137 |       for (const text of present) {
> 138 |         await expect(page.locator('body')).toContainText(text, { timeout: 10000 });
      |                                            ^ Error: expect(locator).toContainText(expected) failed
  139 |       }
  140 |     });
  141 |   }
  142 | });
  143 | 
  144 | test.describe('Blog post title translations', () => {
  145 |   const BLOG_CHECKS: { url: string; text: string }[] = [
  146 |     { url: '/es/blog/why-client-side/', text: 'Por qué creamos ToolBox Image' },
  147 |     { url: '/fr/blog/why-client-side/', text: 'Pourquoi nous avons conçu' },
  148 |     { url: '/de/blog/why-client-side/', text: 'Warum wir ToolBox Image' },
  149 |   ];
  150 | 
  151 |   for (const { url, text } of BLOG_CHECKS) {
  152 |     test(`${url} has translated title`, async ({ page }) => {
  153 |       await page.goto(url, { waitUntil: 'load' });
  154 |       await expect(page.locator('h1')).toContainText(text, { timeout: 10000 });
  155 |     });
  156 |   }
  157 | });
  158 | 
```