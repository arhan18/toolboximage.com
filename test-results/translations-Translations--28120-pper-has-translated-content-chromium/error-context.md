# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /de/tools/flipper/ has translated content
- Location: e2e/translations.spec.ts:169:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  -  1
+ Received string     + 14

- Spiegeln
+   Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                        Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF, GIF    Übersprungen        Original          Vorschau         Einstellungen      Flip Controls    Flip Horizontal    Flip Vertical           Result     Download           Home  Image Tools  Image Flipper       Mirror Selfies and Flip Photos Without Uploading — Browser-Based Privacy-First Image Flipper 
+ ToolBox Image Image Flipper is a free online tool that lets you flip images horizontally or vertically
+ directly in your browser. Mirror selfies left-to-right, turn photos upside down, or apply both flips for a 180° rotation effect.
+           No uploads, no sign-up, no watermarks — all processing happens locally on your device using the Canvas API.
+  
+ Unlike desktop software like Photoshop or GIMP that require installation and have a steep learning curve, ToolBox Image Flipper
+           provides one-click horizontal and vertical flip controls with instant preview. Use it to fix mirrored front-camera selfies, create
+           reflection effects for creative projects, correct upside-down scans, or prepare images for iron-on transfers. The tool preserves
+           100% of the original image quality since flipping is a lossless pixel operation.
+  Why Use This Free Online Image Flipper?  No installation: Works in any modern browser — Chrome, Firefox, Safari, and Edge. No downloads, no setup. 100% local: All flipping happens locally on your device. Your images are never uploaded to a server. Lossless quality: Flipping is a lossless operation — the flipped image retains full sharpness, color, and detail. Instant preview: See the result immediately as you toggle between horizontal, vertical, or both flip directions. Export as PNG: Download as high-quality PNG with transparency preserved for logos and graphics.  How to Flip an Image Online  Upload your image — Drag and drop or click to select a JPEG, PNG, WebP, AVIF, GIF, or BMP file. Click Flip Horizontal — Mirror the image left-to-right to correct selfies or create a reflection effect. Click Flip Vertical — Turn the image upside down for creative compositions or water reflection effects. Toggle both — Apply horizontal and vertical flips together for a combined 180° mirror effect. Download your result — Preview the flipped image and download as PNG with full quality preservation.  Common Use Cases for Image Flipping  Fix mirrored selfies: Front-facing cameras often save the mirrored preview. A horizontal flip corrects the image to how others see you. Create reflection effects: Flip an image vertically and combine with the original in a photo editor to create realistic water reflections. Correct upside-down scans: Scanned documents and photos sometimes load in the wrong orientation — a vertical flip fixes them instantly. Iron-on transfers: Heat transfer designs need to be horizontally flipped before printing so the text reads correctly when applied. Design symmetry: Create symmetrical compositions by flipping and aligning mirrored versions of the same image. Adjust photo direction: Make a person or object face the opposite direction in a layout for better visual flow.  Related Tools  Rotate Image Image Cropper Image Resizer Image Converter How to Flip Images Online — Full Guide       Image Flipper   Frequently Asked Questions        01 How do I flip an image online for free?          Upload your image to ToolBox Image Flipper, click "Flip Horizontal" to mirror left-to-right or "Flip Vertical" to turn the image upside down. Toggle both for combined effects. Preview the result in real time and download as PNG. No sign-up, no uploads — everything runs in your browser.       02 What is the difference between horizontal and vertical flip?          A horizontal flip mirrors the image left-to-right (like a mirror reflection) — text becomes reversed, and left and right swap sides. A vertical flip turns the image upside-down, reversing top and bottom. You can apply both at once to rotate the image 180 degrees. Flipping is different from rotating: rotation turns the image around a center point, while flipping reverses the pixel order along an axis.       03 Does flipping an image reduce quality?          No. Flipping is a completely lossless operation. It simply repositions pixels by reversing their order along an axis. No interpolation, resampling, or compression is applied. The flipped image retains 100% of the original sharpness, color, and detail.       04 What image formats are supported for flipping?          You can upload JPEG, PNG, WebP, AVIF, GIF, and BMP images. The flipped result is downloadable as PNG to preserve full quality including transparency. All processing happens locally in your browser — no uploads.       05 Is my image uploaded to a server during flipping?          No. All flipping happens locally in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       06 Why would I need to flip an image?          Common reasons include correcting selfies taken with front-facing cameras (which save a mirrored preview), creating mirror effects for design projects, fixing scanned documents that loaded upside down, reversing text for iron-on transfers, and adjusting image direction for layout compositions. Flipping is also used to create symmetrical patterns and water reflection effects.         Related Tools   More Image Tools      Rotate Image Rotate and flip images   Image Cropper Crop images with preset ratios   Image Resizer Resize images for any platform   Image Converter Convert between image formats         
+
+
+           ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
+ © 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit       CancelReport AdViolentDisturbingOffensiveVulgarAd was closedKate texted you. Click to see!CancelReport AdViolentDisturbingOffensiveVulgarAd was closedFootball Matches: Live StreamingCancelReport AdViolentDisturbingOffensiveVulgarAd was closedCheck out this sexy game.CancelReport AdViolentDisturbingOffensiveVulgarAd was closed$0.40 bet. Max win. Spin now         

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    4 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
      - unexpected value "  Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                        Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF, GIF    Übersprungen        Original          Vorschau         Einstellungen      Flip Controls    Flip Horizontal    Flip Vertical           Result     Download           Home  Image Tools  Image Flipper       Mirror Selfies and Flip Photos Without Uploading — Browser-Based Privacy-First Image Flipper 
