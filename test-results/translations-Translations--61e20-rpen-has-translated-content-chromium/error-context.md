# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /es/tools/sharpen/ has translated content
- Location: e2e/translations.spec.ts:169:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  -  1
+ Received string     + 23

- Fuerza
+   Skip to content          ToolBox Image     Herramientas              Todas las herramientas   Compresor   Compresor   Comprimir JPEG   Comprimir PNG   Comprimir WebP   Comprimir AVIF   Compresor por lotes   Comprimir a 100KB   Compresor Discord   Compresor Email   Compresor WhatsApp   Compresor Instagram     Más herramientas   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Próximamente   Format Info     Planificado   Watermark        Blog   Preguntas   Acerca de           ES        EN English   ES Español ✓  FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Contacto                     Light Dark                        Suelta imágenes en cualquier lugar de esta página o haz clic para buscar  Buscar Archivos · Pegar desde el Portapapeles  JPEG, PNG, WEBP, AVIF    Omitido        Original          Result         Configuración        Strength   50%         Result     Download Sharpened           Home  Image Tools  Image Sharpen       Fix Blurry Photos Without Uploading — Browser-Based Privacy-First Image Sharpening Tool 
+ ToolBox Image Sharpen is a fast browser-based tool for sharpening blurry images
+ and enhancing photo details using a simple strength slider. Whether you need to fix soft focus,
+ sharpen product photos, enhance portrait clarity, or
+ improve image definition for web publishing, this free online image sharpener
+           handles it instantly — with no uploads, no sign-up, and no watermarks.
+  
+ Unlike AI-powered sharpening tools that send your photos to a remote server, ToolBox Image Sharpen
+           uses the Canvas API to apply a 3x3 convolution sharpen kernel
+ directly to every pixel. Your images never leave your device, making this one of the most secure
+ image sharpening tools available online. The real-time preview updates as you
+           adjust the strength slider, so you see exactly how the final result will look.
+  How Image Sharpening Works 
+ Image sharpening works by increasing the contrast along edges in your photo. The sharpen algorithm
+           examines each pixel and its four immediate neighbors (above, below, left, right). It calculates a
+           weighted sum that emphasizes the center pixel while subtracting a fraction of the surrounding pixels.
+           This creates the visual effect of sharper, more defined edges. The strength slider controls how much
+           the center pixel is emphasized — at 0%, no sharpening is applied; at 100%, the effect is at its maximum.
+  When to Use Image Sharpening  Soft focus correction: Fix slightly out-of-focus photos taken with smartphone cameras or kit lenses. A gentle sharpen (20-40%) often brings portraits and landscapes back to crisp clarity. Product photography: Ecommerce product photos need tack-sharp detail. Sharpen product images before uploading to Amazon, Shopify, or Etsy to highlight textures, stitching, and fine details. Post-resize sharpening: Images that have been resized down often appear softer than the original. A post-resize sharpen restores edge definition without changing dimensions. Social media prep: Social platforms recompress uploaded images, which softens details. A mild sharpen before uploading compensates for platform compression. Document and text clarity: Scanned documents or screenshots with slightly blurred text can be improved with a light sharpen to make text more readable.  Tips for Best Results  Start low, increase gradually: Begin with 20-30% strength and slowly increase until edges look crisp. Over-sharpening creates visible white halos around edges and amplifies image noise. Avoid over-sharpening: Excessive sharpening introduces artifacts — white halos along high-contrast edges, increased grain in smooth areas like sky or skin, and a harsh, artificial look. If you see halos, reduce the strength. Sharpen after resizing: If you plan to resize and sharpen, always resize first then sharpen. Resizing after sharpening can wash out the effect. High-quality sources work best: Sharpening works best on clean, high-resolution images. Heavily compressed JPEGs with visible artifacts may look worse after sharpening as it also amplifies compression artifacts.       Image Sharpen   Frequently Asked Questions        01 What does image sharpening do?          Image sharpening enhances the contrast along edges in an image, making it appear clearer and more detailed. ToolBox Image Sharpen uses a convolution filter that increases the contrast between adjacent pixels, bringing out fine details that may appear soft or slightly blurry. It works best on images that are slightly out of focus, soft from camera shake, or softened during resizing.       02 Can sharpening fix a very blurry photo?          Sharpening can improve slightly blurry or soft images, but it cannot fully restore severely out-of-focus photos. The tool works best on images that are already close to sharp but lack definition. For heavily blurred images, the improvement may be limited and could introduce visible artifacts if over-sharpened.       03 Will sharpening increase my image file size?          Sharpening typically has a minimal impact on file size. The process changes pixel values to enhance edges but does not add new data to the image. The output is a standard PNG file, so the file size may be slightly larger than the original if the original was a highly compressed JPEG.       04 Is my image uploaded to a server during sharpening?          No. All sharpening is performed entirely in your browser using the Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       05 What image formats are supported for sharpening?          You can upload JPEG, PNG, WebP, and AVIF images. The sharpened result is downloaded as a PNG file to preserve the visual quality of the sharpening effect.       06 How do I sharpen an image online for free?          Upload your image to the ToolBox Image Sharpen tool, adjust the strength slider to your preference (start at 30-40%), preview the result in real time, and download the sharpened image. No sign-up, no watermarks, and no uploads to any server.       07 What strength setting should I use for sharpening?          Start at 30-40% for most images. Portraits typically need less (20-40%) to keep skin looking natural. Product photos and landscapes can handle more (40-70%). If you see white halos around edges or increased grain, reduce the strength.       08 Can I sharpen images on my phone or tablet?          Yes. The tool works in any modern mobile browser. Upload from your camera roll, adjust the slider with touch input, and download directly to your device.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Rotate Image Rotate and flip images         
+
+
+           ToolBox Image   Herramientas de imagen rápidas que funcionan en tu navegador. Sin subidas. Sin compromisos.     Herramientas  CompresorRotate ImageFormat ConverterImage ResizerImage CropperTodas las herramientas   Recursos  BlogPreguntas   Empresa  Acerca deSoporteContactoPrivacidadTérminos      
+ © 2026 ToolBox Image. Todos los derechos reservados.          ES        EN English   ES Español ✓  FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Todos los sistemas operativos       CancelReport AdViolentDisturbingOffensiveVulgarAd was closedCasino With 300% Deposit BonusCancelReport AdViolentDisturbingOffensiveVulgarAd was closedBlack Widow: Download nowCancelReport AdViolentDisturbingOffensiveVulgarAd was closedSpider-Man 3: Watch nowCancelReport AdViolentDisturbingOffensiveVulgarAd was closedGet cashback on your blackjack bets!         

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    4 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
      - unexpected value "  Skip to content          ToolBox Image     Herramientas              Todas las herramientas   Compresor   Compresor   Comprimir JPEG   Comprimir PNG   Comprimir WebP   Comprimir AVIF   Compresor por lotes   Comprimir a 100KB   Compresor Discord   Compresor Email   Compresor WhatsApp   Compresor Instagram     Más herramientas   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Próximamente   Format Info     Planificado   Watermark        Blog   Preguntas   Acerca de           ES        EN English   ES Español ✓  FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Contacto                     Light Dark                        Suelta imágenes en cualquier lugar de esta página o haz clic para buscar  Buscar Archivos · Pegar desde el Portapapeles  JPEG, PNG, WEBP, AVIF    Omitido        Original          Result         Configuración        Strength   50%         Result     Download Sharpened           Home  Image Tools  Image Sharpen       Fix Blurry Photos Without Uploading — Browser-Based Privacy-First Image Sharpening Tool 
