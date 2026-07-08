import { test, expect } from '@playwright/test';

const LANG_CHECKS: { url: string; present: string[] }[] = [
  { url: '/es/compressor/', present: ['Compresor', 'Suelta tus imágenes'] },
  { url: '/es/tools/converter/', present: ['Formato Destino', 'Descargar'] },
  { url: '/es/tools/resizer/', present: ['Ancho', 'Ajustar'] },
  { url: '/fr/tools/resizer/', present: ['Largeur', 'Préréglages'] },
  { url: '/de/tools/resizer/', present: ['Breite', 'Voreinstellungen'] },
  { url: '/fr/tools/converter/', present: ['Format de Sortie', 'Télécharger'] },
  { url: '/de/tools/converter/', present: ['Zielformat', 'Herunterladen'] },
  { url: '/fr/compressor/', present: ['Compresseur', 'Déposez vos images'] },
  { url: '/de/compressor/', present: ['Kompressor', 'Ziehen Sie Ihre Bilder'] },
  { url: '/ja/compressor/', present: ['圧縮ツール', '画像をドロップ'] },
  { url: '/hi/compressor/', present: ['कंप्रेसर', 'अपनी इमेज ड्रॉप'] },
  { url: '/es/image-tools/', present: ['Todas las Herramientas de Imagen'] },
  { url: '/es/faq/', present: ['Preguntas frecuentes'] },
  { url: '/es/about/', present: ['Acerca de'] },
  /* Rotator translations */
  { url: '/es/tools/rotator/', present: ['Girar', 'Ángulo Personalizado'] },
  { url: '/fr/tools/rotator/', present: ['Pivoter', 'Angle Personnalisé'] },
  { url: '/de/tools/rotator/', present: ['Drehen', 'Benutzerdefinierter Winkel'] },
  { url: '/it/tools/rotator/', present: ['Ruota', 'Angolo Personalizzato'] },
  { url: '/pt/tools/rotator/', present: ['Girar', 'Ângulo Personalizado'] },
  { url: '/ja/tools/rotator/', present: ['回転', 'カスタム角度'] },
  { url: '/hi/tools/rotator/', present: ['घुमाएं'] },
  { url: '/tr/tools/rotator/', present: ['Döndür', 'Özel Açı'] },
  /* Converter more languages */
  { url: '/it/tools/converter/', present: ['Formato Destinazione', 'Scarica'] },
  { url: '/pt/tools/converter/', present: ['Formato de Destino', 'Baixar'] },
  { url: '/ja/tools/converter/', present: ['変換先形式', 'ダウンロード'] },
  { url: '/hi/tools/converter/', present: ['लक्ष्य प्रारूप', 'डाउनलोड'] },
  /* Resizer more languages */
  { url: '/it/tools/resizer/', present: ['Larghezza', 'Scarica'] },
  { url: '/pt/tools/resizer/', present: ['Largura', 'Baixar'] },
  { url: '/fr/image-tools/', present: ['Tous les Outils d\'Image'] },
  { url: '/de/image-tools/', present: ['Alle Bildtools'] },
  /* Watermark translations (UI falls back to EN) */
  { url: '/es/tools/watermark/', present: ['Watermark Text', 'Apply Watermark'] },
  { url: '/fr/tools/watermark/', present: ['Watermark Text', 'Download'] },
  { url: '/de/tools/watermark/', present: ['Watermark Text', 'Apply Watermark'] },
  /* HEIC Converter translations */
  { url: '/es/tools/heic-converter/', present: ['Formato Destino', 'Descargar'] },
  { url: '/fr/tools/heic-converter/', present: ['Format de Sortie', 'Télécharger'] },
  { url: '/de/tools/heic-converter/', present: ['Zielformat', 'Herunterladen'] },
  { url: '/ja/tools/heic-converter/', present: ['変換先形式', 'ダウンロード'] },
  { url: '/hi/tools/heic-converter/', present: ['लक्ष्य प्रारूप', 'डाउनलोड करें'] },
  /* Signature Resizer translations */
  { url: '/es/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  { url: '/fr/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  { url: '/de/tools/signature/', present: ['Preset Sizes', 'Custom Dimensions'] },
  /* Image Redactor translations (UI mostly EN fallback) */
  { url: '/es/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  { url: '/fr/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  { url: '/de/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  { url: '/ja/tools/image-redactor/', present: ['Original', 'Blur', 'Pixelate', 'Blackout'] },
  /* Image to PDF translations */
  { url: '/es/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  { url: '/fr/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  { url: '/de/tools/image-to-pdf/', present: ['Page Size', 'Fit to Image'] },
  /* Color Picker translations */
  { url: '/es/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  { url: '/fr/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  { url: '/de/tools/color-picker/', present: ['Magnifier', 'Click anywhere'] },
  /* Dominant Color Extractor translations */
  { url: '/es/tools/dominant-color-extractor/', present: ['Number of Colors', 'Extract Palette'] },
  { url: '/fr/tools/dominant-color-extractor/', present: ['Number of Colors', 'Extract Palette'] },
  { url: '/de/tools/dominant-color-extractor/', present: ['Number of Colors', 'Extract Palette'] },
  /* SVG Optimizer translations */
  { url: '/es/tools/svg-optimizer/', present: ['Optimize', 'Download Optimized SVG'] },
  { url: '/fr/tools/svg-optimizer/', present: ['Optimize', 'Download Optimized SVG'] },
  { url: '/de/tools/svg-optimizer/', present: ['Optimize', 'Download Optimized SVG'] },
  { url: '/ja/tools/svg-optimizer/', present: ['Optimize', 'Download Optimized SVG'] },
  /* Denoiser translations */
  { url: '/es/tools/denoiser/', present: ['Median', 'Denoising Strength'] },
  { url: '/fr/tools/denoiser/', present: ['Median', 'Denoising Strength'] },
  { url: '/de/tools/denoiser/', present: ['Median', 'Denoising Strength'] },
  { url: '/ja/tools/denoiser/', present: ['Median', 'Denoising Strength'] },
  /* ICO Converter translations */
  { url: '/es/tools/ico-converter/', present: ['Seleccionar Tamaños de Icono', 'Descargar ICO'] },
  { url: '/fr/tools/ico-converter/', present: ['Sélectionner les Tailles', 'Télécharger ICO'] },
  { url: '/de/tools/ico-converter/', present: ['Icon-Größen wählen', 'ICO herunterladen'] },
  { url: '/ja/tools/ico-converter/', present: ['サイズを選択', 'ICOをDL'] },
  /* Batch Image Renamer translations */
  { url: '/es/tools/batch-renamer/', present: ['Patrón de Nombres', 'Prefijo + Número + Sufijo'] },
  { url: '/fr/tools/batch-renamer/', present: ['Modèle de Nom', 'Préfixe + Numéro + Suffixe'] },
  { url: '/de/tools/batch-renamer/', present: ['Namensmuster', 'Präfix + Nummer + Suffix'] },
  { url: '/ja/tools/batch-renamer/', present: ['命名パターン', '接頭辞 + 番号 + 接尾辞'] },
  /* Sharpen translations */
  { url: '/es/tools/sharpen/', present: ['Afinar', 'Fuerza'] },
  { url: '/fr/tools/sharpen/', present: ['Affiner', 'Force'] },
  { url: '/de/tools/sharpen/', present: ['Schärfen', 'Stärke'] },
  { url: '/ja/tools/sharpen/', present: ['シャープ', '強さ'] },
  /* Flipper translations */
  { url: '/es/tools/flipper/', present: ['Voltear', 'Voltear Horizontal'] },
  { url: '/fr/tools/flipper/', present: ['Retourner', 'Retourner Horizontalement'] },
  { url: '/de/tools/flipper/', present: ['Spiegeln', 'Horizontal Spiegeln'] },
  { url: '/ja/tools/flipper/', present: ['反転', '水平反転'] },
  /* Color Correction translations */
  { url: '/es/tools/color-correction/', present: ['Corrección de Color'] },
  { url: '/fr/tools/color-correction/', present: ['Correction des Couleurs'] },
  { url: '/de/tools/color-correction/', present: ['Farbkorrektur'] },
  { url: '/ja/tools/color-correction/', present: ['色補正'] },
  /* Blur Image translations */
  { url: '/en/tools/blur-image/', present: ['Blur Image'] },
  { url: '/es/tools/blur-image/', present: ['Desenfocar Imagen'] },
  { url: '/fr/tools/blur-image/', present: ['Flouter une Image'] },
  { url: '/de/tools/blur-image/', present: ['Bild Unschärfe'] },
  /* Passport Photo Maker translations */
  { url: '/es/tools/passport/', present: ['Photo Size', 'Background Color'] },
  { url: '/fr/tools/passport/', present: ['Photo Size', 'Background Color'] },
  { url: '/de/tools/passport/', present: ['Photo Size', 'Background Color'] },
  /* Circle Crop translations */
  { url: '/es/tools/circle-crop/', present: ['Circle Crop', 'Border'] },
  { url: '/fr/tools/circle-crop/', present: ['Circle Crop', 'Border'] },
  { url: '/de/tools/circle-crop/', present: ['Circle Crop', 'Border'] },
  /* Metadata translations */
  { url: '/es/tools/metadata/', present: ['Metadata Viewer', 'Camera Info'] },
  { url: '/fr/tools/metadata/', present: ['Metadata Viewer', 'Camera Info'] },
  { url: '/de/tools/metadata/', present: ['Metadata Viewer', 'Camera Info'] },
  /* AVIF to JPG translations */
  { url: '/tools/avif-to-jpg/', present: ['AVIF to JPG Converter'] },
  { url: '/es/tools/avif-to-jpg/', present: ['AVIF to JPG Converter'] },
  { url: '/fr/tools/avif-to-jpg/', present: ['AVIF to JPG Converter'] },

  /* Background Remover translations */
  { url: '/tools/background-remover/', present: ['Background Remover', 'Background Color', 'Transparent'] },
  { url: '/es/tools/background-remover/', present: ['Background Remover', 'Background Color', 'Transparent'] },
  { url: '/fr/tools/background-remover/', present: ['Background Remover', 'Background Color', 'Transparent'] },
  { url: '/de/tools/background-remover/', present: ['Background Remover', 'Background Color', 'Transparent'] },
];

test.describe('Translations render correctly per language', () => {
  for (const { url, present } of LANG_CHECKS) {
    test(`${url} has translated content`, async ({ page }) => {
      await page.goto(url, { waitUntil: 'load' });

      for (const text of present) {
        await expect(page.locator('body')).toContainText(text, { timeout: 10000 });
      }
    });
  }
});

test.describe('Blog post title translations', () => {
  const BLOG_CHECKS: { url: string; text: string }[] = [
    { url: '/es/blog/why-client-side/', text: 'Por qué creamos ToolBox Image' },
    { url: '/fr/blog/why-client-side/', text: 'Pourquoi nous avons conçu' },
    { url: '/de/blog/why-client-side/', text: 'Warum wir ToolBox Image' },
  ];

  for (const { url, text } of BLOG_CHECKS) {
    test(`${url} has translated title`, async ({ page }) => {
      await page.goto(url, { waitUntil: 'load' });
      await expect(page.locator('h1')).toContainText(text, { timeout: 10000 });
    });
  }
});
