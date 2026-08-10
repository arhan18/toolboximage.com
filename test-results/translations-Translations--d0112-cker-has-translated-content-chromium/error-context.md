# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /de/tools/image-dimension-checker/ has translated content
- Location: e2e/translations.spec.ts:169:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  -  1
+ Received string     + 17

- Abmessungen
+   Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                Lade ein Bild hoch, um sofort seine Pixelmaße, Seitenverhältnis, Ausrichtung, Dateiinfo und Auflösungsklasse zu sehen           Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF, GIF, BMP, TIFF, SVG+XML, HEIC    Übersprungen                  Maße —         Dateigröße —      Dateityp —      Seitenverhältnis —      Ausrichtung —      Megapixel —      Auflösung —    Vergleich der Auflösungsstandards     Standard Maße Verhältnis Übereinstimmung          Löschen           Home  Image Tools  Image Dimension Checker — Check Image Size &amp; Resolution Online Free       Image Dimension Checker — Check Image Size, Resolution & Aspect Ratio Online Free 
+ ToolBox Image Image Dimension Checker is a free online tool for checking image dimensions,
+           resolution, and properties instantly in your browser. Upload any image to see its exact pixel
+           width and height, file size, aspect ratio, orientation, megapixels, and resolution class. Compare your
+           image against 18 standard display resolutions — from QQVGA to 8K UHD — to understand its quality
+           tier.
+  
+ Whether you are a web developer verifying image dimensions for responsive layouts,
+           a photographer checking resolution before printing, a designer ensuring
+           images meet platform requirements, or a content creator preparing social media assets,
+           this image size checker gives you all the information you need in one place. All processing
+           happens locally in your browser — your images never leave your device.
+  How to Check Image Dimensions Online  Upload your image — Click the upload area or drag and drop any image file. The tool supports all common formats including JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC. View image details — Instantly see the width and height in pixels, file size, file type, simplified aspect ratio, orientation (landscape/portrait/square), and megapixel count. Check resolution class — The tool automatically classifies your image as Thumbnail, SD, HD, Full HD, 4K, or 8K based on its pixel dimensions. Compare with standards — Review the 18-row resolution standard table to see which display standard your image matches or is closest to.  Features  Instant dimension detection — Upload any image and see width, height, and file size in milliseconds using the browser's native Image API. Automatic aspect ratio calculation — The simplified ratio (e.g., 16:9, 4:3, 1:1) is calculated automatically with the greatest common divisor algorithm. Orientation detection — Automatically detects landscape, portrait, or square orientation from the width-to-height relationship. Resolution classification — Images are classified into quality tiers: Thumbnail, SD, HD, Full HD, 4K UHD, and 8K UHD based on pixel count. Standard resolution comparison — Compare against 18 known display standards from QQVGA (160×120) to 8K UHD (7680×4320) with exact-match highlighting. Image preview — See a real preview of your uploaded image within the tool. Copy dimensions — One-click copy of the pixel dimensions to your clipboard. Megapixel count — See the total pixel count formatted as megapixels for easy understanding. 100% local processing — Everything runs in your browser. No uploads, no servers, no data collection.  Why Use ToolBox Image Dimension Checker?  100% Free: No sign-up, no paywall, no usage limits. Check unlimited images. 100% Private: Your images never leave your browser. No server processing, no data storage, no tracking. All Formats Supported: Works with JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC — any format your browser can render. Detailed Information: More than just dimension — get aspect ratio, orientation, megapixels, resolution class, and standard comparison in one place. Instant Results: No waiting for uploads. The tool reads dimensions from the file instantly using browser-native APIs. Works Everywhere: Fully responsive across desktop, tablet, and mobile devices.  Common Use Cases  Web development: Verify image dimensions before adding them to responsive layouts. Ensure images match CSS breakpoints and srcset requirements. Social media content: Check if your images meet platform-specific dimension requirements for Instagram, Facebook, Twitter, LinkedIn, and YouTube. Print preparation: Verify image resolution before sending to print. Images below 300 DPI equivalent (typically Full HD+) may appear pixelated in print. Photography: Quickly check camera output dimensions, aspect ratios, and megapixel counts to organize and categorize your photo library. Quality control: Ensure all images in a batch, gallery, or upload have consistent dimensions and aspect ratios before publishing. Design workflow: Check exported asset dimensions from design tools like Figma, Photoshop, or Sketch to confirm they match specifications.  Understanding Image Resolution Standards The tool compares your image against these common display standards to help you understand its resolution class:  StandardDimensionsAspect RatioTypical Use  QQVGA160×1204:3Very small thumbnails QVGA320×2404:3Mobile phone screens (early) VGA640×4804:3Legacy displays, thumbnails SVGA800×6004:3Older monitors XGA1024×7684:3Standard monitors, presentations HD1280×72016:9720p video, entry-level HD Full HD1920×108016:91080p video, modern displays QHD2560×144016:91440p monitors, high-end phones 4K UHD3840×216016:94K TVs and monitors 8K UHD7680×432016:9Ultra-high resolution displays   Images below 480×320 pixels are considered thumbnail resolution and are suitable for icons, small previews, and mobile app graphics. HD (1280×720) is the minimum for modern web use. Full HD (1920×1080) is recommended for most website content and social media. 4K and above are ideal for print, high-end displays, and professional photography.  Metadata Viewer Aspect Ratio Calculator Color Picker Image Resizer All Image Tools       Image Dimension Checker   Frequently Asked Questions        01 How do I check the dimensions of an image?          Upload the image to our free Image Dimension Checker tool. It instantly reads the pixel width and height using the browser's native Image API. You will see the exact dimensions in pixels (e.g., 1920 × 1080), file size, aspect ratio, orientation, megapixels, and resolution class — all without uploading your image to any server.       02 What image formats are supported?          The Image Dimension Checker supports all formats the browser can render: JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC. Simply upload any image file and the tool reads the dimensions using the browser's built-in image decoding.       03 Is my image uploaded to a server?          No. Everything is processed locally in your browser using the HTML5 File API and Image API. Your image never leaves your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests.       04 What is a resolution class?          Based on the total pixel count and dimensions, the tool classifies your image into a resolution category: Thumbnail (under 0.15 MP), SD (Standard Definition), HD (720p+), Full HD (1080p+), 4K UHD, or 8K UHD. This helps you understand the quality and usability of your image for different purposes like printing, web display, or social media.       05 How does the standard resolution comparison work?          The tool compares your image against 18 common display standards — from QQVGA (160×120) all the way up to 8K UHD (7680×4320). When your image matches a known standard exactly, that row is highlighted. If there is no exact match, the tool identifies the closest standard by pixel count, making it easy to understand what resolution tier your image belongs to.       06 Can I check multiple images at once?          Currently, the tool processes one image at a time. Upload a new image to replace the previous one, or use the Clear button to reset and upload a different image.       07 What does the aspect ratio tell me?          The aspect ratio is the proportional relationship between width and height (e.g., 16:9, 4:3, 1:1). It helps you understand how your image will look on different screens and whether it matches standard display formats. Our tool automatically calculates and displays the simplified ratio along with the orientation (landscape, portrait, or square).       08 Can I use this tool on mobile?          Yes. The Image Dimension Checker is fully responsive and works on any device with a modern browser including smartphones, tablets, and desktops.         Related Tools   More Image Tools      Metadata Viewer View and strip EXIF metadata   Aspect Ratio Calculator Calculate aspect ratios instantly   Color Picker Pick colors from any image   Image Resizer Resize images for any platform         
+
+
+           ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
+ © 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit       CancelReport AdViolentDisturbingOffensiveVulgarAd was closedLust Goddess: Play now for free!CancelReport AdViolentDisturbingOffensiveVulgarAd was closedThe Matrix 4: Stream or DownloadCancelReport AdViolentDisturbingOffensiveVulgarAd was closedReal girls. No fake pics. Promise!CancelReport AdViolentDisturbingOffensiveVulgarAd was closedReal women. Real photos. Real chats!         

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    4 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
      - unexpected value "  Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                Lade ein Bild hoch, um sofort seine Pixelmaße, Seitenverhältnis, Ausrichtung, Dateiinfo und Auflösungsklasse zu sehen           Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF, GIF, BMP, TIFF, SVG+XML, HEIC    Übersprungen                  Maße —         Dateigröße —      Dateityp —      Seitenverhältnis —      Ausrichtung —      Megapixel —      Auflösung —    Vergleich der Auflösungsstandards     Standard Maße Verhältnis Übereinstimmung          Löschen           Home  Image Tools  Image Dimension Checker — Check Image Size &amp; Resolution Online Free       Image Dimension Checker — Check Image Size, Resolution & Aspect Ratio Online Free 
