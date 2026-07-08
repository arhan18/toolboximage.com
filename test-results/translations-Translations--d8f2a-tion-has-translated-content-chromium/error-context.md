# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /de/tools/color-correction/ has translated content
- Location: e2e/translations.spec.ts:134:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  -  1
+ Received string     + 14

- Farbkorrektur
+   Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                        Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF, GIF    Übersprungen        Original          Result         Einstellungen        Brightness   0    Contrast   0    Saturation   0    Exposure   0         Result     Download           Home  Image Tools  Color Correction       Color Correction — Adjust Brightness, Contrast & Saturation of Photos Online Free 
+ ToolBox Image Color Correction is a free online tool to adjust brightness, contrast, saturation, and exposure
+ of your photos directly in your browser. Fix underexposed shots, boost faded colors, correct flat contrast, or create a specific
+           look — all with real-time before/after preview, no uploads, no sign-up.
+  
+ Unlike desktop editors like Photoshop or Lightroom that require installation, ToolBox Image Color Correction provides four
+           powerful sliders — brightness, contrast, saturation, and exposure — with instant Canvas-based preview. Every adjustment updates
+           in real time so you see exactly how the final result will look before you download. All processing runs locally on your device
+           using the Canvas API — your photos never leave your computer.
+  Why Use This Free Online Color Correction Tool?  Four essential controls: Brightness, contrast, saturation, and exposure sliders give you complete control over your image's look. Adjust one or combine all four for precise results. Real-time preview: See every adjustment update instantly as you move the sliders. Compare original vs corrected side by side. 100% local: All processing happens in your browser using the Canvas API. Your photos never leave your device. Free forever: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited color correction. Export as PNG: Download your corrected image as high-quality PNG with full color fidelity.  How to Adjust Brightness, Contrast, and Saturation Online  Upload — Click the upload area or drag and drop your image. Supports JPG, PNG, WebP, AVIF, and GIF. Adjust Brightness — Move the brightness slider to lighten dark photos or darken overexposed ones. Range: -100 to +100. Adjust Contrast — Increase contrast to make images pop and define edges, or decrease for a softer, muted look. Adjust Saturation — Boost saturation for vibrant, eye-catching colors or reduce it toward zero for a desaturated or black-and-white effect. Adjust Exposure — Fine-tune overall image brightness using an exposure compensation slider, similar to the EV adjustment on a camera. Download — Preview the corrected image and download as PNG with full quality preservation.  Common Use Cases for Color Correction  Fix underexposed photos: Increase brightness (+20 to +40) and contrast (+15 to +30) to recover detail from dark, shadow-heavy images taken in low light. Correct overexposed shots: Reduce brightness (-15 to -30) and increase contrast (+20 to +35) to restore depth to washed-out highlights. Boost faded colors: Increase saturation (+15 to +40) to bring dull, flat colors back to life. Great for landscape photos and product images. Create black and white effects: Reduce saturation to -100 for a classic black-and-white look. Increase contrast (+20 to +40) for dramatic monochrome results. E-commerce product photos: Consistent brightness and contrast across your product catalog signals professionalism. Apply small brightness (+5 to +15) and contrast (+10 to +20) boosts for polished listings. Social media optimization: Brighten and saturate photos before uploading to Instagram, Facebook, or Pinterest to counter platform compression that dulls colors.  Related Tools  Image Sharpen Image Denoiser Image Converter Image Resizer How to Adjust Image Brightness & Contrast Online — Full Guide       Color Correction   Frequently Asked Questions        01 How do I adjust brightness, contrast, and saturation of a photo online?          Upload your image to ToolBox Image Color Correction, then use the four sliders: Brightness (-100 to +100) to lighten or darken, Contrast (-100 to +100) to adjust the difference between light and dark areas, Saturation (-100 to +100) to boost or reduce color intensity, and Exposure (-100 to +100) for EV-style brightness compensation. See every change update instantly in the preview and download as PNG. No sign-up, no uploads — all processing runs in your browser.       02 What is the difference between brightness and exposure adjustment?          Brightness is a linear additive adjustment — it adds or subtracts the same value from every pixel, which can make shadow areas "lift" unnaturally. Exposure uses a power-curve adjustment similar to a camera's EV compensation — it applies a gamma-like curve that preserves the relative tonal relationship better, darkening or lightening with more natural contrast preservation. For most photos, use exposure for overall tonal correction and brightness for fine-tuning after contrast and exposure are set.       03 How does contrast adjustment work?          Contrast adjustment uses luminance-weighted pixel processing. For each pixel, the tool converts the RGB values to HSL, applies a luminance-weighted contrast curve (stretching or compressing the tonal range around the midpoint), and converts back to RGB. Positive contrast increases the difference between light and dark pixels, making images pop. Negative contrast compresses toward gray, creating a softer look.       04 Can I make a photo black and white with this tool?          Yes. Drag the Saturation slider to -100 to fully desaturate the image, creating a black-and-white effect. For the best monochrome results, also increase Contrast by +20 to +40 to restore depth that is lost when color information is removed. The Exposure slider can further fine-tune the tonal range of your black-and-white conversion.       05 What image formats are supported for color correction?          You can upload JPEG, PNG, WebP, AVIF, and GIF images. The corrected result is downloadable as PNG to preserve full quality with lossless encoding. All processing happens locally in your browser using the Canvas 2D API.       06 Does color correction reduce image quality?          Extreme adjustments (near +100 or -100) can cause banding in gradient areas because the adjustments remap pixel values, reducing the available tonal range. For moderate adjustments (±30 range), the quality impact is negligible. For best results, avoid pushing sliders to extremes on images with visible gradients like skies. ToolBox Image Color Correction uses full Canvas pixel array manipulation so no JPEG re-compression artifacts are introduced during processing.       07 Is my image uploaded to a server during color correction?          No. All color correction happens entirely in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       08 Can I use this tool to fix underexposed photos from my iPhone or Android?          Yes. Underexposed phone photos benefit most from the Exposure slider (+15 to +40) to restore overall brightness, combined with Contrast (+10 to +25) to recover definition lost in shadows. Brightness can be used after exposure for finer adjustments. Unlike some mobile editors that apply global filters, this tool gives you individual control over each correction parameter.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Image Cropper Crop images with preset ratios         
+
+
+           ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
+ © 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit            

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    22 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
       - unexpected value "  Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                        Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF, GIF    Übersprungen        Original          Result         Einstellungen        Brightness   0    Contrast   0    Saturation   0    Exposure   0         Result     Download           Home  Image Tools  Color Correction       Color Correction — Adjust Brightness, Contrast & Saturation of Photos Online Free 
