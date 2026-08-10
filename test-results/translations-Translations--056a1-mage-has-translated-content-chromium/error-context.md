# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: translations.spec.ts >> Translations render correctly per language >> /de/tools/text-to-image/ has translated content
- Location: e2e/translations.spec.ts:169:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 10000ms
- Expected substring  - 1
+ Received string     + 5

- Text zu Bild
+   Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                Text-zu-Bild-Generator textToImage.subtitle        textToImage.model  FLUXFLUX-RealismFLUX-AnimeAny-Dark    textToImage.size  textToImage.squaretextToImage.landscapetextToImage.portraittextToImage.wide    textToImage.seed     textToImage.random        textToImage.cloudflare textToImage.limited 10 left today   textToImage.pollinations textToImage.unlimited       textToImage.generate       textToImage.generating        textToImage.download    textToImage.dismiss      textToImage.history textToImage.clearHistory           Home  Image Tools  Text to Image Generator — Create AI Images from Text       Free Text to Image Generator — Create AI Images Online Our free text-to-image generator transforms your words into stunning AI-generated images in seconds. Powered by the FLUX model via Pollinations.ai, this tool lets you create unique images from any text description without signing up, installing software, or providing API keys. How It Works  Describe your image — Type a detailed description of what you want to see. Be specific about subjects, styles, colors, lighting, and composition for the best results. Choose settings — Select your preferred image size (square, landscape, portrait, or wide), choose from multiple AI models, and optionally set a seed for reproducible results. Generate — Click the Generate button and the AI creates your image in seconds. The more detailed your prompt, the better the results. Download or refine — Download your image as PNG, or tweak your prompt and generate again until you get the perfect result.  Features  Multiple AI models — Choose from FLUX, FLUX-Realism, FLUX-Anime, and more for different artistic styles. Adjustable sizes — Generate images in Square (1024×1024), Landscape (1280×720), Portrait (720×1280), or Wide (1920×1080). Seed control — Use a specific seed value to get reproducible results. The same prompt + same seed = same image every time. No sign-up required — Start generating immediately. No accounts, no API keys, no hidden costs. Download as PNG — Save your generated images in high-quality PNG format.  Tips for Better Prompts  Be specific — Instead of "a cat", try "a fluffy orange cat sitting on a windowsill with sunlight streaming in" Include style cues — Add words like "photorealistic", "oil painting", "digital art", "cinematic lighting" to guide the AI Describe composition — Mention camera angles, perspective, foreground/background elements Add mood and atmosphere — Words like "serene", "dramatic", "misty", "vibrant" help set the tone Experiment — Try different variations of the same prompt to explore creative possibilities  Common Use Cases  Social media content — Create unique images for Instagram, Twitter, and other platforms Blog illustrations — Generate custom visuals for blog posts and articles Concept art — Visualize ideas for design projects, marketing campaigns, or creative work Presentation visuals — Create eye-catching slides and presentation backgrounds Personal projects — Generate artwork, wallpapers, and creative images for personal use  Supported Formats  Output: PNG format with high-quality image generation Sizes: 1024×1024, 1280×720, 720×1280, 1920×1080  Related Tools  AI Art Filter Image Sharpen Color Correction All Image Tools       Text to Image Generator   Frequently Asked Questions        01 What is a text-to-image generator?          A text-to-image generator is an AI-powered tool that creates images from written descriptions. You type a prompt describing what you want to see, and the AI generates a unique image matching your description.       02 Is this text-to-image generator really free?          Yes, completely free. No sign-up, no credit card, no API keys required. We use the Pollinations.ai free API to generate images.       03 What model does this tool use?          The default model is FLUX, which produces high-quality images from text descriptions. Other available models include FLUX-Realism for photorealistic outputs, FLUX-Anime for anime-style images, and Any-Dark for moody dark scenes.       04 Can I use the generated images commercially?          Images generated through this tool are free to use for personal and commercial purposes. However, we recommend reviewing Pollinations.ai's terms of service for the most up-to-date information on commercial usage rights.       05 Why does it say "Rate limited" when I generate?          The free Pollinations.ai API has a rate limit of approximately 1 request per 15 seconds for anonymous users. If you see a rate limit warning, simply wait a few seconds before generating again.       06 Can I control the image size?          Yes, you can choose from four preset sizes: Square (1024×1024), Landscape (1280×720), Portrait (720×1280), and Wide (1920×1080).       07 How do I get the same image again?          Use the "Seed" option. Set a specific seed number (e.g., 42) instead of "Random", and the same prompt with the same seed will produce the same image every time.       08 Is my privacy protected when using this tool?          Your text prompt is sent to Pollinations.ai's servers to generate the image. The generated image is displayed in your browser and is not stored on our servers. We recommend not including sensitive personal information in your prompts.         Related Tools   More Image Tools      AI Art Filter Apply artistic effects to photos   Image Sharpen Enhance image details and clarity   Image Resizer Resize images for any platform   All Image Tools Browse our complete toolkit         
+
+
+           ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
+ © 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit       CancelReport AdViolentDisturbingOffensiveVulgarAd was closedYoung girls looking for loveCancelReport AdViolentDisturbingOffensiveVulgarAd was closedHottest Instagram profilesCancelReport AdViolentDisturbingOffensiveVulgarAd was closedKung Fu Panda 4CancelReport AdViolentDisturbingOffensiveVulgarAd was closedNo withdrawal limits for VIP. Join         