ToolBox Image Sharpen is a fast browser-based tool for sharpening blurry images
and enhancing photo details using a simple strength slider. Whether you need to fix soft focus,
sharpen product photos, enhance portrait clarity, or
improve image definition for web publishing, this free online image sharpener
          handles it instantly — with no uploads, no sign-up, and no watermarks.
 
Unlike AI-powered sharpening tools that send your photos to a remote server, ToolBox Image Sharpen
          uses the Canvas API to apply a 3x3 convolution sharpen kernel
directly to every pixel. Your images never leave your device, making this one of the most secure
image sharpening tools available online. The real-time preview updates as you
          adjust the strength slider, so you see exactly how the final result will look.
 How Image Sharpening Works 
Image sharpening works by increasing the contrast along edges in your photo. The sharpen algorithm
          examines each pixel and its four immediate neighbors (above, below, left, right). It calculates a
          weighted sum that emphasizes the center pixel while subtracting a fraction of the surrounding pixels.
          This creates the visual effect of sharper, more defined edges. The strength slider controls how much
          the center pixel is emphasized — at 0%, no sharpening is applied; at 100%, the effect is at its maximum.
 When to Use Image Sharpening  Soft focus correction: Fix slightly out-of-focus photos taken with smartphone cameras or kit lenses. A gentle sharpen (20-40%) often brings portraits and landscapes back to crisp clarity. Product photography: Ecommerce product photos need tack-sharp detail. Sharpen product images before uploading to Amazon, Shopify, or Etsy to highlight textures, stitching, and fine details. Post-resize sharpening: Images that have been resized down often appear softer than the original. A post-resize sharpen restores edge definition without changing dimensions. Social media prep: Social platforms recompress uploaded images, which softens details. A mild sharpen before uploading compensates for platform compression. Document and text clarity: Scanned documents or screenshots with slightly blurred text can be improved with a light sharpen to make text more readable.  Tips for Best Results  Start low, increase gradually: Begin with 20-30% strength and slowly increase until edges look crisp. Over-sharpening creates visible white halos around edges and amplifies image noise. Avoid over-sharpening: Excessive sharpening introduces artifacts — white halos along high-contrast edges, increased grain in smooth areas like sky or skin, and a harsh, artificial look. If you see halos, reduce the strength. Sharpen after resizing: If you plan to resize and sharpen, always resize first then sharpen. Resizing after sharpening can wash out the effect. High-quality sources work best: Sharpening works best on clean, high-resolution images. Heavily compressed JPEGs with visible artifacts may look worse after sharpening as it also amplifies compression artifacts.       Image Sharpen   Frequently Asked Questions        01 What does image sharpening do?          Image sharpening enhances the contrast along edges in an image, making it appear clearer and more detailed. ToolBox Image Sharpen uses a convolution filter that increases the contrast between adjacent pixels, bringing out fine details that may appear soft or slightly blurry. It works best on images that are slightly out of focus, soft from camera shake, or softened during resizing.       02 Can sharpening fix a very blurry photo?          Sharpening can improve slightly blurry or soft images, but it cannot fully restore severely out-of-focus photos. The tool works best on images that are already close to sharp but lack definition. For heavily blurred images, the improvement may be limited and could introduce visible artifacts if over-sharpened.       03 Will sharpening increase my image file size?          Sharpening typically has a minimal impact on file size. The process changes pixel values to enhance edges but does not add new data to the image. The output is a standard PNG file, so the file size may be slightly larger than the original if the original was a highly compressed JPEG.       04 Is my image uploaded to a server during sharpening?          No. All sharpening is performed entirely in your browser using the Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       05 What image formats are supported for sharpening?          You can upload JPEG, PNG, WebP, and AVIF images. The sharpened result is downloaded as a PNG file to preserve the visual quality of the sharpening effect.       06 How do I sharpen an image online for free?          Upload your image to the ToolBox Image Sharpen tool, adjust the strength slider to your preference (start at 30-40%), preview the result in real time, and download the sharpened image. No sign-up, no watermarks, and no uploads to any server.       07 What strength setting should I use for sharpening?          Start at 30-40% for most images. Portraits typically need less (20-40%) to keep skin looking natural. Product photos and landscapes can handle more (40-70%). If you see white halos around edges or increased grain, reduce the strength.       08 Can I sharpen images on my phone or tablet?          Yes. The tool works in any modern mobile browser. Upload from your camera roll, adjust the slider with touch input, and download directly to your device.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Rotate Image Rotate and flip images         


          ToolBox Image   Herramientas de imagen rápidas que funcionan en tu navegador. Sin subidas. Sin compromisos.     Herramientas  CompresorRotate ImageFormat ConverterImage ResizerImage CropperTodas las herramientas   Recursos  BlogPreguntas   Empresa  Acerca deSoporteContactoPrivacidadTérminos      