ToolBox Image Image Flipper is a free online tool that lets you flip images horizontally or vertically
directly in your browser. Mirror selfies left-to-right, turn photos upside down, or apply both flips for a 180° rotation effect.
          No uploads, no sign-up, no watermarks — all processing happens locally on your device using the Canvas API.
 
Unlike desktop software like Photoshop or GIMP that require installation and have a steep learning curve, ToolBox Image Flipper
          provides one-click horizontal and vertical flip controls with instant preview. Use it to fix mirrored front-camera selfies, create
          reflection effects for creative projects, correct upside-down scans, or prepare images for iron-on transfers. The tool preserves
          100% of the original image quality since flipping is a lossless pixel operation.
 Why Use This Free Online Image Flipper?  No installation: Works in any modern browser — Chrome, Firefox, Safari, and Edge. No downloads, no setup. 100% local: All flipping happens locally on your device. Your images are never uploaded to a server. Lossless quality: Flipping is a lossless operation — the flipped image retains full sharpness, color, and detail. Instant preview: See the result immediately as you toggle between horizontal, vertical, or both flip directions. Export as PNG: Download as high-quality PNG with transparency preserved for logos and graphics.  How to Flip an Image Online  Upload your image — Drag and drop or click to select a JPEG, PNG, WebP, AVIF, GIF, or BMP file. Click Flip Horizontal — Mirror the image left-to-right to correct selfies or create a reflection effect. Click Flip Vertical — Turn the image upside down for creative compositions or water reflection effects. Toggle both — Apply horizontal and vertical flips together for a combined 180° mirror effect. Download your result — Preview the flipped image and download as PNG with full quality preservation.  Common Use Cases for Image Flipping  Fix mirrored selfies: Front-facing cameras often save the mirrored preview. A horizontal flip corrects the image to how others see you. Create reflection effects: Flip an image vertically and combine with the original in a photo editor to create realistic water reflections. Correct upside-down scans: Scanned documents and photos sometimes load in the wrong orientation — a vertical flip fixes them instantly. Iron-on transfers: Heat transfer designs need to be horizontally flipped before printing so the text reads correctly when applied. Design symmetry: Create symmetrical compositions by flipping and aligning mirrored versions of the same image. Adjust photo direction: Make a person or object face the opposite direction in a layout for better visual flow.  Related Tools  Rotate Image Image Cropper Image Resizer Image Converter How to Flip Images Online — Full Guide       Image Flipper   Frequently Asked Questions        01 How do I flip an image online for free?          Upload your image to ToolBox Image Flipper, click "Flip Horizontal" to mirror left-to-right or "Flip Vertical" to turn the image upside down. Toggle both for combined effects. Preview the result in real time and download as PNG. No sign-up, no uploads — everything runs in your browser.       02 What is the difference between horizontal and vertical flip?          A horizontal flip mirrors the image left-to-right (like a mirror reflection) — text becomes reversed, and left and right swap sides. A vertical flip turns the image upside-down, reversing top and bottom. You can apply both at once to rotate the image 180 degrees. Flipping is different from rotating: rotation turns the image around a center point, while flipping reverses the pixel order along an axis.       03 Does flipping an image reduce quality?          No. Flipping is a completely lossless operation. It simply repositions pixels by reversing their order along an axis. No interpolation, resampling, or compression is applied. The flipped image retains 100% of the original sharpness, color, and detail.       04 What image formats are supported for flipping?          You can upload JPEG, PNG, WebP, AVIF, GIF, and BMP images. The flipped result is downloadable as PNG to preserve full quality including transparency. All processing happens locally in your browser — no uploads.       05 Is my image uploaded to a server during flipping?          No. All flipping happens locally in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       06 Why would I need to flip an image?          Common reasons include correcting selfies taken with front-facing cameras (which save a mirrored preview), creating mirror effects for design projects, fixing scanned documents that loaded upside down, reversing text for iron-on transfers, and adjusting image direction for layout compositions. Flipping is also used to create symmetrical patterns and water reflection effects.         Related Tools   More Image Tools      Rotate Image Rotate and flip images   Image Cropper Crop images with preset ratios   Image Resizer Resize images for any platform   Image Converter Convert between image formats         


          ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