Call log:
  - Expect "toContainText" with timeout 10000ms
  - waiting for locator('body')
    4 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
      - unexpected value "  Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                Text-zu-Bild-Generator textToImage.subtitle        textToImage.model  FLUXFLUX-RealismFLUX-AnimeAny-Dark    textToImage.size  textToImage.squaretextToImage.landscapetextToImage.portraittextToImage.wide    textToImage.seed     textToImage.random        textToImage.cloudflare textToImage.limited 10 left today   textToImage.pollinations textToImage.unlimited       textToImage.generate       textToImage.generating        textToImage.download    textToImage.dismiss      textToImage.history textToImage.clearHistory           Home  Image Tools  Text to Image Generator — Create AI Images from Text       Free Text to Image Generator — Create AI Images Online Our free text-to-image generator transforms your words into stunning AI-generated images in seconds. Powered by the FLUX model via Pollinations.ai, this tool lets you create unique images from any text description without signing up, installing software, or providing API keys. How It Works  Describe your image — Type a detailed description of what you want to see. Be specific about subjects, styles, colors, lighting, and composition for the best results. Choose settings — Select your preferred image size (square, landscape, portrait, or wide), choose from multiple AI models, and optionally set a seed for reproducible results. Generate — Click the Generate button and the AI creates your image in seconds. The more detailed your prompt, the better the results. Download or refine — Download your image as PNG, or tweak your prompt and generate again until you get the perfect result.  Features  Multiple AI models — Choose from FLUX, FLUX-Realism, FLUX-Anime, and more for different artistic styles. Adjustable sizes — Generate images in Square (1024×1024), Landscape (1280×720), Portrait (720×1280), or Wide (1920×1080). Seed control — Use a specific seed value to get reproducible results. The same prompt + same seed = same image every time. No sign-up required — Start generating immediately. No accounts, no API keys, no hidden costs. Download as PNG — Save your generated images in high-quality PNG format.  Tips for Better Prompts  Be specific — Instead of "a cat", try "a fluffy orange cat sitting on a windowsill with sunlight streaming in" Include style cues — Add words like "photorealistic", "oil painting", "digital art", "cinematic lighting" to guide the AI Describe composition — Mention camera angles, perspective, foreground/background elements Add mood and atmosphere — Words like "serene", "dramatic", "misty", "vibrant" help set the tone Experiment — Try different variations of the same prompt to explore creative possibilities  Common Use Cases  Social media content — Create unique images for Instagram, Twitter, and other platforms Blog illustrations — Generate custom visuals for blog posts and articles Concept art — Visualize ideas for design projects, marketing campaigns, or creative work Presentation visuals — Create eye-catching slides and presentation backgrounds Personal projects — Generate artwork, wallpapers, and creative images for personal use  Supported Formats  Output: PNG format with high-quality image generation Sizes: 1024×1024, 1280×720, 720×1280, 1920×1080  Related Tools  AI Art Filter Image Sharpen Color Correction All Image Tools       Text to Image Generator   Frequently Asked Questions        01 What is a text-to-image generator?          A text-to-image generator is an AI-powered tool that creates images from written descriptions. You type a prompt describing what you want to see, and the AI generates a unique image matching your description.       02 Is this text-to-image generator really free?          Yes, completely free. No sign-up, no credit card, no API keys required. We use the Pollinations.ai free API to generate images.       03 What model does this tool use?          The default model is FLUX, which produces high-quality images from text descriptions. Other available models include FLUX-Realism for photorealistic outputs, FLUX-Anime for anime-style images, and Any-Dark for moody dark scenes.       04 Can I use the generated images commercially?          Images generated through this tool are free to use for personal and commercial purposes. However, we recommend reviewing Pollinations.ai's terms of service for the most up-to-date information on commercial usage rights.       05 Why does it say "Rate limited" when I generate?          The free Pollinations.ai API has a rate limit of approximately 1 request per 15 seconds for anonymous users. If you see a rate limit warning, simply wait a few seconds before generating again.       06 Can I control the image size?          Yes, you can choose from four preset sizes: Square (1024×1024), Landscape (1280×720), Portrait (720×1280), and Wide (1920×1080).       07 How do I get the same image again?          Use the "Seed" option. Set a specific seed number (e.g., 42) instead of "Random", and the same prompt with the same seed will produce the same image every time.       08 Is my privacy protected when using this tool?          Your text prompt is sent to Pollinations.ai's servers to generate the image. The generated image is displayed in your browser and is not stored on our servers. We recommend not including sensitive personal information in your prompts.         Related Tools   More Image Tools      AI Art Filter Apply artistic effects to photos   Image Sharpen Enhance image details and clarity   Image Resizer Resize images for any platform   All Image Tools Browse our complete toolkit         


          ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