ToolBox Image Image Dimension Checker is a free online tool for checking image dimensions,
          resolution, and properties instantly in your browser. Upload any image to see its exact pixel
          width and height, file size, aspect ratio, orientation, megapixels, and resolution class. Compare your
          image against 18 standard display resolutions — from QQVGA to 8K UHD — to understand its quality
          tier.
 
Whether you are a web developer verifying image dimensions for responsive layouts,
          a photographer checking resolution before printing, a designer ensuring
          images meet platform requirements, or a content creator preparing social media assets,
          this image size checker gives you all the information you need in one place. All processing
          happens locally in your browser — your images never leave your device.
 How to Check Image Dimensions Online  Upload your image — Click the upload area or drag and drop any image file. The tool supports all common formats including JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC. View image details — Instantly see the width and height in pixels, file size, file type, simplified aspect ratio, orientation (landscape/portrait/square), and megapixel count. Check resolution class — The tool automatically classifies your image as Thumbnail, SD, HD, Full HD, 4K, or 8K based on its pixel dimensions. Compare with standards — Review the 18-row resolution standard table to see which display standard your image matches or is closest to.  Features  Instant dimension detection — Upload any image and see width, height, and file size in milliseconds using the browser's native Image API. Automatic aspect ratio calculation — The simplified ratio (e.g., 16:9, 4:3, 1:1) is calculated automatically with the greatest common divisor algorithm. Orientation detection — Automatically detects landscape, portrait, or square orientation from the width-to-height relationship. Resolution classification — Images are classified into quality tiers: Thumbnail, SD, HD, Full HD, 4K UHD, and 8K UHD based on pixel count. Standard resolution comparison — Compare against 18 known display standards from QQVGA (160×120) to 8K UHD (7680×4320) with exact-match highlighting. Image preview — See a real preview of your uploaded image within the tool. Copy dimensions — One-click copy of the pixel dimensions to your clipboard. Megapixel count — See the total pixel count formatted as megapixels for easy understanding. 100% local processing — Everything runs in your browser. No uploads, no servers, no data collection.  Why Use ToolBox Image Dimension Checker?  100% Free: No sign-up, no paywall, no usage limits. Check unlimited images. 100% Private: Your images never leave your browser. No server processing, no data storage, no tracking. All Formats Supported: Works with JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC — any format your browser can render. Detailed Information: More than just dimension — get aspect ratio, orientation, megapixels, resolution class, and standard comparison in one place. Instant Results: No waiting for uploads. The tool reads dimensions from the file instantly using browser-native APIs. Works Everywhere: Fully responsive across desktop, tablet, and mobile devices.  Common Use Cases  Web development: Verify image dimensions before adding them to responsive layouts. Ensure images match CSS breakpoints and srcset requirements. Social media content: Check if your images meet platform-specific dimension requirements for Instagram, Facebook, Twitter, LinkedIn, and YouTube. Print preparation: Verify image resolution before sending to print. Images below 300 DPI equivalent (typically Full HD+) may appear pixelated in print. Photography: Quickly check camera output dimensions, aspect ratios, and megapixel counts to organize and categorize your photo library. Quality control: Ensure all images in a batch, gallery, or upload have consistent dimensions and aspect ratios before publishing. Design workflow: Check exported asset dimensions from design tools like Figma, Photoshop, or Sketch to confirm they match specifications.  Understanding Image Resolution Standards The tool compares your image against these common display standards to help you understand its resolution class:  StandardDimensionsAspect RatioTypical Use  QQVGA160×1204:3Very small thumbnails QVGA320×2404:3Mobile phone screens (early) VGA640×4804:3Legacy displays, thumbnails SVGA800×6004:3Older monitors XGA1024×7684:3Standard monitors, presentations HD1280×72016:9720p video, entry-level HD Full HD1920×108016:91080p video, modern displays QHD2560×144016:91440p monitors, high-end phones 4K UHD3840×216016:94K TVs and monitors 8K UHD7680×432016:9Ultra-high resolution displays   Images below 480×320 pixels are considered thumbnail resolution and are suitable for icons, small previews, and mobile app graphics. HD (1280×720) is the minimum for modern web use. Full HD (1920×1080) is recommended for most website content and social media. 4K and above are ideal for print, high-end displays, and professional photography.  Metadata Viewer Aspect Ratio Calculator Color Picker Image Resizer All Image Tools       Image Dimension Checker   Frequently Asked Questions        01 How do I check the dimensions of an image?          Upload the image to our free Image Dimension Checker tool. It instantly reads the pixel width and height using the browser's native Image API. You will see the exact dimensions in pixels (e.g., 1920 × 1080), file size, aspect ratio, orientation, megapixels, and resolution class — all without uploading your image to any server.       02 What image formats are supported?          The Image Dimension Checker supports all formats the browser can render: JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC. Simply upload any image file and the tool reads the dimensions using the browser's built-in image decoding.       03 Is my image uploaded to a server?          No. Everything is processed locally in your browser using the HTML5 File API and Image API. Your image never leaves your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests.       04 What is a resolution class?          Based on the total pixel count and dimensions, the tool classifies your image into a resolution category: Thumbnail (under 0.15 MP), SD (Standard Definition), HD (720p+), Full HD (1080p+), 4K UHD, or 8K UHD. This helps you understand the quality and usability of your image for different purposes like printing, web display, or social media.       05 How does the standard resolution comparison work?          The tool compares your image against 18 common display standards — from QQVGA (160×120) all the way up to 8K UHD (7680×4320). When your image matches a known standard exactly, that row is highlighted. If there is no exact match, the tool identifies the closest standard by pixel count, making it easy to understand what resolution tier your image belongs to.       06 Can I check multiple images at once?          Currently, the tool processes one image at a time. Upload a new image to replace the previous one, or use the Clear button to reset and upload a different image.       07 What does the aspect ratio tell me?          The aspect ratio is the proportional relationship between width and height (e.g., 16:9, 4:3, 1:1). It helps you understand how your image will look on different screens and whether it matches standard display formats. Our tool automatically calculates and displays the simplified ratio along with the orientation (landscape, portrait, or square).       08 Can I use this tool on mobile?          Yes. The Image Dimension Checker is fully responsive and works on any device with a modern browser including smartphones, tablets, and desktops.         Related Tools   More Image Tools      Metadata Viewer View and strip EXIF metadata   Aspect Ratio Calculator Calculate aspect ratios instantly   Color Picker Pick colors from any image   Image Resizer Resize images for any platform         


          ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