© 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit                "
    18 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
       - unexpected value "  Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                        Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF, GIF    Übersprungen        Original          Vorschau         Einstellungen      Flip Controls    Flip Horizontal    Flip Vertical           Result     Download           Home  Image Tools  Image Flipper       Mirror Selfies and Flip Photos Without Uploading — Browser-Based Privacy-First Image Flipper 
ToolBox Image Image Flipper is a free online tool that lets you flip images horizontally or vertically
directly in your browser. Mirror selfies left-to-right, turn photos upside down, or apply both flips for a 180° rotation effect.
          No uploads, no sign-up, no watermarks — all processing happens locally on your device using the Canvas API.
 
Unlike desktop software like Photoshop or GIMP that require installation and have a steep learning curve, ToolBox Image Flipper
          provides one-click horizontal and vertical flip controls with instant preview. Use it to fix mirrored front-camera selfies, create
          reflection effects for creative projects, correct upside-down scans, or prepare images for iron-on transfers. The tool preserves
          100% of the original image quality since flipping is a lossless pixel operation.
 Why Use This Free Online Image Flipper?  No installation: Works in any modern browser — Chrome, Firefox, Safari, and Edge. No downloads, no setup. 100% local: All flipping happens locally on your device. Your images are never uploaded to a server. Lossless quality: Flipping is a lossless operation — the flipped image retains full sharpness, color, and detail. Instant preview: See the result immediately as you toggle between horizontal, vertical, or both flip directions. Export as PNG: Download as high-quality PNG with transparency preserved for logos and graphics.  How to Flip an Image Online  Upload your image — Drag and drop or click to select a JPEG, PNG, WebP, AVIF, GIF, or BMP file. Click Flip Horizontal — Mirror the image left-to-right to correct selfies or create a reflection effect. Click Flip Vertical — Turn the image upside down for creative compositions or water reflection effects. Toggle both — Apply horizontal and vertical flips together for a combined 180° mirror effect. Download your result — Preview the flipped image and download as PNG with full quality preservation.  Common Use Cases for Image Flipping  Fix mirrored selfies: Front-facing cameras often save the mirrored preview. A horizontal flip corrects the image to how others see you. Create reflection effects: Flip an image vertically and combine with the original in a photo editor to create realistic water reflections. Correct upside-down scans: Scanned documents and photos sometimes load in the wrong orientation — a vertical flip fixes them instantly. Iron-on transfers: Heat transfer designs need to be horizontally flipped before printing so the text reads correctly when applied. Design symmetry: Create symmetrical compositions by flipping and aligning mirrored versions of the same image. Adjust photo direction: Make a person or object face the opposite direction in a layout for better visual flow.  Related Tools  Rotate Image Image Cropper Image Resizer Image Converter How to Flip Images Online — Full Guide       Image Flipper   Frequently Asked Questions        01 How do I flip an image online for free?          Upload your image to ToolBox Image Flipper, click "Flip Horizontal" to mirror left-to-right or "Flip Vertical" to turn the image upside down. Toggle both for combined effects. Preview the result in real time and download as PNG. No sign-up, no uploads — everything runs in your browser.       02 What is the difference between horizontal and vertical flip?          A horizontal flip mirrors the image left-to-right (like a mirror reflection) — text becomes reversed, and left and right swap sides. A vertical flip turns the image upside-down, reversing top and bottom. You can apply both at once to rotate the image 180 degrees. Flipping is different from rotating: rotation turns the image around a center point, while flipping reverses the pixel order along an axis.       03 Does flipping an image reduce quality?          No. Flipping is a completely lossless operation. It simply repositions pixels by reversing their order along an axis. No interpolation, resampling, or compression is applied. The flipped image retains 100% of the original sharpness, color, and detail.       04 What image formats are supported for flipping?          You can upload JPEG, PNG, WebP, AVIF, GIF, and BMP images. The flipped result is downloadable as PNG to preserve full quality including transparency. All processing happens locally in your browser — no uploads.       05 Is my image uploaded to a server during flipping?          No. All flipping happens locally in your browser using the HTML5 Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       06 Why would I need to flip an image?          Common reasons include correcting selfies taken with front-facing cameras (which save a mirrored preview), creating mirror effects for design projects, fixing scanned documents that loaded upside down, reversing text for iron-on transfers, and adjusting image direction for layout compositions. Flipping is also used to create symmetrical patterns and water reflection effects.         Related Tools   More Image Tools      Rotate Image Rotate and flip images   Image Cropper Crop images with preset ratios   Image Resizer Resize images for any platform   Image Converter Convert between image formats         


          ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
