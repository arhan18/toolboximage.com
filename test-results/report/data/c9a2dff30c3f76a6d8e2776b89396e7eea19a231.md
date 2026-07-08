# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /ja/tools/image-redactor/ has translated content
- Location: e2e/translations.spec.ts:124:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  -  1
+ Received string     + 15

- Original
+   Skip to content          ToolBox Image     ツール              すべての画像ツール   圧縮ツール   圧縮ツール   JPEGを圧縮   PNGを圧縮   WebPを圧縮   AVIFを圧縮   一括圧縮   100KBに圧縮   Discord圧縮   メール圧縮   WhatsApp圧縮   Instagram圧縮     その他のツール   Converter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color     近日公開   Format Info     計画中   Bg Remover  Watermark        ブログ   FAQ   概要           JA        EN English   ES Español   FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語 ✓  KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        お問い合わせ                     Light Dark                        このページのどこでも画像をドロップか、クリックしてブラウズ  ファイルを選択 · クリップボードから貼り付け  JPEG, PNG, WEBP, AVIF    スキップ        オリジナル         設定         Blur    Pixelate    Blackout     Brush Size  50   Intensity  12      Undo    Clear         Redacted Result          Result      Download Redacted Image            Home  Image Tools  Image Redactor       Free Online Image Redactor — Blur, Pixelate & Blackout Sensitive Information 
+ ToolBox Image Redactor is a fast, private browser-based tool for redacting sensitive information from images
+ by applying blur, pixelation, or blackout effects. Whether you need to blur faces in photos,
+ pixelate license plates, black out text, or censor confidential data in screenshots,
+           this free online image redactor handles it instantly — with no uploads, no sign-up, and no watermarks.
+  
+ Unlike online image redaction tools that send your images to a remote server, ToolBox Image Redactor
+           processes everything locally using the HTML5 Canvas API. Your images never leave your device,
+           making this one of the most private image redaction tools available online. The redacted pixels
+           are permanently modified in the output — there is no way to recover the original content from the downloaded file.
+  Three Redaction Modes  Blur (Gaussian Blur): Applies a smooth, natural-looking blur over the selected area. Best for hiding text, email addresses, and personal details in screenshots while maintaining a clean appearance. Pixelate (Mosaic Effect): Replaces groups of pixels with an averaged color block, creating a chunky mosaic effect. More secure than blur for hiding sensitive information. Best for faces, license plates, and identifiable details. Blackout (Solid Black Fill): Completely replaces pixels with solid black. The most secure redaction method — original content is entirely destroyed. Best for highly sensitive information like social security numbers, credit card details, and passwords.  Why Use ToolBox Image Redactor?  100% Private: No uploads, no servers, no tracking. All redaction happens in your browser using the Canvas API. Permanent Redaction: The original pixel data is destroyed in the output. Unlike visual overlays, the redacted pixels cannot be separated or removed. Adjustable Brush: Control the brush size for precise redaction of small text or broad coverage of large areas. Undo Support: Made a mistake? Undo individual strokes or clear all redactions and start over. Free Forever: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image redactions.  How to Redact Images Online Redacting images with ToolBox Image is quick and easy:  Upload — Click the upload area or drag and drop an image file onto this page. Choose Redaction Mode — Select Blur, Pixelate, or Blackout depending on the level of security you need. Adjust Brush — Set the brush size for your redaction. Use a smaller brush for precise text, a larger one for broad areas. Paint Over Sensitive Areas — Click and drag on the canvas to redact. Each stroke applies the effect in real time. Undo or Clear — Use Undo to revert the last stroke, or Clear to remove all redactions and start fresh. Download — Click download to save your redacted image as a PNG. Your original file is never modified.  Common Use Cases  Anonymize screenshots: Blur or black out email addresses, names, phone numbers, and account details before sharing screenshots on social media, in bug reports, or with support teams. Blur faces in photos: Protect privacy by blurring or pixelating faces in group photos, event coverage, and street photography before publishing online. Redact documents: Censor sensitive fields in scanned documents, invoices, contracts, and medical records. Blackout mode ensures complete information removal. Hide API keys and credentials: Pixelate or black out API keys, database credentials, environment variables, and tokens in code screenshots before sharing with colleagues or in public forums. GDPR and privacy compliance: Redact personally identifiable information (PII) from images to comply with data protection regulations. All processing is local, avoiding data transfer concerns.       Image Redactor   Frequently Asked Questions        01 What is image redaction and how does it work?          Image redaction is the process of permanently hiding or obscuring sensitive information in an image. ToolBox Image Redactor applies blur, pixelation, or blackout effects directly to the pixel data, making it impossible to recover the original content from the downloaded file. Unlike simply placing a layer on top, the redacted pixels are permanently modified.       02 Is blur or pixelation better for redacting sensitive information?          Pixelation (mosaic effect) is generally more secure than blur for redacting text and numbers because it replaces groups of pixels with a single averaged color, permanently destroying detail. Gaussian blur may sometimes be partially reversible with deblurring algorithms. For maximum security, use the Blackout mode which completely replaces pixels with solid black.       03 Can someone undo the redaction on a downloaded image?          No. Once you download the redacted image, the original pixel data is permanently destroyed. The tool modifies the actual pixel data in the canvas it doesn't just place a visual overlay on top. The downloaded image is a flat, rasterized file with no recoverable layers.       04 Are my images uploaded to a server during redaction?          No. All redaction happens locally in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       05 What file formats are supported for image redaction?          You can upload JPEG, PNG, WebP, and AVIF images. The redacted result is always downloaded as a high-quality PNG file to preserve the integrity of the redaction.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Image Cropper Crop images with preset ratios         
+
+
+           ToolBox Image   ブラウザで動作する高速でプライベートな画像ツール。アップロード不要。トラッキングなし。妥協なし。     ツール  圧縮ツールRotate ImageFormat ConverterImage ResizerImage Cropperすべての画像ツール   リソース  ブログFAQ   会社  概要サポートお問い合わせプライバシー利用規約      
+ © 2026 ToolBox Image. 全著作権所有。          JA        EN English   ES Español   FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語 ✓  KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         全システム稼働中            

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    23 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
       - unexpected value "  Skip to content          ToolBox Image     ツール              すべての画像ツール   圧縮ツール   圧縮ツール   JPEGを圧縮   PNGを圧縮   WebPを圧縮   AVIFを圧縮   一括圧縮   100KBに圧縮   Discord圧縮   メール圧縮   WhatsApp圧縮   Instagram圧縮     その他のツール   Converter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color     近日公開   Format Info     計画中   Bg Remover  Watermark        ブログ   FAQ   概要           JA        EN English   ES Español   FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語 ✓  KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        お問い合わせ                     Light Dark                        このページのどこでも画像をドロップか、クリックしてブラウズ  ファイルを選択 · クリップボードから貼り付け  JPEG, PNG, WEBP, AVIF    スキップ        オリジナル         設定         Blur    Pixelate    Blackout     Brush Size  50   Intensity  12      Undo    Clear         Redacted Result          Result      Download Redacted Image            Home  Image Tools  Image Redactor       Free Online Image Redactor — Blur, Pixelate & Blackout Sensitive Information 