ToolBox Image Color Correction is a free online tool to adjust brightness, contrast, saturation, and exposure
of your photos directly in your browser. Fix underexposed shots, boost faded colors, correct flat contrast, or create a specific
          look — all with real-time before/after preview, no uploads, no sign-up.
 
Unlike desktop editors like Photoshop or Lightroom that require installation, ToolBox Image Color Correction provides four
          powerful sliders — brightness, contrast, saturation, and exposure — with instant Canvas-based preview. Every adjustment updates
          in real time so you see exactly how the final result will look before you download. All processing runs locally on your device
          using the Canvas API — your photos never leave your computer.
 Why Use This Free Online Color Correction Tool?  Four essential controls: Brightness, contrast, saturation, and exposure sliders give you complete control over your image's look. Adjust one or combine all four for precise results. Real-time preview: See every adjustment update instantly as you move the sliders. Compare original vs corrected side by side. 100% local: All processing happens in your browser using the Canvas API. Your photos never leave your device. Free forever: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited color correction. Export as PNG: Download your corrected image as high-quality PNG with full color fidelity.  How to Adjust Brightness, Contrast, and Saturation Online  Upload — Click the upload area or drag and drop your image. Supports JPG, PNG, WebP, AVIF, and GIF. Adjust Brightness — Move the brightness slider to lighten dark photos or darken overexposed ones. Range: -100 to +100. Adjust Contrast — Increase contrast to make images pop and define edges, or decrease for a softer, muted look. Adjust Saturation — Boost saturation for vibrant, eye-catching colors or reduce it toward zero for a desaturated or black-and-white effect. Adjust Exposure — Fine-tune overall image brightness using an exposure compensation slider, similar to the EV adjustment on a camera. Download — Preview the corrected image and download as PNG with full quality preservation.  Common Use Cases for Color Correction  Fix underexposed photos: Increase brightness (+20 to +40) and contrast (+15 to +30) to recover detail from dark, shadow-heavy images taken in low light. Correct overexposed shots: Reduce brightness (-15 to -30) and increase contrast (+20 to +35) to restore depth to washed-out highlights. Boost faded colors: Increase saturation (+15 to +40) to bring dull, flat colors back to life. Great for landscape photos and product images. Create black and white effects: Reduce saturation to -100 for a classic black-and-white look. Increase contrast (+20 to +40) for dramatic monochrome results. E-commerce product photos: Consistent brightness and contrast across your product catalog signals professionalism. Apply small brightness (+5 to +15) and contrast (+10 to +20) boosts for polished listings. Social media optimization: Brighten and saturate photos before uploading to Instagram, Facebook, or Pinterest to counter platform compression that dulls colors.  Related Tools  Image Sharpen Image Denoiser Image Converter Image Resizer How to Adjust Image Brightness & Contrast Online — Full Guide       Color Correction   Frequently Asked Questions        01 How do I adjust brightness, contrast, and saturation of a photo online?          Upload your image to ToolBox Image Color Correction, then use the four sliders: Brightness (-100 to +100) to lighten or darken, Contrast (-100 to +100) to adjust the difference between light and dark areas, Saturation (-100 to +100) to boost or reduce color intensity, and Exposure (-100 to +100) for EV-style brightness compensation. See every change update instantly in the preview and download as PNG. No sign-up, no uploads — all processing runs in your browser.       02 What is the difference between brightness and exposure adjustment?          Brightness is a linear additive adjustment — it adds or subtracts the same value from every pixel, which can make shadow areas "lift" unnaturally. Exposure uses a power-curve adjustment similar to a camera's EV compensation — it applies a gamma-like curve that preserves the relative tonal relationship better, darkening or lightening with more natural contrast preservation. For most photos, use exposure for overall tonal correction and brightness for fine-tuning after contrast and exposure are set.       03 How does contrast adjustment work?          Contrast adjustment uses luminance-weighted pixel processing. For each pixel, the tool converts the RGB values to HSL, applies a luminance-weighted contrast curve (stretching or compressing the tonal range around the midpoint), and converts back to RGB. Positive contrast increases the difference between light and dark pixels, making images pop. Negative contrast compresses toward gray, creating a softer look.       04 Can I make a photo black and white with this tool?          Yes. Drag the Saturation slider to -100 to fully desaturate the image, creating a black-and-white effect. For the best monochrome results, also increase Contrast by +20 to +40 to restore depth that is lost when color information is removed. The Exposure slider can further fine-tune the tonal range of your black-and-white conversion.       05 What image formats are supported for color correction?          You can upload JPEG, PNG, WebP, AVIF, and GIF images. The corrected result is downloadable as PNG to preserve full quality with lossless encoding. All processing happens locally in your browser using the Canvas 2D API.       06 Does color correction reduce image quality?          Extreme adjustments (near +100 or -100) can cause banding in gradient areas because the adjustments remap pixel values, reducing the available tonal range. For moderate adjustments (±30 range), the quality impact is negligible. For best results, avoid pushing sliders to extremes on images with visible gradients like skies. ToolBox Image Color Correction uses full Canvas pixel array manipulation so no JPEG re-compression artifacts are introduced during processing.       07 Is my image uploaded to a server during color correction?          No. All color correction happens entirely in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       08 Can I use this tool to fix underexposed photos from my iPhone or Android?          Yes. Underexposed phone photos benefit most from the Exposure slider (+15 to +40) to restore overall brightness, combined with Contrast (+10 to +25) to recover definition lost in shadows. Brightness can be used after exposure for finer adjustments. Unlike some mobile editors that apply global filters, this tool gives you individual control over each correction parameter.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Image Cropper Crop images with preset ratios         


          ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