© 2026 ToolBox Image. Todos los derechos reservados.          ES        EN English   ES Español ✓  FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Todos los sistemas operativos                "
    17 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
       - unexpected value "  Skip to content          ToolBox Image     Herramientas              Todas las herramientas   Compresor   Compresor   Comprimir JPEG   Comprimir PNG   Comprimir WebP   Comprimir AVIF   Compresor por lotes   Comprimir a 100KB   Compresor Discord   Compresor Email   Compresor WhatsApp   Compresor Instagram     Más herramientas   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Próximamente   Format Info     Planificado   Watermark        Blog   Preguntas   Acerca de           ES        EN English   ES Español ✓  FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Contacto                     Light Dark                        Suelta imágenes en cualquier lugar de esta página o haz clic para buscar  Buscar Archivos · Pegar desde el Portapapeles  JPEG, PNG, WEBP, AVIF    Omitido        Original          Result         Configuración        Strength   50%         Result     Download Sharpened           Home  Image Tools  Image Sharpen       Fix Blurry Photos Without Uploading — Browser-Based Privacy-First Image Sharpening Tool 
ToolBox Image Sharpen is a fast browser-based tool for sharpening blurry images
and enhancing photo details using a simple strength slider. Whether you need to fix soft focus,
sharpen product photos, enhance portrait clarity, or
improve image definition for web publishing, this free online image sharpener
          handles it instantly — with no uploads, no sign-up, and no watermarks.
 
