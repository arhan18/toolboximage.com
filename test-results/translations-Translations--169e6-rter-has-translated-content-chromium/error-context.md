# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /es/tools/heic-converter/ has translated content
- Location: e2e/translations.spec.ts:68:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/es/tools/heic-converter/
Call log:
  - navigating to "http://localhost:4321/es/tools/heic-converter/", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const LANG_CHECKS: { url: string; present: string[] }[] = [
  4  |   { url: '/es/compressor/', present: ['Compresor', 'Suelta tus imágenes'] },
  5  |   { url: '/es/tools/converter/', present: ['Formato Destino', 'Descargar'] },
  6  |   { url: '/es/tools/resizer/', present: ['Ancho', 'Ajustar'] },
  7  |   { url: '/fr/tools/resizer/', present: ['Largeur', 'Préréglages'] },
  8  |   { url: '/de/tools/resizer/', present: ['Breite', 'Voreinstellungen'] },
  9  |   { url: '/fr/tools/converter/', present: ['Format de Sortie', 'Télécharger'] },
  10 |   { url: '/de/tools/converter/', present: ['Zielformat', 'Herunterladen'] },
  11 |   { url: '/fr/compressor/', present: ['Compresseur', 'Déposez vos images'] },
  12 |   { url: '/de/compressor/', present: ['Kompressor', 'Ziehen Sie Ihre Bilder'] },
  13 |   { url: '/ja/compressor/', present: ['圧縮ツール', '画像をドロップ'] },
  14 |   { url: '/hi/compressor/', present: ['कंप्रेसर', 'अपनी इमेज ड्रॉप'] },
  15 |   { url: '/es/image-tools/', present: ['Todas las Herramientas de Imagen'] },
  16 |   { url: '/es/faq/', present: ['Preguntas frecuentes'] },
  17 |   { url: '/es/about/', present: ['Acerca de'] },
  18 |   /* Rotator translations */
  19 |   { url: '/es/tools/rotator/', present: ['Girar', 'Ángulo Personalizado'] },
  20 |   { url: '/fr/tools/rotator/', present: ['Pivoter', 'Angle Personnalisé'] },
  21 |   { url: '/de/tools/rotator/', present: ['Drehen', 'Benutzerdefinierter Winkel'] },
  22 |   { url: '/it/tools/rotator/', present: ['Ruota', 'Angolo Personalizzato'] },
  23 |   { url: '/pt/tools/rotator/', present: ['Girar', 'Ângulo Personalizado'] },
  24 |   { url: '/ja/tools/rotator/', present: ['回転', 'カスタム角度'] },
  25 |   { url: '/hi/tools/rotator/', present: ['घुमाएं'] },
  26 |   { url: '/tr/tools/rotator/', present: ['Döndür', 'Özel Açı'] },
  27 |   /* Converter more languages */
  28 |   { url: '/it/tools/converter/', present: ['Formato Destinazione', 'Scarica'] },
  29 |   { url: '/pt/tools/converter/', present: ['Formato de Destino', 'Baixar'] },
  30 |   { url: '/ja/tools/converter/', present: ['変換先形式', 'ダウンロード'] },
  31 |   { url: '/hi/tools/converter/', present: ['लक्ष्य प्रारूप', 'डाउनलोड'] },
  32 |   /* Resizer more languages */
  33 |   { url: '/it/tools/resizer/', present: ['Larghezza', 'Scarica'] },
  34 |   { url: '/pt/tools/resizer/', present: ['Largura', 'Baixar'] },
  35 |   { url: '/fr/image-tools/', present: ['Tous les Outils d\'Image'] },
  36 |   { url: '/de/image-tools/', present: ['Alle Bildtools'] },
  37 |   /* Watermark translations (UI falls back to EN) */
  38 |   { url: '/es/tools/watermark/', present: ['Watermark Text', 'Apply Watermark'] },
  39 |   { url: '/fr/tools/watermark/', present: ['Watermark Text', 'Download'] },
  40 |   { url: '/de/tools/watermark/', present: ['Watermark Text', 'Apply Watermark'] },
  41 |   /* HEIC Converter translations */
  42 |   { url: '/es/tools/heic-converter/', present: ['Formato Destino', 'Descargar'] },
  43 |   { url: '/fr/tools/heic-converter/', present: ['Format de Sortie', 'Télécharger'] },
  44 |   { url: '/de/tools/heic-converter/', present: ['Zielformat', 'Herunterladen'] },
  45 |   { url: '/ja/tools/heic-converter/', present: ['変換先形式', 'ダウンロード'] },
  46 |   { url: '/hi/tools/heic-converter/', present: ['लक्ष्य प्रारूप', 'डाउनलोड करें'] },
  47 |   /* Signature Resizer translations */
  48 |   { url: '/es/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  49 |   { url: '/fr/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  50 |   { url: '/de/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  51 |   /* Image Redactor translations (UI mostly EN fallback) */
  52 |   { url: '/es/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  53 |   { url: '/fr/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  54 |   { url: '/de/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  55 |   { url: '/ja/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  56 |   /* Image to PDF translations */
  57 |   { url: '/es/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  58 |   { url: '/fr/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  59 |   { url: '/de/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  60 |   /* Color Picker translations */
  61 |   { url: '/es/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  62 |   { url: '/fr/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  63 |   { url: '/de/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  64 | ];
  65 | 
  66 | test.describe('Translations render correctly per language', () => {
  67 |   for (const { url, present } of LANG_CHECKS) {
  68 |     test(`${url} has translated content`, async ({ page }) => {
> 69 |       await page.goto(url, { waitUntil: 'load' });
     |                  ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/es/tools/heic-converter/
  70 | 
  71 |       for (const text of present) {
  72 |         await expect(page.locator('body')).toContainText(text, { timeout: 10000 });
  73 |       }
  74 |     });
  75 |   }
  76 | });
  77 | 
  78 | test.describe('Blog post title translations', () => {
  79 |   const BLOG_CHECKS: { url: string; text: string }[] = [
  80 |     { url: '/es/blog/why-client-side/', text: 'Por qué creamos ToolBox Image' },
  81 |     { url: '/fr/blog/why-client-side/', text: 'Pourquoi nous avons conçu' },
  82 |     { url: '/de/blog/why-client-side/', text: 'Warum wir ToolBox Image' },
  83 |   ];
  84 | 
  85 |   for (const { url, text } of BLOG_CHECKS) {
  86 |     test(`${url} has translated title`, async ({ page }) => {
  87 |       await page.goto(url, { waitUntil: 'load' });
  88 |       await expect(page.locator('h1')).toContainText(text, { timeout: 10000 });
  89 |     });
  90 |   }
  91 | });
  92 | 
```