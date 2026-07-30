# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /es/tools/metadata/ has translated content
- Location: e2e/translations.spec.ts:169:5

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "http://localhost:4321/es/tools/metadata/", waiting until "load"

```

# Test source

```ts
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
  89  |   { url: '/es/tools/sharpen/', present: ['Fuerza'] },
  90  |   { url: '/fr/tools/sharpen/', present: ['Force'] },
  91  |   { url: '/de/tools/sharpen/', present: ['Stärke'] },
  92  |   { url: '/ja/tools/sharpen/', present: ['強さ'] },
  93  |   /* Flipper translations */
  94  |   { url: '/es/tools/flipper/', present: ['Voltear', 'Voltear Horizontal'] },
  95  |   { url: '/fr/tools/flipper/', present: ['Retourner', 'Retourner Horizontalement'] },
  96  |   { url: '/de/tools/flipper/', present: ['Spiegeln', 'Horizontal Spiegeln'] },
  97  |   { url: '/ja/tools/flipper/', present: ['反転', '水平反転'] },
  98  |   /* Color Correction translations */
  99  |   { url: '/es/tools/color-correction/', present: ['Brightness'] },
  100 |   { url: '/fr/tools/color-correction/', present: ['Brightness'] },
  101 |   { url: '/de/tools/color-correction/', present: ['Brightness'] },
  102 |   { url: '/ja/tools/color-correction/', present: ['Brightness'] },
  103 |   /* Blur Image translations */
  104 |   { url: '/tools/blur-image/', present: ['Blur Image'] },
  105 |   { url: '/es/tools/blur-image/', present: ['Desenfoque'] },
  106 |   { url: '/fr/tools/blur-image/', present: ['Flou'] },
  107 |   { url: '/de/tools/blur-image/', present: ['Unschärfe'] },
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
  130 |   /* Art Filter translations */
  131 |   { url: '/tools/art-filter/', present: ['Art Filter', 'Oil Painting', 'Pencil Sketch'] },
  132 |   { url: '/es/tools/art-filter/', present: ['Art Filter', 'Oil Painting', 'Pencil Sketch'] },
  133 |   { url: '/fr/tools/art-filter/', present: ['Art Filter', 'Oil Painting', 'Pencil Sketch'] },
  134 |   { url: '/de/tools/art-filter/', present: ['Art Filter', 'Oil Painting', 'Pencil Sketch'] },
  135 |   /* Text to Image translations */
  136 |   { url: '/tools/text-to-image/', present: ['Text to Image'] },
  137 |   { url: '/es/tools/text-to-image/', present: ['Texto a Imagen'] },
  138 |   { url: '/fr/tools/text-to-image/', present: ['Texte en Image'] },
  139 |   { url: '/de/tools/text-to-image/', present: ['Text zu Bild'] },
  140 |   /* Meme Generator translations */
  141 |   { url: '/es/tools/meme-generator/', present: ['Top Text', 'Bottom Text'] },
  142 |   { url: '/fr/tools/meme-generator/', present: ['Top Text', 'Bottom Text'] },
  143 |   { url: '/de/tools/meme-generator/', present: ['Top Text', 'Bottom Text'] },
  144 |   { url: '/ja/tools/meme-generator/', present: ['Top Text', 'Bottom Text'] },
  145 |   /* Aspect Ratio Calculator translations */
  146 |   { url: '/es/tools/aspect-ratio-calculator/', present: ['Dimensions', 'Ratio'] },
  147 |   { url: '/fr/tools/aspect-ratio-calculator/', present: ['Dimensions', 'Ratio'] },
  148 |   { url: '/de/tools/aspect-ratio-calculator/', present: ['Dimensions', 'Ratio'] },
  149 |   { url: '/ja/tools/aspect-ratio-calculator/', present: ['Dimensions', 'Ratio'] },
  150 |   /* Image to Base64 translations */
  151 |   { url: '/es/tools/image-to-base64/', present: ['Data URL', 'Original'] },
  152 |   { url: '/fr/tools/image-to-base64/', present: ['Data URL', 'Brut'] },
  153 |   { url: '/de/tools/image-to-base64/', present: ['Data-URI', 'Original'] },
  154 |   { url: '/ja/tools/image-to-base64/', present: ['Data URL', '元の画像'] },
  155 |   /* QR Code Generator translations */
  156 |   { url: '/es/tools/qr-code-generator/', present: ['Generar Código QR', 'Vista Previa'] },
  157 |   { url: '/fr/tools/qr-code-generator/', present: ['Générer le QR Code', 'Aperçu'] },
  158 |   { url: '/de/tools/qr-code-generator/', present: ['QR-Code generieren', 'Vorschau'] },
  159 |   { url: '/ja/tools/qr-code-generator/', present: ['QRコードを生成', 'プレビュー'] },
  160 |   /* Image Dimension Checker translations */
  161 |   { url: '/es/tools/image-dimension-checker/', present: ['Dimensiones', 'Relación de aspecto'] },
  162 |   { url: '/fr/tools/image-dimension-checker/', present: ['Dimensions', 'Rapport hauteur/largeur'] },
  163 |   { url: '/de/tools/image-dimension-checker/', present: ['Abmessungen', 'Seitenverhältnis'] },
  164 |   { url: '/ja/tools/image-dimension-checker/', present: ['寸法', 'アスペクト比'] },
  165 | ];
  166 | 
  167 | test.describe('Translations render correctly per language', () => {
  168 |   for (const { url, present } of LANG_CHECKS) {
  169 |     test(`${url} has translated content`, async ({ page }) => {
> 170 |       await page.goto(url, { waitUntil: 'load' });
      |                  ^ Error: page.goto: Target page, context or browser has been closed
  171 | 
  172 |       for (const text of present) {
  173 |         await expect(page.locator('body')).toContainText(text, { timeout: 10000 });
  174 |       }
  175 |     });
  176 |   }
  177 | });
  178 | 
  179 | test.describe('Blog post title translations', () => {
  180 |   const BLOG_CHECKS: { url: string; text: string }[] = [
  181 |     { url: '/es/blog/why-client-side/', text: 'Por qué creamos ToolBox Image' },
  182 |     { url: '/fr/blog/why-client-side/', text: 'Pourquoi nous avons conçu' },
  183 |     { url: '/de/blog/why-client-side/', text: 'Warum wir ToolBox Image' },
  184 |   ];
  185 | 
  186 |   for (const { url, text } of BLOG_CHECKS) {
  187 |     test(`${url} has translated title`, async ({ page }) => {
  188 |       await page.goto(url, { waitUntil: 'load' });
  189 |       await expect(page.locator('h1')).toContainText(text, { timeout: 10000 });
  190 |     });
  191 |   }
  192 | });
  193 | 
```