© 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit                "
    20 × locator resolved to <body class="min-h-screen text-ink antialiased">…</body>
       - unexpected value "  Skip to content          ToolBox Image     Werkzeuge              Alle Bildwerkzeuge   Kompressor   Kompressor   JPEG komprimieren   PNG komprimieren   WebP komprimieren   AVIF komprimieren   Stapelkompressor   Auf 100KB komprimieren   Discord-Kompressor   E-Mail-Kompressor   WhatsApp-Kompressor   Instagram-Kompressor     Weitere Werkzeuge   Converter  AVIF to JPG  Art Filter  Resizer  Cropper  Rotator  Watermark  Passport  Flipper  Signature  HEIC  PDF  Circle Crop  Redactor  Bg Remover  Metadata  Sharpen  Blur  Denoiser  ICO  Renamer  Color Picker  Color Extractor  SVG Optimizer  Color  Text to Image  Aspect Ratio  Meme Generator  Base64  Dimension Checker  QR Code     Demnächst   Format Info     Geplant   Watermark        Blog   FAQ   Über uns           DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe        Kontakt                     Light Dark                Text-zu-Bild-Generator textToImage.subtitle        textToImage.model  FLUXFLUX-RealismFLUX-AnimeAny-Dark    textToImage.size  textToImage.squaretextToImage.landscapetextToImage.portraittextToImage.wide    textToImage.seed     textToImage.random        textToImage.cloudflare textToImage.limited 10 left today   textToImage.pollinations textToImage.unlimited       textToImage.generate       textToImage.generating        textToImage.download    textToImage.dismiss      textToImage.history textToImage.clearHistory           Home  Image Tools  Text to Image Generator — Create AI Images from Text       Free Text to Image Generator — Create AI Images Online Our free text-to-image generator transforms your words into stunning AI-generated images in seconds. Powered by the FLUX model via Pollinations.ai, this tool lets you create unique images from any text description without signing up, installing software, or providing API keys. How It Works  Describe your image — Type a detailed description of what you want to see. Be specific about subjects, styles, colors, lighting, and composition for the best results. Choose settings — Select your preferred image size (square, landscape, portrait, or wide), choose from multiple AI models, and optionally set a seed for reproducible results. Generate — Click the Generate button and the AI creates your image in seconds. The more detailed your prompt, the better the results. Download or refine — Download your image as PNG, or tweak your prompt and generate again until you get the perfect result.  Features  Multiple AI models — Choose from FLUX, FLUX-Realism, FLUX-Anime, and more for different artistic styles. Adjustable sizes — Generate images in Square (1024×1024), Landscape (1280×720), Portrait (720×1280), or Wide (1920×1080). Seed control — Use a specific seed value to get reproducible results. The same prompt + same seed = same image every time. No sign-up required — Start generating immediately. No accounts, no API keys, no hidden costs. Download as PNG — Save your generated images in high-quality PNG format.  Tips for Better Prompts  Be specific — Instead of "a cat", try "a fluffy orange cat sitting on a windowsill with sunlight streaming in" Include style cues — Add words like "photorealistic", "oil painting", "digital art", "cinematic lighting" to guide the AI Describe composition — Mention camera angles, perspective, foreground/background elements Add mood and atmosphere — Words like "serene", "dramatic", "misty", "vibrant" help set the tone Experiment — Try different variations of the same prompt to explore creative possibilities  Common Use Cases  Social media content — Create unique images for Instagram, Twitter, and other platforms Blog illustrations — Generate custom visuals for blog posts and articles Concept art — Visualize ideas for design projects, marketing campaigns, or creative work Presentation visuals — Create eye-catching slides and presentation backgrounds Personal projects — Generate artwork, wallpapers, and creative images for personal use  Supported Formats  Output: PNG format with high-quality image generation Sizes: 1024×1024, 1280×720, 720×1280, 1920×1080  Related Tools  AI Art Filter Image Sharpen Color Correction All Image Tools       Text to Image Generator   Frequently Asked Questions        01 What is a text-to-image generator?          A text-to-image generator is an AI-powered tool that creates images from written descriptions. You type a prompt describing what you want to see, and the AI generates a unique image matching your description.       02 Is this text-to-image generator really free?          Yes, completely free. No sign-up, no credit card, no API keys required. We use the Pollinations.ai free API to generate images.       03 What model does this tool use?          The default model is FLUX, which produces high-quality images from text descriptions. Other available models include FLUX-Realism for photorealistic outputs, FLUX-Anime for anime-style images, and Any-Dark for moody dark scenes.       04 Can I use the generated images commercially?          Images generated through this tool are free to use for personal and commercial purposes. However, we recommend reviewing Pollinations.ai's terms of service for the most up-to-date information on commercial usage rights.       05 Why does it say "Rate limited" when I generate?          The free Pollinations.ai API has a rate limit of approximately 1 request per 15 seconds for anonymous users. If you see a rate limit warning, simply wait a few seconds before generating again.       06 Can I control the image size?          Yes, you can choose from four preset sizes: Square (1024×1024), Landscape (1280×720), Portrait (720×1280), and Wide (1920×1080).       07 How do I get the same image again?          Use the "Seed" option. Set a specific seed number (e.g., 42) instead of "Random", and the same prompt with the same seed will produce the same image every time.       08 Is my privacy protected when using this tool?          Your text prompt is sent to Pollinations.ai's servers to generate the image. The generated image is displayed in your browser and is not stored on our servers. We recommend not including sensitive personal information in your prompts.         Related Tools   More Image Tools      AI Art Filter Apply artistic effects to photos   Image Sharpen Enhance image details and clarity   Image Resizer Resize images for any platform   All Image Tools Browse our complete toolkit         


          ToolBox Image   Schnelle Bildwerkzeuge, die in Ihrem Browser laufen. Kein Hochladen. Keine Kompromisse.     Werkzeuge  KompressorRotate ImageFormat ConverterImage ResizerImage CropperAlle Bildwerkzeuge   Ressourcen  BlogFAQ   Unternehmen  Über unsSupportKontaktDatenschutzAGB      