© 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit                "
    18 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
       - unexpected value "  Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                Lade ein Bild hoch, um sofort seine Pixelmaße, Seitenverhältnis, Ausrichtung, Dateiinfo und Auflösungsklasse zu sehen           Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen  Dateien durchsuchen · Aus Zwischenablage einfügen  JPEG, PNG, WEBP, AVIF, GIF, BMP, TIFF, SVG+XML, HEIC    Übersprungen                  Maße —         Dateigröße —      Dateityp —      Seitenverhältnis —      Ausrichtung —      Megapixel —      Auflösung —    Vergleich der Auflösungsstandards     Standard Maße Verhältnis Übereinstimmung          Löschen           Home  Image Tools  Image Dimension Checker — Check Image Size &amp; Resolution Online Free       Image Dimension Checker — Check Image Size, Resolution & Aspect Ratio Online Free 
ToolBox Image Image Dimension Checker is a free online tool for checking image dimensions,
          resolution, and properties instantly in your browser. Upload any image to see its exact pixel
          width and height, file size, aspect ratio, orientation, megapixels, and resolution class. Compare your
          image against 18 standard display resolutions — from QQVGA to 8K UHD — to understand its quality
          tier.
 
Whether you are a web developer verifying image dimensions for responsive layouts,
          a photographer checking resolution before printing, a designer ensuring
          images meet platform requirements, or a content creator preparing social media assets,
          this image size checker gives you all the information you need in one place. All processing
          happens locally in your browser — your images never leave your device.
 How to Check Image Dimensions Online  Upload your image — Click the upload area or drag and drop any image file. The tool supports all common formats including JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC. View image details — Instantly see the width and height in pixels, file size, file type, simplified aspect ratio, orientation (landscape/portrait/square), and megapixel count. Check resolution class — The tool automatically classifies your image as Thumbnail, SD, HD, Full HD, 4K, or 8K based on its pixel dimensions. Compare with standards — Review the 18-row resolution standard table to see which display standard your image matches or is closest to.  Features  Instant dimension detection — Upload any image and see width, height, and file size in milliseconds using the browser's native Image API. Automatic aspect ratio calculation — The simplified ratio (e.g., 16:9, 4:3, 1:1) is calculated automatically with the greatest common divisor algorithm. Orientation detection — Automatically detects landscape, portrait, or square orientation from the width-to-height relationship. Resolution classification — Images are classified into quality tiers: Thumbnail, SD, HD, Full HD, 4K UHD, and 8K UHD based on pixel count. Standard resolution comparison — Compare against 18 known display standards from QQVGA (160×120) to 8K UHD (7680×4320) with exact-match highlighting. Image preview — See a real preview of your uploaded image within the tool. Copy dimensions — One-click copy of the pixel dimensions to your clipboard. Megapixel count — See the total pixel count formatted as megapixels for easy understanding. 100% local processing — Everything runs in your browser. No uploads, no servers, no data collection.  Why Use ToolBox Image Dimension Checker?  100% Free: No sign-up, no paywall, no usage limits. Check unlimited images. 100% Private: Your images never leave your browser. No server processing, no data storage, no tracking. All Formats Supported: Works with JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC — any format your browser can render. Detailed Information: More than just dimension — get aspect ratio, orientation, megapixels, resolution class, and standard comparison in one place. Instant Results: No waiting for uploads. The tool reads dimensions from the file instantly using browser-native APIs. Works Everywhere: Fully responsive across desktop, tablet, and mobile devices.  Common Use Cases  Web development: Verify image dimensions before adding them to responsive layouts. Ensure images match CSS breakpoints and srcset requirements. Social media content: Check if your images meet platform-specific dimension requirements for Instagram, Facebook, Twitter, LinkedIn, and YouTube. Print preparation: Verify image resolution before sending to print. Images below 300 DPI equivalent (typically Full HD+) may appear pixelated in print. Photography: Quickly check camera output dimensions, aspect ratios, and megapixel counts to organize and categorize your photo library. Quality control: Ensure all images in a batch, gallery, or upload have consistent dimensions and aspect ratios before publishing. Design workflow: Check exported asset dimensions from design tools like Figma, Photoshop, or Sketch to confirm they match specifications.  Understanding Image Resolution Standards The tool compares your image against these common display standards to help you understand its resolution class:  StandardDimensionsAspect RatioTypical Use  QQVGA160×1204:3Very small thumbnails QVGA320×2404:3Mobile phone screens (early) VGA640×4804:3Legacy displays, thumbnails SVGA800×6004:3Older monitors XGA1024×7684:3Standard monitors, presentations HD1280×72016:9720p video, entry-level HD Full HD1920×108016:91080p video, modern displays QHD2560×144016:91440p monitors, high-end phones 4K UHD3840×216016:94K TVs and monitors 8K UHD7680×432016:9Ultra-high resolution displays   Images below 480×320 pixels are considered thumbnail resolution and are suitable for icons, small previews, and mobile app graphics. HD (1280×720) is the minimum for modern web use. Full HD (1920×1080) is recommended for most website content and social media. 4K and above are ideal for print, high-end displays, and professional photography.  Metadata Viewer Aspect Ratio Calculator Color Picker Image Resizer All Image Tools       Image Dimension Checker   Frequently Asked Questions        01 How do I check the dimensions of an image?          Upload the image to our free Image Dimension Checker tool. It instantly reads the pixel width and height using the browser's native Image API. You will see the exact dimensions in pixels (e.g., 1920 × 1080), file size, aspect ratio, orientation, megapixels, and resolution class — all without uploading your image to any server.       02 What image formats are supported?          The Image Dimension Checker supports all formats the browser can render: JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC. Simply upload any image file and the tool reads the dimensions using the browser's built-in image decoding.       03 Is my image uploaded to a server?          No. Everything is processed locally in your browser using the HTML5 File API and Image API. Your image never leaves your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests.       04 What is a resolution class?          Based on the total pixel count and dimensions, the tool classifies your image into a resolution category: Thumbnail (under 0.15 MP), SD (Standard Definition), HD (720p+), Full HD (1080p+), 4K UHD, or 8K UHD. This helps you understand the quality and usability of your image for different purposes like printing, web display, or social media.       05 How does the standard resolution comparison work?          The tool compares your image against 18 common display standards — from QQVGA (160×120) all the way up to 8K UHD (7680×4320). When your image matches a known standard exactly, that row is highlighted. If there is no exact match, the tool identifies the closest standard by pixel count, making it easy to understand what resolution tier your image belongs to.       06 Can I check multiple images at once?          Currently, the tool processes one image at a time. Upload a new image to replace the previous one, or use the Clear button to reset and upload a different image.       07 What does the aspect ratio tell me?          The aspect ratio is the proportional relationship between width and height (e.g., 16:9, 4:3, 1:1). It helps you understand how your image will look on different screens and whether it matches standard display formats. Our tool automatically calculates and displays the simplified ratio along with the orientation (landscape, portrait, or square).       08 Can I use this tool on mobile?          Yes. The Image Dimension Checker is fully responsive and works on any device with a modern browser including smartphones, tablets, and desktops.         Related Tools   More Image Tools      Metadata Viewer View and strip EXIF metadata   Aspect Ratio Calculator Calculate aspect ratios instantly   Color Picker Pick colors from any image   Image Resizer Resize images for any platform         


          ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