ToolBox Image Redactor is a fast, private browser-based tool for redacting sensitive information from images
by applying blur, pixelation, or blackout effects. Whether you need to blur faces in photos,
pixelate license plates, black out text, or censor confidential data in screenshots,
          this free online image redactor handles it instantly — with no uploads, no sign-up, and no watermarks.
 
Unlike online image redaction tools that send your images to a remote server, ToolBox Image Redactor
          processes everything locally using the HTML5 Canvas API. Your images never leave your device,
          making this one of the most private image redaction tools available online. The redacted pixels
          are permanently modified in the output — there is no way to recover the original content from the downloaded file.
 Three Redaction Modes  Blur (Gaussian Blur): Applies a smooth, natural-looking blur over the selected area. Best for hiding text, email addresses, and personal details in screenshots while maintaining a clean appearance. Pixelate (Mosaic Effect): Replaces groups of pixels with an averaged color block, creating a chunky mosaic effect. More secure than blur for hiding sensitive information. Best for faces, license plates, and identifiable details. Blackout (Solid Black Fill): Completely replaces pixels with solid black. The most secure redaction method — original content is entirely destroyed. Best for highly sensitive information like social security numbers, credit card details, and passwords.  Why Use ToolBox Image Redactor?  100% Private: No uploads, no servers, no tracking. All redaction happens in your browser using the Canvas API. Permanent Redaction: The original pixel data is destroyed in the output. Unlike visual overlays, the redacted pixels cannot be separated or removed. Adjustable Brush: Control the brush size for precise redaction of small text or broad coverage of large areas. Undo Support: Made a mistake? Undo individual strokes or clear all redactions and start over. Free Forever: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image redactions.  How to Redact Images Online Redacting images with ToolBox Image is quick and easy:  Upload — Click the upload area or drag and drop an image file onto this page. Choose Redaction Mode — Select Blur, Pixelate, or Blackout depending on the level of security you need. Adjust Brush — Set the brush size for your redaction. Use a smaller brush for precise text, a larger one for broad areas. Paint Over Sensitive Areas — Click and drag on the canvas to redact. Each stroke applies the effect in real time. Undo or Clear — Use Undo to revert the last stroke, or Clear to remove all redactions and start fresh. Download — Click download to save your redacted image as a PNG. Your original file is never modified.  Common Use Cases  Anonymize screenshots: Blur or black out email addresses, names, phone numbers, and account details before sharing screenshots on social media, in bug reports, or with support teams. Blur faces in photos: Protect privacy by blurring or pixelating faces in group photos, event coverage, and street photography before publishing online. Redact documents: Censor sensitive fields in scanned documents, invoices, contracts, and medical records. Blackout mode ensures complete information removal. Hide API keys and credentials: Pixelate or black out API keys, database credentials, environment variables, and tokens in code screenshots before sharing with colleagues or in public forums. GDPR and privacy compliance: Redact personally identifiable information (PII) from images to comply with data protection regulations. All processing is local, avoiding data transfer concerns.       Image Redactor   Frequently Asked Questions        01 What is image redaction and how does it work?          Image redaction is the process of permanently hiding or obscuring sensitive information in an image. ToolBox Image Redactor applies blur, pixelation, or blackout effects directly to the pixel data, making it impossible to recover the original content from the downloaded file. Unlike simply placing a layer on top, the redacted pixels are permanently modified.       02 Is blur or pixelation better for redacting sensitive information?          Pixelation (mosaic effect) is generally more secure than blur for redacting text and numbers because it replaces groups of pixels with a single averaged color, permanently destroying detail. Gaussian blur may sometimes be partially reversible with deblurring algorithms. For maximum security, use the Blackout mode which completely replaces pixels with solid black.       03 Can someone undo the redaction on a downloaded image?          No. Once you download the redacted image, the original pixel data is permanently destroyed. The tool modifies the actual pixel data in the canvas it doesn't just place a visual overlay on top. The downloaded image is a flat, rasterized file with no recoverable layers.       04 Are my images uploaded to a server during redaction?          No. All redaction happens locally in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       05 What file formats are supported for image redaction?          You can upload JPEG, PNG, WebP, and AVIF images. The redacted result is always downloaded as a high-quality PNG file to preserve the integrity of the redaction.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Image Cropper Crop images with preset ratios         


          ToolBox Image   ブラウザで動作する高速でプライベートな画像ツール。アップロード不要。トラッキングなし。妥協なし。     ツール  圧縮ツールRotate ImageFormat ConverterImage ResizerImage Cropperすべての画像ツール   リソース  ブログFAQ   会社  概要サポートお問い合わせプライバシー利用規約      