© 2026 ToolBox Image. Alle Rechte vorbehalten.          DE        EN English   ES Español   FR Français   DE Deutsch ✓  IT Italiano   PT Português   RU Русский   ZH 中文   JA 日本語   KO 한국어   AR العربية   HI हिन्दी   TR Türkçe         Alle Systeme betriebsbereit       CancelReport AdViolentDisturbingOffensiveVulgarAd was closedYoung girls looking for loveCancelReport AdViolentDisturbingOffensiveVulgarAd was closedHottest Instagram profilesCancelReport AdViolentDisturbingOffensiveVulgarAd was closedKung Fu Panda 4CancelReport AdViolentDisturbingOffensiveVulgarAd was closedNo withdrawal limits for VIP. Join         "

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
  - heading "Text-zu-Bild-Generator" [level=2]
  - paragraph: textToImage.subtitle
  - textbox "textToImage.prompt"
  - text: textToImage.model
  - combobox "textToImage.model":
    - option "FLUX" [selected]
    - option "FLUX-Realism"
    - option "FLUX-Anime"
    - option "Any-Dark"
  - text: textToImage.size
  - combobox "textToImage.size":
    - option "textToImage.square" [selected]
    - option "textToImage.landscape"
    - option "textToImage.portrait"
    - option "textToImage.wide"
  - text: textToImage.seed
  - spinbutton "textToImage.seed textToImage.random" [disabled]
  - checkbox "textToImage.random" [checked]
  - text: textToImage.random
  - radiogroup:
    - radio "textToImage.cloudflare textToImage.limited 10 left today" [checked]
    - radio "textToImage.pollinations textToImage.unlimited"
  - button "textToImage.generate"
  - navigation "Breadcrumb":
    - list:
      - listitem:
        - link "Home":
          - /url: /de/
      - listitem:
        - text: /
        - link "Image Tools":
          - /url: /de/image-tools/
      - listitem: / Text to Image Generator — Create AI Images from Text
  - heading "Free Text to Image Generator — Create AI Images Online" [level=2]
  - paragraph: Our free text-to-image generator transforms your words into stunning AI-generated images in seconds. Powered by the FLUX model via Pollinations.ai, this tool lets you create unique images from any text description without signing up, installing software, or providing API keys.
  - heading "How It Works" [level=3]
  - list:
    - listitem:
      - strong: Describe your image
      - text: — Type a detailed description of what you want to see. Be specific about subjects, styles, colors, lighting, and composition for the best results.
    - listitem:
      - strong: Choose settings
      - text: — Select your preferred image size (square, landscape, portrait, or wide), choose from multiple AI models, and optionally set a seed for reproducible results.
    - listitem:
      - strong: Generate
      - text: — Click the Generate button and the AI creates your image in seconds. The more detailed your prompt, the better the results.
    - listitem:
      - strong: Download or refine
      - text: — Download your image as PNG, or tweak your prompt and generate again until you get the perfect result.
  - heading "Features" [level=3]
  - list:
    - listitem:
      - strong: Multiple AI models
      - text: — Choose from FLUX, FLUX-Realism, FLUX-Anime, and more for different artistic styles.
    - listitem:
      - strong: Adjustable sizes
      - text: — Generate images in Square (1024×1024), Landscape (1280×720), Portrait (720×1280), or Wide (1920×1080).
    - listitem:
      - strong: Seed control
      - text: — Use a specific seed value to get reproducible results. The same prompt + same seed = same image every time.
    - listitem:
      - strong: No sign-up required
      - text: — Start generating immediately. No accounts, no API keys, no hidden costs.
    - listitem:
      - strong: Download as PNG
      - text: — Save your generated images in high-quality PNG format.
  - heading "Tips for Better Prompts" [level=3]
  - list:
    - listitem:
      - strong: Be specific
      - text: — Instead of "a cat", try "a fluffy orange cat sitting on a windowsill with sunlight streaming in"
    - listitem:
      - strong: Include style cues
      - text: — Add words like "photorealistic", "oil painting", "digital art", "cinematic lighting" to guide the AI
    - listitem:
      - strong: Describe composition
      - text: — Mention camera angles, perspective, foreground/background elements
    - listitem:
      - strong: Add mood and atmosphere
      - text: — Words like "serene", "dramatic", "misty", "vibrant" help set the tone
    - listitem:
      - strong: Experiment
      - text: — Try different variations of the same prompt to explore creative possibilities
  - heading "Common Use Cases" [level=3]
  - list:
    - listitem:
      - strong: Social media content
      - text: — Create unique images for Instagram, Twitter, and other platforms
    - listitem:
      - strong: Blog illustrations
      - text: — Generate custom visuals for blog posts and articles
    - listitem:
      - strong: Concept art
      - text: — Visualize ideas for design projects, marketing campaigns, or creative work
    - listitem:
      - strong: Presentation visuals
      - text: — Create eye-catching slides and presentation backgrounds
    - listitem:
      - strong: Personal projects
      - text: — Generate artwork, wallpapers, and creative images for personal use
  - heading "Supported Formats" [level=3]
  - list:
    - listitem:
      - strong: "Output:"
      - text: PNG format with high-quality image generation
    - listitem:
      - strong: "Sizes:"
      - text: 1024×1024, 1280×720, 720×1280, 1920×1080
  - heading "Related Tools" [level=3]
  - navigation:
    - link "AI Art Filter":
      - /url: /de/tools/art-filter/
    - link "Image Sharpen":
      - /url: /de/tools/sharpen/
    - link "Color Correction":
      - /url: /de/tools/color-correction/
    - link "All Image Tools":
      - /url: /de/image-tools/
  - paragraph: Text to Image Generator
  - heading "Frequently Asked Questions" [level=2]
  - list:
    - listitem:
      - group: What is a text-to-image generator?
    - listitem:
      - group: Is this text-to-image generator really free?
    - listitem:
      - group: What model does this tool use?
    - listitem:
      - group: Can I use the generated images commercially?
    - listitem:
      - group: Why does it say "Rate limited" when I generate?
    - listitem:
      - group: Can I control the image size?
    - listitem:
      - group: How do I get the same image again?
    - listitem:
      - group: Is my privacy protected when using this tool?
  - complementary:
    - paragraph: Related Tools
    - heading "More Image Tools" [level=2]
    - link "AI Art Filter Apply artistic effects to photos":
      - /url: /de/tools/art-filter/
      - strong: AI Art Filter
      - text: Apply artistic effects to photos
    - link "Image Sharpen Enhance image details and clarity":
      - /url: /de/tools/sharpen/
      - strong: Image Sharpen
      - text: Enhance image details and clarity
    - link "Image Resizer Resize images for any platform":
      - /url: /de/tools/resizer/
      - strong: Image Resizer
      - text: Resize images for any platform
    - link "All Image Tools Browse our complete toolkit":
      - /url: /de/image-tools/
      - strong: All Image Tools
      - text: Browse our complete toolkit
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
- text: Young girls looking for love
- link:
  - /url: //
- text: Hottest Instagram profiles
- link:
  - /url: //
- text: Kung Fu Panda 4
- link:
  - /url: //
- text: No withdrawal limits for VIP. Join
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