© 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit            "

```

```yaml
- link "Skip to content":
  - /url: "#main"
- banner:
  - navigation "Main navigation":
    - link "ToolBox Image — Home":
      - /url: /
      - text: ToolBox Image
    - button "Werkzeuge"
    - link "Blog":
      - /url: /de/blog/
    - link "FAQ":
      - /url: /de/faq/
    - link "Über uns":
      - /url: /de/about/
    - button "Select language": DE
    - link "Kontakt":
      - /url: /de/contact/
    - button "Switch to light mode": Light Dark
- main:
  - region "Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen":
    - button "Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen":
      - paragraph: Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen
      - paragraph:
        - button "Dateien durchsuchen"
        - text: ·
        - button "Aus Zwischenablage einfügen"
      - paragraph: JPEG, PNG, WEBP, AVIF, GIF
  - region "Einstellungen":
    - heading "Einstellungen" [level=2]
    - text: Brightness
    - slider "Brightness 0": "0"
    - text: 0 Contrast
    - slider "Contrast 0": "0"
    - text: 0 Saturation
    - slider "Saturation 0": "0"
    - text: 0 Exposure
    - slider "Exposure 0": "0"
    - text: "0"
  - navigation "Breadcrumb":
    - list:
      - listitem:
        - link "Home":
          - /url: /de/
      - listitem:
        - text: /
        - link "Image Tools":
          - /url: /de/image-tools/
      - listitem: / Color Correction
  - heading "Color Correction — Adjust Brightness, Contrast & Saturation of Photos Online Free" [level=2]
  - paragraph:
    - text: ToolBox Image
    - strong: Color Correction
    - text: is a free online tool to
    - strong: adjust brightness, contrast, saturation, and exposure
    - text: of your photos directly in your browser. Fix underexposed shots, boost faded colors, correct flat contrast, or create a specific look — all with real-time before/after preview, no uploads, no sign-up.
  - paragraph: Unlike desktop editors like Photoshop or Lightroom that require installation, ToolBox Image Color Correction provides four powerful sliders — brightness, contrast, saturation, and exposure — with instant Canvas-based preview. Every adjustment updates in real time so you see exactly how the final result will look before you download. All processing runs locally on your device using the Canvas API — your photos never leave your computer.
  - heading "Why Use This Free Online Color Correction Tool?" [level=3]
  - list:
    - listitem:
      - strong: "Four essential controls:"
      - text: Brightness, contrast, saturation, and exposure sliders give you complete control over your image's look. Adjust one or combine all four for precise results.
    - listitem:
      - strong: "Real-time preview:"
      - text: See every adjustment update instantly as you move the sliders. Compare original vs corrected side by side.
    - listitem:
      - strong: "100% local:"
      - text: All processing happens in your browser using the Canvas API. Your photos never leave your device.
    - listitem:
      - strong: "Free forever:"
      - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited color correction.
    - listitem:
      - strong: "Export as PNG:"
      - text: Download your corrected image as high-quality PNG with full color fidelity.
  - heading "How to Adjust Brightness, Contrast, and Saturation Online" [level=3]
  - list:
    - listitem:
      - strong: Upload
      - text: — Click the upload area or drag and drop your image. Supports JPG, PNG, WebP, AVIF, and GIF.
    - listitem:
      - strong: Adjust Brightness
      - text: "— Move the brightness slider to lighten dark photos or darken overexposed ones. Range: -100 to +100."
    - listitem:
      - strong: Adjust Contrast
      - text: — Increase contrast to make images pop and define edges, or decrease for a softer, muted look.
    - listitem:
      - strong: Adjust Saturation
      - text: — Boost saturation for vibrant, eye-catching colors or reduce it toward zero for a desaturated or black-and-white effect.
    - listitem:
      - strong: Adjust Exposure
      - text: — Fine-tune overall image brightness using an exposure compensation slider, similar to the EV adjustment on a camera.
    - listitem:
      - strong: Download
      - text: — Preview the corrected image and download as PNG with full quality preservation.
  - heading "Common Use Cases for Color Correction" [level=3]
  - list:
    - listitem:
      - strong: "Fix underexposed photos:"
      - text: Increase brightness (+20 to +40) and contrast (+15 to +30) to recover detail from dark, shadow-heavy images taken in low light.
    - listitem:
      - strong: "Correct overexposed shots:"
      - text: Reduce brightness (-15 to -30) and increase contrast (+20 to +35) to restore depth to washed-out highlights.
    - listitem:
      - strong: "Boost faded colors:"
      - text: Increase saturation (+15 to +40) to bring dull, flat colors back to life. Great for landscape photos and product images.
    - listitem:
      - strong: "Create black and white effects:"
      - text: Reduce saturation to -100 for a classic black-and-white look. Increase contrast (+20 to +40) for dramatic monochrome results.
    - listitem:
      - strong: "E-commerce product photos:"
      - text: Consistent brightness and contrast across your product catalog signals professionalism. Apply small brightness (+5 to +15) and contrast (+10 to +20) boosts for polished listings.
    - listitem:
      - strong: "Social media optimization:"
      - text: Brighten and saturate photos before uploading to Instagram, Facebook, or Pinterest to counter platform compression that dulls colors.
  - heading "Related Tools" [level=3]
  - navigation:
    - link "Image Sharpen":
      - /url: /de/tools/sharpen/
    - link "Image Denoiser":
      - /url: /de/tools/denoiser/
    - link "Image Converter":
      - /url: /de/tools/converter/
    - link "Image Resizer":
      - /url: /de/tools/resizer/
    - link "How to Adjust Image Brightness & Contrast Online — Full Guide":
      - /url: /de/blog/how-to-adjust-image-brightness-contrast-online/
  - paragraph: Color Correction
  - heading "Frequently Asked Questions" [level=2]
  - list:
    - listitem:
      - group: How do I adjust brightness, contrast, and saturation of a photo online?
    - listitem:
      - group: What is the difference between brightness and exposure adjustment?
    - listitem:
      - group: How does contrast adjustment work?
    - listitem:
      - group: Can I make a photo black and white with this tool?
    - listitem:
      - group: What image formats are supported for color correction?
    - listitem:
      - group: Does color correction reduce image quality?
    - listitem:
      - group: Is my image uploaded to a server during color correction?
    - listitem:
      - group: Can I use this tool to fix underexposed photos from my iPhone or Android?
  - complementary:
    - paragraph: Related Tools
    - heading "More Image Tools" [level=2]
    - link "Image Compressor Compress images without losing quality":
      - /url: /de/compressor/
      - strong: Image Compressor
      - text: Compress images without losing quality
    - link "Image Converter Convert between image formats":
      - /url: /de/tools/converter/
      - strong: Image Converter
      - text: Convert between image formats
    - link "Image Resizer Resize images for any platform":
      - /url: /de/tools/resizer/
      - strong: Image Resizer
      - text: Resize images for any platform
    - link "Image Cropper Crop images with preset ratios":
      - /url: /de/tools/cropper/
      - strong: Image Cropper
      - text: Crop images with preset ratios