© 2026 ToolBox Image. 全著作権所有。          JA        EN English   ES Español   FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語 ✓  KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         全システム稼働中            "

```

```yaml
- link "Skip to content":
  - /url: "#main"
- banner:
  - navigation "Main navigation":
    - link "ToolBox Image — Home":
      - /url: /
      - text: ToolBox Image
    - button "ツール"
    - link "ブログ":
      - /url: /ja/blog/
    - link "FAQ":
      - /url: /ja/faq/
    - link "概要":
      - /url: /ja/about/
    - button "Select language": JA
    - link "お問い合わせ":
      - /url: /ja/contact/
    - button "Switch to light mode": Light Dark
- main:
  - region "このページのどこでも画像をドロップか、クリックしてブラウズ":
    - button "このページのどこでも画像をドロップか、クリックしてブラウズ":
      - paragraph: このページのどこでも画像をドロップか、クリックしてブラウズ
      - paragraph:
        - button "ファイルを選択"
        - text: ·
        - button "クリップボードから貼り付け"
      - paragraph: JPEG, PNG, WEBP, AVIF
  - region "設定":
    - heading "設定" [level=2]
    - button "Blur":
      - img
      - text: Blur
    - button "Pixelate":
      - img
      - text: Pixelate
    - button "Blackout":
      - img
      - text: Blackout
    - text: Brush Size
    - slider "Brush Size 50": "50"
    - text: 50 Intensity
    - slider "Intensity 12": "12"
    - text: "12"
    - button "Undo" [disabled]:
      - img
      - text: Undo
    - button "Clear" [disabled]:
      - img
      - text: Clear
  - navigation "Breadcrumb":
    - list:
      - listitem:
        - link "Home":
          - /url: /ja/
      - listitem:
        - text: /
        - link "Image Tools":
          - /url: /ja/image-tools/
      - listitem: / Image Redactor
  - heading "Free Online Image Redactor — Blur, Pixelate & Blackout Sensitive Information" [level=2]
  - paragraph:
    - text: ToolBox Image
    - strong: Redactor
    - text: is a fast, private browser-based tool for
    - strong: redacting sensitive information from images
    - text: by applying blur, pixelation, or blackout effects. Whether you need to
    - strong: blur faces in photos
    - text: ","
    - strong: pixelate license plates
    - text: ","
    - strong: black out text
    - text: ", or"
    - strong: censor confidential data in screenshots
    - text: ", this free online image redactor handles it instantly — with no uploads, no sign-up, and no watermarks."
  - paragraph:
    - text: Unlike online image redaction tools that send your images to a remote server, ToolBox Image Redactor processes everything locally using the
    - strong: HTML5 Canvas API
    - text: . Your images never leave your device, making this one of the most private
    - strong: image redaction tools
    - text: available online. The redacted pixels are permanently modified in the output — there is no way to recover the original content from the downloaded file.
  - heading "Three Redaction Modes" [level=3]
  - list:
    - listitem:
      - strong: "Blur (Gaussian Blur):"
      - text: Applies a smooth, natural-looking blur over the selected area. Best for hiding text, email addresses, and personal details in screenshots while maintaining a clean appearance.
    - listitem:
      - strong: "Pixelate (Mosaic Effect):"
      - text: Replaces groups of pixels with an averaged color block, creating a chunky mosaic effect. More secure than blur for hiding sensitive information. Best for faces, license plates, and identifiable details.
    - listitem:
      - strong: "Blackout (Solid Black Fill):"
      - text: Completely replaces pixels with solid black. The most secure redaction method — original content is entirely destroyed. Best for highly sensitive information like social security numbers, credit card details, and passwords.
  - heading "Why Use ToolBox Image Redactor?" [level=3]
  - list:
    - listitem:
      - strong: "100% Private:"
      - text: No uploads, no servers, no tracking. All redaction happens in your browser using the Canvas API.
    - listitem:
      - strong: "Permanent Redaction:"
      - text: The original pixel data is destroyed in the output. Unlike visual overlays, the redacted pixels cannot be separated or removed.
    - listitem:
      - strong: "Adjustable Brush:"
      - text: Control the brush size for precise redaction of small text or broad coverage of large areas.
    - listitem:
      - strong: "Undo Support:"
      - text: Made a mistake? Undo individual strokes or clear all redactions and start over.
    - listitem:
      - strong: "Free Forever:"
      - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image redactions.
  - heading "How to Redact Images Online" [level=3]
  - paragraph: "Redacting images with ToolBox Image is quick and easy:"
  - list:
    - listitem:
      - strong: Upload
      - text: — Click the upload area or drag and drop an image file onto this page.
    - listitem:
      - strong: Choose Redaction Mode
      - text: — Select Blur, Pixelate, or Blackout depending on the level of security you need.
    - listitem:
      - strong: Adjust Brush
      - text: — Set the brush size for your redaction. Use a smaller brush for precise text, a larger one for broad areas.
    - listitem:
      - strong: Paint Over Sensitive Areas
      - text: — Click and drag on the canvas to redact. Each stroke applies the effect in real time.
    - listitem:
      - strong: Undo or Clear
      - text: — Use Undo to revert the last stroke, or Clear to remove all redactions and start fresh.
    - listitem:
      - strong: Download
      - text: — Click download to save your redacted image as a PNG. Your original file is never modified.
  - heading "Common Use Cases" [level=3]
  - list:
    - listitem:
      - strong: "Anonymize screenshots:"
      - text: Blur or black out email addresses, names, phone numbers, and account details before sharing screenshots on social media, in bug reports, or with support teams.
    - listitem:
      - strong: "Blur faces in photos:"
      - text: Protect privacy by blurring or pixelating faces in group photos, event coverage, and street photography before publishing online.
    - listitem:
      - strong: "Redact documents:"
      - text: Censor sensitive fields in scanned documents, invoices, contracts, and medical records. Blackout mode ensures complete information removal.
    - listitem:
      - strong: "Hide API keys and credentials:"
      - text: Pixelate or black out API keys, database credentials, environment variables, and tokens in code screenshots before sharing with colleagues or in public forums.
    - listitem:
      - strong: "GDPR and privacy compliance:"
      - text: Redact personally identifiable information (PII) from images to comply with data protection regulations. All processing is local, avoiding data transfer concerns.
  - paragraph: Image Redactor
  - heading "Frequently Asked Questions" [level=2]
  - list:
    - listitem:
      - group: What is image redaction and how does it work?
    - listitem:
      - group: Is blur or pixelation better for redacting sensitive information?
    - listitem:
      - group: Can someone undo the redaction on a downloaded image?
    - listitem:
      - group: Are my images uploaded to a server during redaction?
    - listitem:
      - group: What file formats are supported for image redaction?
  - complementary:
    - paragraph: Related Tools
    - heading "More Image Tools" [level=2]
    - link "Image Compressor Compress images without losing quality":
      - /url: /ja/compressor/
      - strong: Image Compressor
      - text: Compress images without losing quality
    - link "Image Converter Convert between image formats":
      - /url: /ja/tools/converter/
      - strong: Image Converter
      - text: Convert between image formats
    - link "Image Resizer Resize images for any platform":
      - /url: /ja/tools/resizer/
      - strong: Image Resizer
      - text: Resize images for any platform
    - link "Image Cropper Crop images with preset ratios":
      - /url: /ja/tools/cropper/
      - strong: Image Cropper
      - text: Crop images with preset ratios
