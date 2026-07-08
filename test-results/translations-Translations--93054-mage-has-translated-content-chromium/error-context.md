# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /de/tools/blur-image/ has translated content
- Location: e2e/translations.spec.ts:134:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  -  1
+ Received string     + 14

- Bild Unschärfe
+   Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                        Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF    Übersprungen        Original          Result         Einstellungen        Blur   30px         Result     Download           Home  Image Tools  Blur Image       Blur Image Online Free — Protect Privacy with Adjustable Blur Effect 
+ ToolBox Image Blur Image is a free online tool to blur photos with adjustable strength directly in your browser.
+           Protect privacy by blurring faces, license plates, phone numbers, email addresses, and other sensitive information before sharing images
+           online. All processing runs locally on your device — your photos never leave your computer.
+  
+ Unlike desktop editing software that requires installation or online tools that upload your images to servers, ToolBox Image Blur uses
+           a three-pass box blur algorithm processed entirely in your browser via the Canvas API. Adjust the blur radius from subtle softening
+           to heavy privacy-grade blur with a single slider and see results update in real time. Before and after preview lets you compare the
+           original with the blurred version side by side before downloading.
+  Why Use This Free Online Image Blur Tool?  Private processing: Blur faces, license plates, names, addresses, and sensitive information before posting screenshots or photos online. No server uploads — your images stay on your device. Adjustable strength: Single slider from 0 to 100 controls the blur radius. Light blur for subtle background softening, heavy blur for complete privacy protection. Real-time preview: See the blur effect update instantly as you move the slider. Compare original vs blurred side by side. 100% free: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image blurring. Export as PNG: Download your blurred image as high-quality PNG preserving dimensions and color.  How to Blur an Image Online  Upload — Click the upload area or drag and drop your image. Supports JPG, PNG, WebP, AVIF, and GIF. Adjust blur strength — Move the blur slider (0-100) to control the blur radius. Higher values produce a stronger blur effect. Preview — See the result update in real time. The left side shows the original, the right side shows the blurred version. Download — Download the blurred image as PNG with full quality preservation.  Common Use Cases for Image Blur  Privacy protection: Blur faces of bystanders in group photos before sharing on social media. Hide license plates when posting car photos. Screenshot redaction: Blur email addresses, phone numbers, credit card numbers, and other personal information in screenshots before sharing with support teams or posting in public forums. Document censoring: Redact sensitive fields in scanned documents, invoices, or contracts — blur specific sections to hide confidential data while keeping the rest legible. Background blur: Apply a light blur to backgrounds in product photos or portraits to simulate depth-of-field and make the subject stand out. Artistic effects: Create soft-focus or dreamy effects for creative photography projects, social media posts, and digital art. Social media safety: Blur identifiable information in screenshots before posting on Twitter, Reddit, or Facebook to protect your privacy and comply with community guidelines.  Related Tools  Image Sharpen Image Denoiser Image Converter Image Resizer Color Correction How to Blur Image Online Free — Privacy Guide       Blur Image   Frequently Asked Questions        01 How do I blur an image online for free?          Upload your image to ToolBox Image Blur, adjust the blur slider (0-100) to control the strength, and see the result update in real time. Higher values produce stronger blur suitable for privacy protection. Download as PNG. No sign-up, no uploads — all processing runs in your browser.       02 What is the difference between blur and pixelation?          Blur applies a smooth averaging effect that softens detail gradually — edges become hazy but the area still blends with the surrounding image. Pixelation (mosaic) replaces groups of pixels with solid color blocks, creating a visibly "blocked out" effect. Blur is better for natural-looking background softening, while pixelation makes it more obvious that content has been intentionally hidden. ToolBox Image Blur uses a multi-pass box blur algorithm for smooth, natural results.       03 Can I blur just part of an image, like a face or license plate?          Currently, ToolBox Image Blur applies blur to the entire image. For selective blurring (specific regions only), upload your image to an image editor, crop around the sensitive area first, blur the cropped section with this tool, then layer the blurred crop back over your original image using any photo editing app.       04 What image formats are supported for blurring?          You can upload JPEG, PNG, WebP, AVIF, and GIF images. The blurred result is downloadable as PNG to preserve full quality with lossless encoding. All processing happens locally in your browser using the Canvas API.       05 Does blurring reduce image quality?          Blurring permanently alters pixel values by averaging neighboring pixels together, so you cannot "unblur" an image after it has been saved. The quality of non-blurred areas remains unchanged, and the blurred areas are rendered smoothly using a three-pass box blur algorithm that avoids banding artifacts. For privacy use, this irreversible effect is actually a security feature — blurred content cannot be recovered.       06 Is my image uploaded to a server during blurring?          No. All blurring happens entirely in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       07 How strong should I set the blur for privacy protection?          For text (email addresses, phone numbers, names), use a blur strength of 30-50 to ensure characters are completely unreadable. For faces, 20-40 is usually sufficient to obscure identity while maintaining a natural look. For license plates, 40-60 ensures numbers are illegible. Higher values (60-100) are useful when you want to make it absolutely clear that content has been intentionally obscured.       08 Can I use this tool to blur screenshots for social media?          Yes. Blurring sensitive information in screenshots before posting to Twitter, Reddit, Instagram, or Facebook is a recommended privacy practice. Blur usernames, email addresses, credit card numbers, API keys, private messages, and any other personal data. Since all processing happens locally, you can safely blur sensitive screenshots without worrying about data leaks.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Image Cropper Crop images with preset ratios         
+
+
+           ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
+ © 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit            

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    22 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
       - unexpected value "  Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                        Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF    Übersprungen        Original          Result         Einstellungen        Blur   30px         Result     Download           Home  Image Tools  Blur Image       Blur Image Online Free — Protect Privacy with Adjustable Blur Effect 