- contentinfo:
  - link "ToolBox Image — Home":
    - /url: /
    - text: ToolBox Image
  - paragraph: Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.
  - heading "Werkzeuge" [level=4]
  - list:
    - listitem:
      - link "Kompressor":
        - /url: /de/compressor/
    - listitem:
      - link "Rotate Image":
        - /url: /de/rotator/
    - listitem:
      - link "Format Converter":
        - /url: /de/converter/
    - listitem:
      - link "Image Resizer":
        - /url: /de/resizer/
    - listitem:
      - link "Image Cropper":
        - /url: /de/cropper/
    - listitem:
      - link "Alle Bildwerkzeuge":
        - /url: /de/image-tools/
  - heading "Ressourcen" [level=4]
  - list:
    - listitem:
      - link "Blog":
        - /url: /de/blog/
    - listitem:
      - link "FAQ":
        - /url: /de/faq/
  - heading "Unternehmen" [level=4]
  - list:
    - listitem:
      - link "Über uns":
        - /url: /de/about/
    - listitem:
      - link "Support":
        - /url: /de/support/
    - listitem:
      - link "Kontakt":
        - /url: /de/contact/
    - listitem:
      - link "Datenschutz":
        - /url: /de/legal/privacy/
    - listitem:
      - link "AGB":
        - /url: /de/legal/terms/
  - paragraph: © 2026 ToolBox Image. Alle Rechte vorbehalten.
  - button "Select language": DE
  - paragraph: Alle Systeme betriebsbereit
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