© 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit       CancelReport AdViolentDisturbingOffensiveVulgarAd was closedKate texted you. Click to see!CancelReport AdViolentDisturbingOffensiveVulgarAd was closedFootball Matches: Live StreamingCancelReport AdViolentDisturbingOffensiveVulgarAd was closedCheck out this sexy game.CancelReport AdViolentDisturbingOffensiveVulgarAd was closed$0.40 bet. Max win. Spin now         "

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
    - group "Flip Controls":
      - text: Flip Controls
      - button "Flip Horizontal":
        - img
        - text: Flip Horizontal
      - button "Flip Vertical":
        - img
        - text: Flip Vertical
    - paragraph
  - navigation "Breadcrumb":
    - list:
      - listitem:
        - link "Home":
          - /url: /de/
      - listitem:
        - text: /
        - link "Image Tools":
          - /url: /de/image-tools/
      - listitem: / Image Flipper
  - heading "Mirror Selfies and Flip Photos Without Uploading — Browser-Based Privacy-First Image Flipper" [level=2]
  - paragraph:
    - text: ToolBox Image
    - strong: Image Flipper
    - text: is a free online tool that lets you
    - strong: flip images horizontally or vertically
    - text: directly in your browser. Mirror selfies left-to-right, turn photos upside down, or apply both flips for a 180° rotation effect. No uploads, no sign-up, no watermarks — all processing happens locally on your device using the Canvas API.
  - paragraph: Unlike desktop software like Photoshop or GIMP that require installation and have a steep learning curve, ToolBox Image Flipper provides one-click horizontal and vertical flip controls with instant preview. Use it to fix mirrored front-camera selfies, create reflection effects for creative projects, correct upside-down scans, or prepare images for iron-on transfers. The tool preserves 100% of the original image quality since flipping is a lossless pixel operation.
  - heading "Why Use This Free Online Image Flipper?" [level=3]
  - list:
    - listitem:
      - strong: "No installation:"
      - text: Works in any modern browser — Chrome, Firefox, Safari, and Edge. No downloads, no setup.
    - listitem:
      - strong: "100% local:"
      - text: All flipping happens locally on your device. Your images are never uploaded to a server.
    - listitem:
      - strong: "Lossless quality:"
      - text: Flipping is a lossless operation — the flipped image retains full sharpness, color, and detail.
    - listitem:
      - strong: "Instant preview:"
      - text: See the result immediately as you toggle between horizontal, vertical, or both flip directions.
    - listitem:
      - strong: "Export as PNG:"
      - text: Download as high-quality PNG with transparency preserved for logos and graphics.
  - heading "How to Flip an Image Online" [level=3]
  - list:
    - listitem:
      - strong: Upload your image
      - text: — Drag and drop or click to select a JPEG, PNG, WebP, AVIF, GIF, or BMP file.
    - listitem:
      - strong: Click Flip Horizontal
      - text: — Mirror the image left-to-right to correct selfies or create a reflection effect.
    - listitem:
      - strong: Click Flip Vertical
      - text: — Turn the image upside down for creative compositions or water reflection effects.
    - listitem:
      - strong: Toggle both
      - text: — Apply horizontal and vertical flips together for a combined 180° mirror effect.
    - listitem:
      - strong: Download your result
      - text: — Preview the flipped image and download as PNG with full quality preservation.
  - heading "Common Use Cases for Image Flipping" [level=3]
  - list:
    - listitem:
      - strong: "Fix mirrored selfies:"
      - text: Front-facing cameras often save the mirrored preview. A horizontal flip corrects the image to how others see you.
    - listitem:
      - strong: "Create reflection effects:"
      - text: Flip an image vertically and combine with the original in a photo editor to create realistic water reflections.
    - listitem:
      - strong: "Correct upside-down scans:"
      - text: Scanned documents and photos sometimes load in the wrong orientation — a vertical flip fixes them instantly.
    - listitem:
      - strong: "Iron-on transfers:"
      - text: Heat transfer designs need to be horizontally flipped before printing so the text reads correctly when applied.
    - listitem:
      - strong: "Design symmetry:"
      - text: Create symmetrical compositions by flipping and aligning mirrored versions of the same image.
    - listitem:
      - strong: "Adjust photo direction:"
      - text: Make a person or object face the opposite direction in a layout for better visual flow.
  - heading "Related Tools" [level=3]
  - navigation:
    - link "Rotate Image":
      - /url: /de/tools/rotator/
    - link "Image Cropper":
      - /url: /de/tools/cropper/
    - link "Image Resizer":
      - /url: /de/tools/resizer/
    - link "Image Converter":
      - /url: /de/tools/converter/
    - link "How to Flip Images Online — Full Guide":
      - /url: /de/blog/how-to-flip-images-online/
  - paragraph: Image Flipper
  - heading "Frequently Asked Questions" [level=2]
  - list:
    - listitem:
      - group: How do I flip an image online for free?
    - listitem:
      - group: What is the difference between horizontal and vertical flip?
    - listitem:
      - group: Does flipping an image reduce quality?
    - listitem:
      - group: What image formats are supported for flipping?
    - listitem:
      - group: Is my image uploaded to a server during flipping?
    - listitem:
      - group: Why would I need to flip an image?
  - complementary:
    - paragraph: Related Tools
    - heading "More Image Tools" [level=2]
    - link "Rotate Image Rotate and flip images":
      - /url: /de/tools/rotator/
      - strong: Rotate Image
      - text: Rotate and flip images
    - link "Image Cropper Crop images with preset ratios":
      - /url: /de/tools/cropper/
      - strong: Image Cropper
      - text: Crop images with preset ratios
    - link "Image Resizer Resize images for any platform":
      - /url: /de/tools/resizer/
      - strong: Image Resizer
      - text: Resize images for any platform
    - link "Image Converter Convert between image formats":
      - /url: /de/tools/converter/
      - strong: Image Converter
      - text: Convert between image formats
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
        - /url: /de/tools/rotator/
    - listitem:
      - link "Format Converter":
        - /url: /de/tools/converter/
    - listitem:
      - link "Image Resizer":
        - /url: /de/tools/resizer/
    - listitem:
      - link "Image Cropper":
        - /url: /de/tools/cropper/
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
- link:
  - /url: //
- text: Kate texted you. Click to see!
- link:
  - /url: //
- text: "Football Matches: Live Streaming"
- link:
  - /url: //
- text: Check out this sexy game.
- link:
  - /url: //
- text: $0.40 bet. Max win. Spin now
- region "Notifications"
```

# Test source

```ts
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
  170 |       await page.goto(url, { waitUntil: 'load' });
  171 | 
  172 |       for (const text of present) {
> 173 |         await expect(page.locator('body')).toContainText(text, { timeout: 10000 });
      |                                            ^ Error: expect(locator).toContainText(expected) failed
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