- contentinfo:
  - link "ToolBox Image — Home":
    - /url: /
    - text: ToolBox Image
  - paragraph: ブラウザで動作する高速でプライベートな画像ツール。アップロード不要。トラッキングなし。妥協なし。
  - heading "ツール" [level=4]
  - list:
    - listitem:
      - link "圧縮ツール":
        - /url: /ja/compressor/
    - listitem:
      - link "Rotate Image":
        - /url: /ja/rotator/
    - listitem:
      - link "Format Converter":
        - /url: /ja/converter/
    - listitem:
      - link "Image Resizer":
        - /url: /ja/resizer/
    - listitem:
      - link "Image Cropper":
        - /url: /ja/cropper/
    - listitem:
      - link "すべての画像ツール":
        - /url: /ja/image-tools/
  - heading "リソース" [level=4]
  - list:
    - listitem:
      - link "ブログ":
        - /url: /ja/blog/
    - listitem:
      - link "FAQ":
        - /url: /ja/faq/
  - heading "会社" [level=4]
  - list:
    - listitem:
      - link "概要":
        - /url: /ja/about/
    - listitem:
      - link "サポート":
        - /url: /ja/support/
    - listitem:
      - link "お問い合わせ":
        - /url: /ja/contact/
    - listitem:
      - link "プライバシー":
        - /url: /ja/legal/privacy/
    - listitem:
      - link "利用規約":
        - /url: /ja/legal/terms/
  - paragraph: © 2026 ToolBox Image. 全著作権所有。
  - button "Select language": JA
  - paragraph: 全システム稼働中