Unlike AI-powered sharpening tools that send your photos to a remote server, ToolBox Image Sharpen
          uses the Canvas API to apply a 3x3 convolution sharpen kernel
directly to every pixel. Your images never leave your device, making this one of the most secure
image sharpening tools available online. The real-time preview updates as you
          adjust the strength slider, so you see exactly how the final result will look.
 How Image Sharpening Works 
Image sharpening works by increasing the contrast along edges in your photo. The sharpen algorithm
          examines each pixel and its four immediate neighbors (above, below, left, right). It calculates a
          weighted sum that emphasizes the center pixel while subtracting a fraction of the surrounding pixels.
          This creates the visual effect of sharper, more defined edges. The strength slider controls how much
          the center pixel is emphasized — at 0%, no sharpening is applied; at 100%, the effect is at its maximum.
 When to Use Image Sharpening  Soft focus correction: Fix slightly out-of-focus photos taken with smartphone cameras or kit lenses. A gentle sharpen (20-40%) often brings portraits and landscapes back to crisp clarity. Product photography: Ecommerce product photos need tack-sharp detail. Sharpen product images before uploading to Amazon, Shopify, or Etsy to highlight textures, stitching, and fine details. Post-resize sharpening: Images that have been resized down often appear softer than the original. A post-resize sharpen restores edge definition without changing dimensions. Social media prep: Social platforms recompress uploaded images, which softens details. A mild sharpen before uploading compensates for platform compression. Document and text clarity: Scanned documents or screenshots with slightly blurred text can be improved with a light sharpen to make text more readable.  Tips for Best Results  Start low, increase gradually: Begin with 20-30% strength and slowly increase until edges look crisp. Over-sharpening creates visible white halos around edges and amplifies image noise. Avoid over-sharpening: Excessive sharpening introduces artifacts — white halos along high-contrast edges, increased grain in smooth areas like sky or skin, and a harsh, artificial look. If you see halos, reduce the strength. Sharpen after resizing: If you plan to resize and sharpen, always resize first then sharpen. Resizing after sharpening can wash out the effect. High-quality sources work best: Sharpening works best on clean, high-resolution images. Heavily compressed JPEGs with visible artifacts may look worse after sharpening as it also amplifies compression artifacts.       Image Sharpen   Frequently Asked Questions        01 What does image sharpening do?          Image sharpening enhances the contrast along edges in an image, making it appear clearer and more detailed. ToolBox Image Sharpen uses a convolution filter that increases the contrast between adjacent pixels, bringing out fine details that may appear soft or slightly blurry. It works best on images that are slightly out of focus, soft from camera shake, or softened during resizing.       02 Can sharpening fix a very blurry photo?          Sharpening can improve slightly blurry or soft images, but it cannot fully restore severely out-of-focus photos. The tool works best on images that are already close to sharp but lack definition. For heavily blurred images, the improvement may be limited and could introduce visible artifacts if over-sharpened.       03 Will sharpening increase my image file size?          Sharpening typically has a minimal impact on file size. The process changes pixel values to enhance edges but does not add new data to the image. The output is a standard PNG file, so the file size may be slightly larger than the original if the original was a highly compressed JPEG.       04 Is my image uploaded to a server during sharpening?          No. All sharpening is performed entirely in your browser using the Canvas API. Your images never leave your device. You can verify this by checking the Network tab in your browser's developer tools — there are zero outbound requests during processing.       05 What image formats are supported for sharpening?          You can upload JPEG, PNG, WebP, and AVIF images. The sharpened result is downloaded as a PNG file to preserve the visual quality of the sharpening effect.       06 How do I sharpen an image online for free?          Upload your image to the ToolBox Image Sharpen tool, adjust the strength slider to your preference (start at 30-40%), preview the result in real time, and download the sharpened image. No sign-up, no watermarks, and no uploads to any server.       07 What strength setting should I use for sharpening?          Start at 30-40% for most images. Portraits typically need less (20-40%) to keep skin looking natural. Product photos and landscapes can handle more (40-70%). If you see white halos around edges or increased grain, reduce the strength.       08 Can I sharpen images on my phone or tablet?          Yes. The tool works in any modern mobile browser. Upload from your camera roll, adjust the slider with touch input, and download directly to your device.         Related Tools   More Image Tools      Image Compressor Compress images without losing quality   Image Converter Convert between image formats   Image Resizer Resize images for any platform   Rotate Image Rotate and flip images         


          ToolBox Image   Herramientas de imagen rápidas que funcionan en tu navegador. Sin subidas. Sin compromisos.     Herramientas  CompresorRotate ImageFormat ConverterImage ResizerImage CropperTodas las herramientas   Recursos  BlogPreguntas   Empresa  Acerca deSoporteContactoPrivacidadTérminos      