© 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit       CancelReport AdViolentDisturbingOffensiveVulgarAd was closedLust Goddess: Play now for free!CancelReport AdViolentDisturbingOffensiveVulgarAd was closedThe Matrix 4: Stream or DownloadCancelReport AdViolentDisturbingOffensiveVulgarAd was closedReal girls. No fake pics. Promise!CancelReport AdViolentDisturbingOffensiveVulgarAd was closedReal women. Real photos. Real chats!         "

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
  - paragraph: Lade ein Bild hoch, um sofort seine Pixelmaße, Seitenverhältnis, Ausrichtung, Dateiinfo und Auflösungsklasse zu sehen
  - region "Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen":
    - button "Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen":
      - paragraph: Ziehen Sie Bilder an eine beliebige Stelle auf dieser Seite oder klicken Sie zum Durchsuchen
      - paragraph:
        - button "Dateien durchsuchen"
        - text: ·
        - button "Aus Zwischenablage einfügen"
      - paragraph: JPEG, PNG, WEBP, AVIF, GIF, BMP, TIFF, SVG+XML, HEIC
  - navigation "Breadcrumb":
    - list:
      - listitem:
        - link "Home":
          - /url: /de/
      - listitem:
        - text: /
        - link "Image Tools":
          - /url: /de/image-tools/
      - listitem: / Image Dimension Checker — Check Image Size &amp; Resolution Online Free
  - heading "Image Dimension Checker — Check Image Size, Resolution & Aspect Ratio Online Free" [level=2]
  - paragraph:
    - text: ToolBox Image
    - strong: Image Dimension Checker
    - text: is a free online tool for
    - strong: checking image dimensions, resolution, and properties
    - text: instantly in your browser. Upload any image to see its
    - strong: exact pixel width and height
    - text: ", file size, aspect ratio, orientation, megapixels, and resolution class. Compare your image against"
    - strong: 18 standard display resolutions
    - text: — from QQVGA to 8K UHD — to understand its quality tier.
  - paragraph:
    - text: Whether you are a
    - strong: web developer
    - text: verifying image dimensions for responsive layouts, a
    - strong: photographer
    - text: checking resolution before printing, a
    - strong: designer
    - text: ensuring images meet platform requirements, or a
    - strong: content creator
    - text: preparing social media assets, this
    - strong: image size checker
    - text: gives you all the information you need in one place. All processing happens locally in your browser — your images never leave your device.
  - heading "How to Check Image Dimensions Online" [level=3]
  - list:
    - listitem:
      - strong: Upload your image
      - text: — Click the upload area or drag and drop any image file. The tool supports all common formats including JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC.
    - listitem:
      - strong: View image details
      - text: — Instantly see the width and height in pixels, file size, file type, simplified aspect ratio, orientation (landscape/portrait/square), and megapixel count.
    - listitem:
      - strong: Check resolution class
      - text: — The tool automatically classifies your image as Thumbnail, SD, HD, Full HD, 4K, or 8K based on its pixel dimensions.
    - listitem:
      - strong: Compare with standards
      - text: — Review the 18-row resolution standard table to see which display standard your image matches or is closest to.
  - heading "Features" [level=3]
  - list:
    - listitem:
      - strong: Instant dimension detection
      - text: — Upload any image and see width, height, and file size in milliseconds using the browser's native Image API.
    - listitem:
      - strong: Automatic aspect ratio calculation
      - text: — The simplified ratio (e.g., 16:9, 4:3, 1:1) is calculated automatically with the greatest common divisor algorithm.
    - listitem:
      - strong: Orientation detection
      - text: — Automatically detects landscape, portrait, or square orientation from the width-to-height relationship.
    - listitem:
      - strong: Resolution classification
      - text: "— Images are classified into quality tiers: Thumbnail, SD, HD, Full HD, 4K UHD, and 8K UHD based on pixel count."
    - listitem:
      - strong: Standard resolution comparison
      - text: — Compare against 18 known display standards from QQVGA (160×120) to 8K UHD (7680×4320) with exact-match highlighting.
    - listitem:
      - strong: Image preview
      - text: — See a real preview of your uploaded image within the tool.
    - listitem:
      - strong: Copy dimensions
      - text: — One-click copy of the pixel dimensions to your clipboard.
    - listitem:
      - strong: Megapixel count
      - text: — See the total pixel count formatted as megapixels for easy understanding.
    - listitem:
      - strong: 100% local processing
      - text: — Everything runs in your browser. No uploads, no servers, no data collection.
  - heading "Why Use ToolBox Image Dimension Checker?" [level=3]
  - list:
    - listitem:
      - strong: "100% Free:"
      - text: No sign-up, no paywall, no usage limits. Check unlimited images.
    - listitem:
      - strong: "100% Private:"
      - text: Your images never leave your browser. No server processing, no data storage, no tracking.
    - listitem:
      - strong: "All Formats Supported:"
      - text: Works with JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC — any format your browser can render.
    - listitem:
      - strong: "Detailed Information:"
      - text: More than just dimension — get aspect ratio, orientation, megapixels, resolution class, and standard comparison in one place.
    - listitem:
      - strong: "Instant Results:"
      - text: No waiting for uploads. The tool reads dimensions from the file instantly using browser-native APIs.
    - listitem:
      - strong: "Works Everywhere:"
      - text: Fully responsive across desktop, tablet, and mobile devices.
  - heading "Common Use Cases" [level=3]
  - list:
    - listitem:
      - strong: "Web development:"
      - text: Verify image dimensions before adding them to responsive layouts. Ensure images match CSS breakpoints and srcset requirements.
    - listitem:
      - strong: "Social media content:"
      - text: Check if your images meet platform-specific dimension requirements for Instagram, Facebook, Twitter, LinkedIn, and YouTube.
    - listitem:
      - strong: "Print preparation:"
      - text: Verify image resolution before sending to print. Images below 300 DPI equivalent (typically Full HD+) may appear pixelated in print.
    - listitem:
      - strong: "Photography:"
      - text: Quickly check camera output dimensions, aspect ratios, and megapixel counts to organize and categorize your photo library.
    - listitem:
      - strong: "Quality control:"
      - text: Ensure all images in a batch, gallery, or upload have consistent dimensions and aspect ratios before publishing.
    - listitem:
      - strong: "Design workflow:"
      - text: Check exported asset dimensions from design tools like Figma, Photoshop, or Sketch to confirm they match specifications.
  - heading "Understanding Image Resolution Standards" [level=3]
  - paragraph: "The tool compares your image against these common display standards to help you understand its resolution class:"
  - table:
    - rowgroup:
      - row "Standard Dimensions Aspect Ratio Typical Use":
        - columnheader "Standard"
        - columnheader "Dimensions"
        - columnheader "Aspect Ratio"
        - columnheader "Typical Use"
    - rowgroup:
      - row "QQVGA 160×120 4:3 Very small thumbnails":
        - cell "QQVGA"
        - cell "160×120"
        - cell "4:3"
        - cell "Very small thumbnails"
      - row "QVGA 320×240 4:3 Mobile phone screens (early)":
        - cell "QVGA"
        - cell "320×240"
        - cell "4:3"
        - cell "Mobile phone screens (early)"
      - row "VGA 640×480 4:3 Legacy displays, thumbnails":
        - cell "VGA"
        - cell "640×480"
        - cell "4:3"
        - cell "Legacy displays, thumbnails"
      - row "SVGA 800×600 4:3 Older monitors":
        - cell "SVGA"
        - cell "800×600"
        - cell "4:3"
        - cell "Older monitors"
      - row "XGA 1024×768 4:3 Standard monitors, presentations":
        - cell "XGA"
        - cell "1024×768"
        - cell "4:3"
        - cell "Standard monitors, presentations"
      - row "HD 1280×720 16:9 720p video, entry-level HD":
        - cell "HD"
        - cell "1280×720"
        - cell "16:9"
        - cell "720p video, entry-level HD"
      - row "Full HD 1920×1080 16:9 1080p video, modern displays":
        - cell "Full HD"
        - cell "1920×1080"
        - cell "16:9"
        - cell "1080p video, modern displays"
      - row "QHD 2560×1440 16:9 1440p monitors, high-end phones":
        - cell "QHD"
        - cell "2560×1440"
        - cell "16:9"
        - cell "1440p monitors, high-end phones"
      - row "4K UHD 3840×2160 16:9 4K TVs and monitors":
        - cell "4K UHD"
        - cell "3840×2160"
        - cell "16:9"
        - cell "4K TVs and monitors"
      - row "8K UHD 7680×4320 16:9 Ultra-high resolution displays":
        - cell "8K UHD"
        - cell "7680×4320"
        - cell "16:9"
        - cell "Ultra-high resolution displays"
  - paragraph:
    - text: Images below
    - strong: 480×320 pixels
    - text: are considered thumbnail resolution and are suitable for icons, small previews, and mobile app graphics.
    - strong: HD (1280×720)
    - text: is the minimum for modern web use.
    - strong: Full HD (1920×1080)
    - text: is recommended for most website content and social media.
    - strong: 4K and above
    - text: are ideal for print, high-end displays, and professional photography.
  - navigation:
    - link "Metadata Viewer":
      - /url: /de/tools/metadata/
    - link "Aspect Ratio Calculator":
      - /url: /de/tools/aspect-ratio-calculator/
    - link "Color Picker":
      - /url: /de/tools/color-picker/
    - link "Image Resizer":
      - /url: /de/tools/resizer/
    - link "All Image Tools":
      - /url: /de/image-tools/
  - paragraph: Image Dimension Checker
  - heading "Frequently Asked Questions" [level=2]
  - list:
    - listitem:
      - group: How do I check the dimensions of an image?
    - listitem:
      - group: What image formats are supported?
    - listitem:
      - group: Is my image uploaded to a server?
    - listitem:
      - group: What is a resolution class?
    - listitem:
      - group: How does the standard resolution comparison work?
    - listitem:
      - group: Can I check multiple images at once?
    - listitem:
      - group: What does the aspect ratio tell me?
    - listitem:
      - group: Can I use this tool on mobile?
  - complementary:
    - paragraph: Related Tools
    - heading "More Image Tools" [level=2]
    - link "Metadata Viewer View and strip EXIF metadata":
      - /url: /de/tools/metadata/
      - strong: Metadata Viewer
      - text: View and strip EXIF metadata
    - link "Aspect Ratio Calculator Calculate aspect ratios instantly":
      - /url: /de/tools/aspect-ratio-calculator/
      - strong: Aspect Ratio Calculator
      - text: Calculate aspect ratios instantly
    - link "Color Picker Pick colors from any image":
      - /url: /de/tools/color-picker/
      - strong: Color Picker
      - text: Pick colors from any image
    - link "Image Resizer Resize images for any platform":
      - /url: /de/tools/resizer/
      - strong: Image Resizer
      - text: Resize images for any platform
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
- text: "Lust Goddess: Play now for free!"
- link:
  - /url: //
- text: "The Matrix 4: Stream or Download"
- link:
  - /url: //
- text: Real girls. No fake pics. Promise!
- link:
  - /url: //
- text: Real women. Real photos. Real chats!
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