- region "Notifications"
```

# Test source

```ts
  28  |   { url: '/it/tools/converter/', present: ['Formato Destinazione', 'Scarica'] },
  29  |   { url: '/pt/tools/converter/', present: ['Formato de Destino', 'Baixar'] },
  30  |   { url: '/ja/tools/converter/', present: ['変換先形式', 'ダウンロード'] },
  31  |   { url: '/hi/tools/converter/', present: ['लक्ष्य प्रारूप', 'डाउनलोड'] },
  32  |   /* Resizer more languages */
  33  |   { url: '/it/tools/resizer/', present: ['Larghezza', 'Scarica'] },
  34  |   { url: '/pt/tools/resizer/', present: ['Largura', 'Baixar'] },
  35  |   { url: '/fr/image-tools/', present: ['Tous les Outils d\'Image'] },
  36  |   { url: '/de/image-tools/', present: ['Alle Bildtools'] },
  37  |   /* Watermark translations (UI falls back to EN) */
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
  120 | ];
  121 | 
  122 | test.describe('Translations render correctly per language', () => {
  123 |   for (const { url, present } of LANG_CHECKS) {
  124 |     test(`${url} has translated content`, async ({ page }) => {
  125 |       await page.goto(url, { waitUntil: 'load' });
  126 | 
  127 |       for (const text of present) {
> 128 |         await expect(page.locator('body')).toContainText(text, { timeout: 10000 });
      |                                            ^ Error: expect(locator).toContainText(expected) failed
  129 |       }
  130 |     });
  131 |   }
  132 | });
  133 | 
  134 | test.describe('Blog post title translations', () => {
  135 |   const BLOG_CHECKS: { url: string; text: string }[] = [
  136 |     { url: '/es/blog/why-client-side/', text: 'Por qué creamos ToolBox Image' },
  137 |     { url: '/fr/blog/why-client-side/', text: 'Pourquoi nous avons conçu' },
  138 |     { url: '/de/blog/why-client-side/', text: 'Warum wir ToolBox Image' },
  139 |   ];
  140 | 
  141 |   for (const { url, text } of BLOG_CHECKS) {
  142 |     test(`${url} has translated title`, async ({ page }) => {
  143 |       await page.goto(url, { waitUntil: 'load' });
  144 |       await expect(page.locator('h1')).toContainText(text, { timeout: 10000 });
  145 |     });
  146 |   }
  147 | });
  148 | 
```