© 2026 ToolBox Image. Todos los derechos reservados.          ES        EN English   ES Español ✓  FR Français   DE Deutsch   IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Todos los sistemas operativos       CancelReport AdViolentDisturbingOffensiveVulgarAd was closedCasino With 300% Deposit BonusCancelReport AdViolentDisturbingOffensiveVulgarAd was closedBlack Widow: Download nowCancelReport AdViolentDisturbingOffensiveVulgarAd was closedSpider-Man 3: Watch nowCancelReport AdViolentDisturbingOffensiveVulgarAd was closedGet cashback on your blackjack bets!         "

```

```yaml
- link "Skip to content":
  - /url: "#main"
- banner:
  - navigation "Main navigation":
    - link "ToolBox Image — Home":
      - /url: /
      - text: ToolBox Image
    - button "Herramientas"
    - link "Blog":
      - /url: /es/blog/
    - link "Preguntas":
      - /url: /es/faq/
    - link "Acerca de":
      - /url: /es/about/
    - button "Select language": ES
    - link "Contacto":
      - /url: /es/contact/
    - button "Switch to light mode": Light Dark
- main:
  - region "Suelta imágenes en cualquier lugar de esta página o haz clic para buscar":
    - button "Suelta imágenes en cualquier lugar de esta página o haz clic para buscar":
      - paragraph: Suelta imágenes en cualquier lugar de esta página o haz clic para buscar
      - paragraph:
        - button "Buscar Archivos"
        - text: ·
        - button "Pegar desde el Portapapeles"
      - paragraph: JPEG, PNG, WEBP, AVIF
  - region "Configuración":
    - heading "Configuración" [level=2]
    - text: Strength
    - slider "Strength 50%": "50"
    - text: 50%
  - navigation "Breadcrumb":
    - list:
      - listitem:
        - link "Home":
          - /url: /es/
      - listitem:
        - text: /
        - link "Image Tools":
          - /url: /es/image-tools/
      - listitem: / Image Sharpen
  - heading "Fix Blurry Photos Without Uploading — Browser-Based Privacy-First Image Sharpening Tool" [level=2]
  - paragraph:
    - text: ToolBox Image
    - strong: Sharpen
    - text: is a fast browser-based tool for
    - strong: sharpening blurry images
    - text: and enhancing photo details using a simple strength slider. Whether you need to
    - strong: fix soft focus
    - text: ","
    - strong: sharpen product photos
    - text: ","
    - strong: enhance portrait clarity
    - text: ", or"
    - strong: improve image definition
    - text: for web publishing, this free online image sharpener handles it instantly — with no uploads, no sign-up, and no watermarks.
  - paragraph:
    - text: Unlike AI-powered sharpening tools that send your photos to a remote server, ToolBox Image Sharpen uses the
    - strong: Canvas API
    - text: to apply a
    - strong: 3x3 convolution sharpen kernel
    - text: directly to every pixel. Your images never leave your device, making this one of the most secure
    - strong: image sharpening tools
    - text: available online. The real-time preview updates as you adjust the strength slider, so you see exactly how the final result will look.
  - heading "How Image Sharpening Works" [level=3]
  - paragraph: Image sharpening works by increasing the contrast along edges in your photo. The sharpen algorithm examines each pixel and its four immediate neighbors (above, below, left, right). It calculates a weighted sum that emphasizes the center pixel while subtracting a fraction of the surrounding pixels. This creates the visual effect of sharper, more defined edges. The strength slider controls how much the center pixel is emphasized — at 0%, no sharpening is applied; at 100%, the effect is at its maximum.
  - heading "When to Use Image Sharpening" [level=3]
  - list:
    - listitem:
      - strong: "Soft focus correction:"
      - text: Fix slightly out-of-focus photos taken with smartphone cameras or kit lenses. A gentle sharpen (20-40%) often brings portraits and landscapes back to crisp clarity.
    - listitem:
      - strong: "Product photography:"
      - text: Ecommerce product photos need tack-sharp detail. Sharpen product images before uploading to Amazon, Shopify, or Etsy to highlight textures, stitching, and fine details.
    - listitem:
      - strong: "Post-resize sharpening:"
      - text: Images that have been resized down often appear softer than the original. A post-resize sharpen restores edge definition without changing dimensions.
    - listitem:
      - strong: "Social media prep:"
      - text: Social platforms recompress uploaded images, which softens details. A mild sharpen before uploading compensates for platform compression.
    - listitem:
      - strong: "Document and text clarity:"
      - text: Scanned documents or screenshots with slightly blurred text can be improved with a light sharpen to make text more readable.
  - heading "Tips for Best Results" [level=3]
  - list:
    - listitem:
      - strong: "Start low, increase gradually:"
      - text: Begin with 20-30% strength and slowly increase until edges look crisp. Over-sharpening creates visible white halos around edges and amplifies image noise.
    - listitem:
      - strong: "Avoid over-sharpening:"
      - text: Excessive sharpening introduces artifacts — white halos along high-contrast edges, increased grain in smooth areas like sky or skin, and a harsh, artificial look. If you see halos, reduce the strength.
    - listitem:
      - strong: "Sharpen after resizing:"
      - text: If you plan to resize and sharpen, always resize first then sharpen. Resizing after sharpening can wash out the effect.
    - listitem:
      - strong: "High-quality sources work best:"
      - text: Sharpening works best on clean, high-resolution images. Heavily compressed JPEGs with visible artifacts may look worse after sharpening as it also amplifies compression artifacts.
  - paragraph: Image Sharpen
  - heading "Frequently Asked Questions" [level=2]
  - list:
    - listitem:
      - group: What does image sharpening do?
    - listitem:
      - group: Can sharpening fix a very blurry photo?
    - listitem:
      - group: Will sharpening increase my image file size?
    - listitem:
      - group: Is my image uploaded to a server during sharpening?
    - listitem:
      - group: What image formats are supported for sharpening?
    - listitem:
      - group: How do I sharpen an image online for free?
    - listitem:
      - group: What strength setting should I use for sharpening?
    - listitem:
      - group: Can I sharpen images on my phone or tablet?
  - complementary:
    - paragraph: Related Tools
    - heading "More Image Tools" [level=2]
    - link "Image Compressor Compress images without losing quality":
      - /url: /es/compressor/
      - strong: Image Compressor
      - text: Compress images without losing quality
    - link "Image Converter Convert between image formats":
      - /url: /es/tools/converter/
      - strong: Image Converter
      - text: Convert between image formats
    - link "Image Resizer Resize images for any platform":
      - /url: /es/tools/resizer/
      - strong: Image Resizer
      - text: Resize images for any platform
    - link "Rotate Image Rotate and flip images":
      - /url: /es/tools/rotator/
      - strong: Rotate Image
      - text: Rotate and flip images