ToolBox Image Blur Image is a free online tool to blur photos with adjustable strength directly in your browser.
          Protect privacy by blurring faces, license plates, phone numbers, email addresses, and other sensitive information before sharing images
          online. All processing runs locally on your device — your photos never leave your computer.
 
Unlike desktop editing software that requires installation or online tools that upload your images to servers, ToolBox Image Blur uses
          a three-pass box blur algorithm processed entirely in your browser via the Canvas API. Adjust the blur radius from subtle softening
          to heavy privacy-grade blur with a single slider and see results update in real time. Before and after preview lets you compare the
          original with the blurred version side by side before downloading.
 Why Use This Free Online Image Blur Tool?  Private processing: Blur faces, license plates, names, addresses, and sensitive information before posting screenshots or photos online. No server uploads — your images stay on your device. Adjustable strength: Single slider from 0 to 100 controls the blur radius. Light blur for subtle background softening, heavy blur for complete privacy protection. Real-time preview: See the blur effect update instantly as you move the slider. Compare original vs blurred side by side. 100% free: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image blurring. Export as PNG: Download your blurred image as high-quality PNG preserving dimensions and color.  How to Blur an Image Online  Upload — Click the upload area or drag and drop your image. Supports JPG, PNG, WebP, AVIF, and GIF. Adjust blur strength — Move the blur slider (0-100) to control the blur radius. Higher values produce a stronger blur effect. Preview — See the result update in real time. The left side shows the original, the right side shows the blurred version. Download — Download the blurred image as PNG with full quality preservation.  Common Use Cases for Image Blur  Privacy protection: Blur faces of bystanders in group photos before sharing on social media. Hide license plates when posting car photos. Screenshot redaction: Blur email addresses, phone numbers, credit card numbers, and other personal information in screenshots before sharing with support teams or posting in public forums. Document censoring: Redact sensitive fields in scanned documents, invoices, or contracts — blur specific sections to hide confidential data while keeping the rest legible. Background blur: Apply a light blur to backgrounds in product photos or portraits to simulate depth-of-field and make the subject stand out. Artistic effects: Create soft-focus or dreamy effects for creative photography projects, social media posts, and digital art. Social media safety: Blur identifiable information in screenshots before posting on Twitter, Reddit, or Facebook to protect your privacy and comply with community guidelines.  Related Tools  Image Sharpen Image Denoiser Image Converter Image Resizer Color Correction How to Blur Image Online Free — Privacy Guide       Blur Image   Frequently Asked Questions        01 How do I blur an image online for free?          Upload your image to ToolBox Image Blur, adjust the blur slider (0-100) to control the strength, and see the result update in real time. Higher values produce stronger blur suitable for privacy protection. Download as PNG. No sign-up, no uploads — all processing runs in your browser.       02 What is the difference between blur and pixelation?          Blur applies a smooth averaging effect that softens detail gradually — edges become hazy but the area still blends with the surrounding image. Pixelation (mosaic) replaces groups of pixels with solid color blocks, creating a visibly "blocked out" effect. Blur is better for natural-looking background softening, while pixelation makes it more obvious that content has been intentionally hidden. ToolBox Image Blur uses a multi-pass box blur algorithm for smooth, natural results.       03 Can I blur just part of an image, like a face or license plate?          Currently, ToolBox Image Blur applies blur to the entire image. For selective blurring (specific regions only), upload your image to an image editor, crop around the sensitive area first, blur the cropped section with this tool, then layer the blurred crop back over your original image using any photo editing app.       04 What image formats are supported for blurring?          You can upload JPEG, PNG, WebP, AVIF, and GIF images. The blurred result is downloadable as PNG to preserve full quality with lossless encoding. All processing happens locally in your browser using the Canvas API.       05 Does blurring reduce image quality?          Blurring permanently alters pixel values by averaging neighboring pixels together, so you cannot "unblur" an image after it has been saved. The quality of non-blurred areas remains unchanged, and the blurred areas are rendered smoothly using a three-pass box blur algorithm that avoids banding artifacts. For privacy use, this irreversible effect is actually a security feature — blurred content cannot be recovered.       06 Is my image uploaded to a server during blurring?          No. All blurring happens entirely in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       07 How strong should I set the blur for privacy protection?          For text (email addresses, phone numbers, names), use a blur strength of 30-50 to ensure characters are completely unreadable. For faces, 20-40 is usually sufficient to obscure identity while maintaining a natural look. For license plates, 40-60 ensures numbers are illegible. Higher values (60-100) are useful when you want to make it absolutely clear that content has been intentionally obscured.       08 Can I use this tool to blur screenshots for social media?          Yes. Blurring sensitive information in screenshots before posting to Twitter, Reddit, Instagram, or Facebook is a recommended privacy practice. Blur usernames, email addresses, credit card numbers, API keys, private messages, and any other personal data. Since all processing happens locally, you can safely blur sensitive screenshots without worrying about data leaks.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Image Cropper Crop images with preset ratios         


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
      - paragraph: JPEG, PNG, WEBP, AVIF
  - region "Einstellungen":
    - heading "Einstellungen" [level=2]
    - text: Blur
    - slider "Blur 30px": "30"
    - text: 30px
  - navigation "Breadcrumb":
    - list:
      - listitem:
        - link "Home":
          - /url: /de/
      - listitem:
        - text: /
        - link "Image Tools":
          - /url: /de/image-tools/
      - listitem: / Blur Image
  - heading "Blur Image Online Free — Protect Privacy with Adjustable Blur Effect" [level=2]
  - paragraph:
    - text: ToolBox Image
    - strong: Blur Image
    - text: is a free online tool to
    - strong: blur photos with adjustable strength
    - text: directly in your browser. Protect privacy by blurring faces, license plates, phone numbers, email addresses, and other sensitive information before sharing images online. All processing runs locally on your device — your photos never leave your computer.
  - paragraph: Unlike desktop editing software that requires installation or online tools that upload your images to servers, ToolBox Image Blur uses a three-pass box blur algorithm processed entirely in your browser via the Canvas API. Adjust the blur radius from subtle softening to heavy privacy-grade blur with a single slider and see results update in real time. Before and after preview lets you compare the original with the blurred version side by side before downloading.
  - heading "Why Use This Free Online Image Blur Tool?" [level=3]
  - list:
    - listitem:
      - strong: "Private processing:"
      - text: Blur faces, license plates, names, addresses, and sensitive information before posting screenshots or photos online. No server uploads — your images stay on your device.
    - listitem:
      - strong: "Adjustable strength:"
      - text: Single slider from 0 to 100 controls the blur radius. Light blur for subtle background softening, heavy blur for complete privacy protection.
    - listitem:
      - strong: "Real-time preview:"
      - text: See the blur effect update instantly as you move the slider. Compare original vs blurred side by side.
    - listitem:
      - strong: "100% free:"
      - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image blurring.
    - listitem:
      - strong: "Export as PNG:"
      - text: Download your blurred image as high-quality PNG preserving dimensions and color.
  - heading "How to Blur an Image Online" [level=3]
  - list:
    - listitem:
      - strong: Upload
      - text: — Click the upload area or drag and drop your image. Supports JPG, PNG, WebP, AVIF, and GIF.
    - listitem:
      - strong: Adjust blur strength
      - text: — Move the blur slider (0-100) to control the blur radius. Higher values produce a stronger blur effect.
    - listitem:
      - strong: Preview
      - text: — See the result update in real time. The left side shows the original, the right side shows the blurred version.
    - listitem:
      - strong: Download
      - text: — Download the blurred image as PNG with full quality preservation.
  - heading "Common Use Cases for Image Blur" [level=3]
  - list:
    - listitem:
      - strong: "Privacy protection:"
      - text: Blur faces of bystanders in group photos before sharing on social media. Hide license plates when posting car photos.
    - listitem:
      - strong: "Screenshot redaction:"
      - text: Blur email addresses, phone numbers, credit card numbers, and other personal information in screenshots before sharing with support teams or posting in public forums.
    - listitem:
      - strong: "Document censoring:"
      - text: Redact sensitive fields in scanned documents, invoices, or contracts — blur specific sections to hide confidential data while keeping the rest legible.
    - listitem:
      - strong: "Background blur:"
      - text: Apply a light blur to backgrounds in product photos or portraits to simulate depth-of-field and make the subject stand out.
    - listitem:
      - strong: "Artistic effects:"
      - text: Create soft-focus or dreamy effects for creative photography projects, social media posts, and digital art.
    - listitem:
      - strong: "Social media safety:"
      - text: Blur identifiable information in screenshots before posting on Twitter, Reddit, or Facebook to protect your privacy and comply with community guidelines.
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
    - link "Color Correction":
      - /url: /de/tools/color-correction/
    - link "How to Blur Image Online Free — Privacy Guide":
      - /url: /de/blog/how-to-blur-image-online-free/
  - paragraph: Blur Image
  - heading "Frequently Asked Questions" [level=2]
  - list:
    - listitem:
      - group: How do I blur an image online for free?
    - listitem:
      - group: What is the difference between blur and pixelation?
    - listitem:
      - group: Can I blur just part of an image, like a face or license plate?
    - listitem:
      - group: What image formats are supported for blurring?
    - listitem:
      - group: Does blurring reduce image quality?
    - listitem:
      - group: Is my image uploaded to a server during blurring?
    - listitem:
      - group: How strong should I set the blur for privacy protection?
    - listitem:
      - group: Can I use this tool to blur screenshots for social media?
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