- contentinfo:
  - link "ToolBox Image — Home":
    - /url: /
    - text: ToolBox Image
  - paragraph: Herramientas de imagen rápidas que funcionan en tu navegador. Sin subidas. Sin compromisos.
  - heading "Herramientas" [level=4]
  - list:
    - listitem:
      - link "Compresor":
        - /url: /es/compressor/
    - listitem:
      - link "Rotate Image":
        - /url: /es/tools/rotator/
    - listitem:
      - link "Format Converter":
        - /url: /es/tools/converter/
    - listitem:
      - link "Image Resizer":
        - /url: /es/tools/resizer/
    - listitem:
      - link "Image Cropper":
        - /url: /es/tools/cropper/
    - listitem:
      - link "Todas las herramientas":
        - /url: /es/image-tools/
  - heading "Recursos" [level=4]
  - list:
    - listitem:
      - link "Blog":
        - /url: /es/blog/
    - listitem:
      - link "Preguntas":
        - /url: /es/faq/
  - heading "Empresa" [level=4]
  - list:
    - listitem:
      - link "Acerca de":
        - /url: /es/about/
    - listitem:
      - link "Soporte":
        - /url: /es/support/
    - listitem:
      - link "Contacto":
        - /url: /es/contact/
    - listitem:
      - link "Privacidad":
        - /url: /es/legal/privacy/
    - listitem:
      - link "Términos":
        - /url: /es/legal/terms/
  - paragraph: © 2026 ToolBox Image. Todos los derechos reservados.
  - button "Select language": ES
  - paragraph: Todos los sistemas operativos
- link:
  - /url: //
- text: Casino With 300% Deposit Bonus
- link:
  - /url: //
- text: "Black Widow: Download now"
- link:
  - /url: //
- text: "Spider-Man 3: Watch now"
- link:
  - /url: //
- text: Get cashback on your blackjack bets!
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