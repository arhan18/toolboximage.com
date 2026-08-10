# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Compressor tool >> no console errors on load
- Location: e2e/tools.spec.ts:81:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 8

- Array []
+ Array [
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main"
  - banner [ref=e3]:
    - navigation "Main navigation" [ref=e4]:
      - link "ToolBox Image — Home" [ref=e5] [cursor=pointer]:
        - /url: /
        - img [ref=e6]
        - generic [ref=e9]: ToolBox Image
      - generic [ref=e10]:
        - button "Tools" [ref=e12] [cursor=pointer]:
          - text: Tools
          - img [ref=e13]
        - link "Blog" [ref=e15] [cursor=pointer]:
          - /url: /blog/
        - link "FAQ" [ref=e16] [cursor=pointer]:
          - /url: /faq/
        - link "About" [ref=e17] [cursor=pointer]:
          - /url: /about/
      - generic [ref=e18]:
        - button "Select language" [ref=e20] [cursor=pointer]:
          - img [ref=e21]
          - generic [ref=e24]: EN
          - img [ref=e25]
        - link "Contact" [ref=e27] [cursor=pointer]:
          - /url: /contact/
        - button "Switch to light mode" [ref=e28] [cursor=pointer]:
          - generic [ref=e29]:
            - img [ref=e30]
            - img [ref=e36]
          - generic [ref=e38]:
            - generic [ref=e39]: Light
            - generic [ref=e40]: Dark
  - main [ref=e41]:
    - generic [ref=e43]:
      - navigation "Breadcrumb" [ref=e44]:
        - list [ref=e45]:
          - listitem [ref=e46]:
            - link "Home" [ref=e47] [cursor=pointer]:
              - /url: /
            - img [ref=e49]
          - listitem [ref=e51]:
            - link "Image Tools" [ref=e52] [cursor=pointer]:
              - /url: /image-tools
            - img [ref=e54]
          - listitem [ref=e56]:
            - generic [ref=e57]: Compressor
      - generic [ref=e58]:
        - generic [ref=e60]:
          - generic [ref=e61]: Image Compressor
          - generic [ref=e62]: Free
        - heading "Compress images online — free and private." [level=1] [ref=e64]
        - paragraph [ref=e66]: Drop a JPEG, PNG, WebP, AVIF, GIF, SVG, or HEIC — or five hundred of them — and let our browser-based encoders shrink them down. No uploads, no server, no sign-up. Your photos stay on your device.
    - generic [ref=e68]:
      - region "Upload images" [ref=e70]:
        - button "Drop images, click to browse, or paste from clipboard" [ref=e71] [cursor=pointer]:
          - img [ref=e73]
          - generic [ref=e76]:
            - paragraph [ref=e77]: Drop images here to start
            - paragraph [ref=e78]:
              - button "Browse files" [ref=e79]
              - generic [ref=e80]: ·
              - button "Pick a folder" [ref=e81]
              - generic [ref=e82]: ·
              - button "Paste from clipboard" [ref=e83]
          - list "Supported formats" [ref=e84]:
            - listitem [ref=e85]: JPG
            - listitem [ref=e86]: PNG
            - listitem [ref=e87]: WebP
            - listitem [ref=e88]: AVIF
            - listitem [ref=e89]: GIF
            - listitem [ref=e90]: SVG
            - listitem [ref=e91]: HEIC
      - region "Compression settings" [ref=e93]:
        - generic [ref=e94]:
          - generic [ref=e95]:
            - paragraph [ref=e96]: Settings
            - heading "Compression" [level=2] [ref=e97]
          - generic [ref=e99]: Saved locally
        - radiogroup "Compression mode" [ref=e100]:
          - radio "Auto Balanced. Best encoder per image." [checked] [ref=e101] [cursor=pointer]:
            - generic [ref=e102]: Auto
            - generic [ref=e103]: Balanced. Best encoder per image.
          - radio "Maximum Smallest file. Visual diffs possible." [ref=e104] [cursor=pointer]:
            - generic [ref=e105]: Maximum
            - generic [ref=e106]: Smallest file. Visual diffs possible.
          - radio "High quality Largest savings, no visible loss." [ref=e107] [cursor=pointer]:
            - generic [ref=e108]: High quality
            - generic [ref=e109]: Largest savings, no visible loss.
          - radio "Custom Tune everything yourself." [ref=e110] [cursor=pointer]:
            - generic [ref=e111]: Custom
            - generic [ref=e112]: Tune everything yourself.
      - region "Upload queue" [ref=e114]:
        - generic [ref=e115]:
          - generic [ref=e116]:
            - heading "Queue" [level=2] [ref=e117]
            - paragraph [ref=e118]: No images yet
          - button "+ Add more" [ref=e120] [cursor=pointer]
        - generic [ref=e121]:
          - img [ref=e122]
          - paragraph [ref=e126]: Your queue is empty
          - paragraph [ref=e127]: Drop images anywhere in this page, or use the buttons above.
    - generic [ref=e130]:
      - heading "The most capable browser-based image compressor." [level=2] [ref=e131]
      - paragraph [ref=e132]: This tool compresses images using industry-leading encoders compiled to WebAssembly — mozJPEG for JPEG, libwebp for WebP, libaom for AVIF, and optimized deflate for PNG. Every format gets its own specialized encoder tuned for maximum compression efficiency. Unlike server-based tools that upload your images to a remote data centre, all processing happens locally in your browser. Your images never travel across the internet — they stay on your device from the moment you drop them until the moment you download the compressed result.
      - paragraph [ref=e133]: A typical 8-megapixel photo from a modern smartphone is 4-6 MB. Compressed at quality 80, the same image becomes 200-600 KB — a 90% reduction — with no visible difference at normal viewing distances. For websites, this means dramatically faster load times, lower bandwidth costs, and better Core Web Vitals scores. For email attachments, it means your photos arrive sharp and well within attachment limits. For social media, it means uploads that process instantly instead of hanging on "uploading."
      - heading "Format-specific compression" [level=3] [ref=e134]
      - paragraph [ref=e135]: Each image format has different strengths and optimal use cases. JPEG is ideal for photographs and complex images with smooth gradients — portraits, landscapes, and product shots. PNG excels at images with sharp edges, text overlays, and transparency — logos, screenshots, and UI elements. WebP offers the best all-around balance with 25-35% smaller files than JPEG at the same quality, plus transparency and animation support. AVIF represents the state of the art with 30-50% better compression than WebP, HDR support, and wide colour gamut. GIF is best kept for simple animations; converting to WebP or AVIF typically reduces file size by 60-90%.
      - heading "Compression modes explained" [level=3] [ref=e136]
      - paragraph [ref=e137]:
        - text: Our compressor offers three modes to match your workflow.
        - strong [ref=e138]: Auto mode
        - text: applies heuristic defaults — quality 80, metadata stripping, and format-appropriate defaults — for a one-click compress experience.
        - strong [ref=e139]: Custom mode
        - text: gives you full control over quality (1-100), output format, resize dimensions, and metadata preservation.
        - strong [ref=e140]: Target-size mode
        - text: automatically finds the optimal quality setting to hit a specific file size target — for example, compress all images to under 500 KB for email attachments. This mode uses a binary search algorithm to find the highest quality that stays within your limit.
      - heading "Batch processing and parallel compression" [level=3] [ref=e141]
      - paragraph [ref=e142]: "Our compressor processes images using all available CPU cores via Web Workers. A batch of 50 images is split across cores and compressed simultaneously, completing in seconds rather than minutes. There is no hard limit on the number of images you can process at once — the only constraint is your device's available memory. The queue is fully interactive: you can remove individual images, adjust settings per-file, or apply the same settings to everything. When processing is complete, download individual files or the entire batch as a structured ZIP archive that preserves your folder organisation."
      - heading "Metadata handling and privacy" [level=3] [ref=e143]
      - paragraph [ref=e144]: Images carry hidden metadata that most people never see. EXIF data from cameras includes make and model, lens and focal length, aperture, shutter speed, ISO, and GPS coordinates. IPTC and XMP metadata contain captions, keywords, copyright, and author information. Our compressor can strip all of this automatically — useful for privacy when sharing images online — or preserve it when copyright and provenance must be maintained.
      - heading "A complete image optimization workflow" [level=3] [ref=e145]
      - paragraph [ref=e146]:
        - text: Image compression is most effective as part of a broader optimization pipeline. Start by
        - link "resizing" [ref=e147] [cursor=pointer]:
          - /url: /tools/resizer/
        - text: images to their display dimensions — serving a 4000px-wide image in a 600px-wide slot wastes bandwidth. Then
        - link "crop" [ref=e148] [cursor=pointer]:
          - /url: /tools/cropper/
        - text: to the exact aspect ratio you need. Apply the appropriate compression settings for your output format. Finally,
        - link "convert" [ref=e149] [cursor=pointer]:
          - /url: /tools/converter/
        - text: to a modern format like WebP or AVIF if supported. Our tool ecosystem covers every step of this pipeline, all running locally in your browser with no uploads required.
      - paragraph [ref=e150]: The real-world impact of image compression is substantial. A photography portfolio with 50 full-resolution images at 5 MB each totals 250 MB. Compressing each to 500 KB brings that down to 25 MB — a 10x reduction that turns a sluggish gallery into a snappy one. An e-commerce catalogue with 1,000 product images at 2 MB each drops from 2 GB to roughly 200 MB. A news site serving 500,000 article views per month with three images per article saves approximately 3 TB of bandwidth monthly — cutting CDN costs by hundreds of dollars. For email marketing, reducing a hero image from 1.5 MB to 300 KB means it renders instantly instead of showing a broken placeholder while the recipient waits. Social media managers compressing batches of 30-50 images before uploading can cut monthly bandwidth from several gigabytes to a few hundred megabytes, keeping team workflows fast and cloud storage bills low.
      - paragraph [ref=e151]: Understanding which format to use for which image type is the difference between good compression and great compression. High-detail photographs — landscapes with foliage, cityscapes with brickwork, or macro shots with fine texture — benefit most from quality settings of 85-95 in JPEG, WebP, or AVIF. Smooth-gradient images like portraits, skies, or product shots on seamless backgrounds compress extremely well at quality 60-75 because large areas of similar colour are efficiently encoded. Screenshots and images with text overlays should use PNG with lossless compression or WebP with alpha channel to preserve sharp edges and prevent the blocking artefacts that JPEG introduces around high-contrast boundaries. Icons and simple graphics with fewer than 256 colours compress best as 8-bit PNG or WebP with palette reduction. Matching the format and quality to the image content is the most impactful optimisation you can make — and our compressor gives you the tools and preview to get it right every time.
      - heading "How to compress images — step by step" [level=3] [ref=e152]
      - paragraph [ref=e153]:
        - strong [ref=e154]: 1. Drop your images.
        - text: Drag files onto the upload area or click to browse.
        - strong [ref=e155]: 2. Choose your mode.
        - text: Auto for one-click, Custom for full control, or Target-size for a specific file size.
        - strong [ref=e156]: 3. Preview.
        - text: Drag the comparison slider to verify quality on any image.
        - strong [ref=e157]: 4. Download.
        - text: Save individual files or everything as a ZIP.
      - paragraph [ref=e158]:
        - text: Need format-specific help? Try our dedicated
        - link "JPEG compressor" [ref=e159] [cursor=pointer]:
          - /url: /compress-jpeg/
        - text: ","
        - link "PNG compressor" [ref=e160] [cursor=pointer]:
          - /url: /compress-png/
        - text: ","
        - link "WebP compressor" [ref=e161] [cursor=pointer]:
          - /url: /compress-webp/
        - text: ", and"
        - link "AVIF compressor" [ref=e162] [cursor=pointer]:
          - /url: /compress-avif/
        - text: pages. For batch jobs, use the
        - link "bulk compressor" [ref=e163] [cursor=pointer]:
          - /url: /bulk-image-compressor/
        - text: . Compare formats with our
        - link "WebP vs AVIF comparison" [ref=e164] [cursor=pointer]:
          - /url: /webp-vs-avif-compression/
        - text: and
        - link "lossy vs lossless guide" [ref=e165] [cursor=pointer]:
          - /url: /lossy-vs-lossless-compression/
        - text: .
    - generic [ref=e167]:
      - generic [ref=e168]:
        - heading "All image tools" [level=2] [ref=e169]
        - paragraph [ref=e170]: Compress, resize, crop, convert, and more — all in your browser.
      - generic [ref=e171]:
        - link "Compress JPEG Optimize JPEG images with mozJPEG" [ref=e173] [cursor=pointer]:
          - /url: /compress-jpeg/
          - heading "Compress JPEG" [level=3] [ref=e174]
          - paragraph [ref=e175]: Optimize JPEG images with mozJPEG
        - link "Compress PNG Lossless and lossy PNG compression" [ref=e177] [cursor=pointer]:
          - /url: /compress-png/
          - heading "Compress PNG" [level=3] [ref=e178]
          - paragraph [ref=e179]: Lossless and lossy PNG compression
        - link "Compress WebP WebP optimization with libwebp" [ref=e181] [cursor=pointer]:
          - /url: /compress-webp/
          - heading "Compress WebP" [level=3] [ref=e182]
          - paragraph [ref=e183]: WebP optimization with libwebp
        - link "Compress AVIF AVIF encoding with the AV1 codec" [ref=e185] [cursor=pointer]:
          - /url: /compress-avif/
          - heading "Compress AVIF" [level=3] [ref=e186]
          - paragraph [ref=e187]: AVIF encoding with the AV1 codec
        - link "Image Compressor All-in-one image compression" [ref=e189] [cursor=pointer]:
          - /url: /image-compressor/
          - heading "Image Compressor" [level=3] [ref=e190]
          - paragraph [ref=e191]: All-in-one image compression
        - link "Email Compressor Compress images for email attachments" [ref=e193] [cursor=pointer]:
          - /url: /compress-for-email/
          - heading "Email Compressor" [level=3] [ref=e194]
          - paragraph [ref=e195]: Compress images for email attachments
        - link "WhatsApp Compressor Optimize images for WhatsApp sharing" [ref=e197] [cursor=pointer]:
          - /url: /compress-for-whatsapp/
          - heading "WhatsApp Compressor" [level=3] [ref=e198]
          - paragraph [ref=e199]: Optimize images for WhatsApp sharing
        - link "Instagram Compressor Resize and compress for Instagram" [ref=e201] [cursor=pointer]:
          - /url: /compress-for-instagram/
          - heading "Instagram Compressor" [level=3] [ref=e202]
          - paragraph [ref=e203]: Resize and compress for Instagram
        - link "Resize Image Resize to exact dimensions or aspect ratios" [ref=e205] [cursor=pointer]:
          - /url: /tools/resizer/
          - heading "Resize Image" [level=3] [ref=e206]
          - paragraph [ref=e207]: Resize to exact dimensions or aspect ratios
        - link "Crop Image Crop with preset ratios or freeform" [ref=e209] [cursor=pointer]:
          - /url: /tools/cropper/
          - heading "Crop Image" [level=3] [ref=e210]
          - paragraph [ref=e211]: Crop with preset ratios or freeform
        - link "Convert Image Convert between JPEG, PNG, WebP, AVIF" [ref=e213] [cursor=pointer]:
          - /url: /tools/converter/
          - heading "Convert Image" [level=3] [ref=e214]
          - paragraph [ref=e215]: Convert between JPEG, PNG, WebP, AVIF
        - link "Rotate Image Rotate 90°, 180°, 270°, or custom angle" [ref=e217] [cursor=pointer]:
          - /url: /tools/rotator/
          - heading "Rotate Image" [level=3] [ref=e218]
          - paragraph [ref=e219]: Rotate 90°, 180°, 270°, or custom angle
        - link "Flip Image Flip horizontally, vertically, or both" [ref=e221] [cursor=pointer]:
          - /url: /tools/flipper/
          - heading "Flip Image" [level=3] [ref=e222]
          - paragraph [ref=e223]: Flip horizontally, vertically, or both
        - link "JPEG vs PNG Compare JPEG and PNG compression formats" [ref=e225] [cursor=pointer]:
          - /url: /jpeg-vs-png-compression/
          - heading "JPEG vs PNG" [level=3] [ref=e226]
          - paragraph [ref=e227]: Compare JPEG and PNG compression formats
    - generic [ref=e229]:
      - generic [ref=e230]:
        - heading "Related compressor tools" [level=2] [ref=e231]
        - paragraph [ref=e232]: Optimize your images for any format, platform, or file size.
      - generic [ref=e233]:
        - link "Image Compressor General image compression for all formats" [ref=e235] [cursor=pointer]:
          - /url: /image-compressor/
          - heading "Image Compressor" [level=3] [ref=e236]
          - paragraph [ref=e237]: General image compression for all formats
        - link "Compress JPEG JPEG optimization with mozJPEG" [ref=e239] [cursor=pointer]:
          - /url: /compress-jpeg/
          - heading "Compress JPEG" [level=3] [ref=e240]
          - paragraph [ref=e241]: JPEG optimization with mozJPEG
        - link "Compress PNG PNG compression with lossless and lossy" [ref=e243] [cursor=pointer]:
          - /url: /compress-png/
          - heading "Compress PNG" [level=3] [ref=e244]
          - paragraph [ref=e245]: PNG compression with lossless and lossy
        - link "Compress WebP WebP optimization with libwebp" [ref=e247] [cursor=pointer]:
          - /url: /compress-webp/
          - heading "Compress WebP" [level=3] [ref=e248]
          - paragraph [ref=e249]: WebP optimization with libwebp
        - link "Compress AVIF AVIF encoding with libaom" [ref=e251] [cursor=pointer]:
          - /url: /compress-avif/
          - heading "Compress AVIF" [level=3] [ref=e252]
          - paragraph [ref=e253]: AVIF encoding with libaom
        - link "Compress to 100KB Target file size compression" [ref=e255] [cursor=pointer]:
          - /url: /image-compressor-100kb/
          - heading "Compress to 100KB" [level=3] [ref=e256]
          - paragraph [ref=e257]: Target file size compression
        - link "For Discord Compress images for Discord" [ref=e259] [cursor=pointer]:
          - /url: /image-compressor-for-discord/
          - heading "For Discord" [level=3] [ref=e260]
          - paragraph [ref=e261]: Compress images for Discord
        - link "For Email Compress images for email attachments" [ref=e263] [cursor=pointer]:
          - /url: /compress-for-email/
          - heading "For Email" [level=3] [ref=e264]
          - paragraph [ref=e265]: Compress images for email attachments
        - link "For WhatsApp Optimize images for WhatsApp" [ref=e267] [cursor=pointer]:
          - /url: /compress-for-whatsapp/
          - heading "For WhatsApp" [level=3] [ref=e268]
          - paragraph [ref=e269]: Optimize images for WhatsApp
        - link "For Instagram Resize and compress for Instagram" [ref=e271] [cursor=pointer]:
          - /url: /compress-for-instagram/
          - heading "For Instagram" [level=3] [ref=e272]
          - paragraph [ref=e273]: Resize and compress for Instagram
        - link "Bulk Compressor Batch compress hundreds of images" [ref=e275] [cursor=pointer]:
          - /url: /bulk-image-compressor/
          - heading "Bulk Compressor" [level=3] [ref=e276]
          - paragraph [ref=e277]: Batch compress hundreds of images
        - link "JPEG vs PNG Compare JPEG and PNG compression" [ref=e279] [cursor=pointer]:
          - /url: /jpeg-vs-png-compression/
          - heading "JPEG vs PNG" [level=3] [ref=e280]
          - paragraph [ref=e281]: Compare JPEG and PNG compression
    - generic [ref=e283]:
      - heading "Frequently asked questions" [level=2] [ref=e285]
      - list [ref=e287]:
        - listitem [ref=e288]:
          - group [ref=e289]:
            - generic "What image formats can I compress?" [ref=e290] [cursor=pointer]:
              - generic [ref=e291]:
                - generic [ref=e292]: "01"
                - generic [ref=e293]: What image formats can I compress?
              - img [ref=e295]
        - listitem [ref=e296]:
          - group [ref=e297]:
            - generic "How much can you compress an image?" [ref=e298] [cursor=pointer]:
              - generic [ref=e299]:
                - generic [ref=e300]: "02"
                - generic [ref=e301]: How much can you compress an image?
              - img [ref=e303]
        - listitem [ref=e304]:
          - group [ref=e305]:
            - generic "Does image compression lose quality?" [ref=e306] [cursor=pointer]:
              - generic [ref=e307]:
                - generic [ref=e308]: "03"
                - generic [ref=e309]: Does image compression lose quality?
              - img [ref=e311]
        - listitem [ref=e312]:
          - group [ref=e313]:
            - generic "What is the best image quality setting?" [ref=e314] [cursor=pointer]:
              - generic [ref=e315]:
                - generic [ref=e316]: "04"
                - generic [ref=e317]: What is the best image quality setting?
              - img [ref=e319]
        - listitem [ref=e320]:
          - group [ref=e321]:
            - generic "Can I batch compress multiple images?" [ref=e322] [cursor=pointer]:
              - generic [ref=e323]:
                - generic [ref=e324]: "05"
                - generic [ref=e325]: Can I batch compress multiple images?
              - img [ref=e327]
        - listitem [ref=e328]:
          - group [ref=e329]:
            - generic "Are my images uploaded to a server?" [ref=e330] [cursor=pointer]:
              - generic [ref=e331]:
                - generic [ref=e332]: "06"
                - generic [ref=e333]: Are my images uploaded to a server?
              - img [ref=e335]
    - generic [ref=e338]:
      - paragraph [ref=e339]: Get started
      - heading "Ready to compress your images?" [level=2] [ref=e340]
      - paragraph [ref=e341]: Free. Unlimited. Your files never leave your device.
  - contentinfo [ref=e342]:
    - generic [ref=e343]:
      - generic [ref=e344]:
        - link "ToolBox Image — Home" [ref=e345] [cursor=pointer]:
          - /url: /
          - img [ref=e346]
          - generic [ref=e349]: ToolBox Image
        - paragraph [ref=e350]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e351]:
        - generic [ref=e352]:
          - heading "Tools" [level=4] [ref=e353]
          - list [ref=e354]:
            - listitem [ref=e355]:
              - link "Compressor" [ref=e356] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e357]:
              - link "Rotate Image" [ref=e358] [cursor=pointer]:
                - /url: /tools/rotator/
            - listitem [ref=e359]:
              - link "Format Converter" [ref=e360] [cursor=pointer]:
                - /url: /tools/converter/
            - listitem [ref=e361]:
              - link "Image Resizer" [ref=e362] [cursor=pointer]:
                - /url: /tools/resizer/
            - listitem [ref=e363]:
              - link "Image Cropper" [ref=e364] [cursor=pointer]:
                - /url: /tools/cropper/
            - listitem [ref=e365]:
              - link "All Image Tools" [ref=e366] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e367]:
          - heading "Resources" [level=4] [ref=e368]
          - list [ref=e369]:
            - listitem [ref=e370]:
              - link "Blog" [ref=e371] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e372]:
              - link "FAQ" [ref=e373] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e374]:
          - heading "Company" [level=4] [ref=e375]
          - list [ref=e376]:
            - listitem [ref=e377]:
              - link "About" [ref=e378] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e379]:
              - link "Support" [ref=e380] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e381]:
              - link "Contact" [ref=e382] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e383]:
              - link "Privacy" [ref=e384] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e385]:
              - link "Terms" [ref=e386] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e387]:
      - paragraph [ref=e388]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e389]:
        - button "Select language" [ref=e391] [cursor=pointer]:
          - img [ref=e392]
          - generic [ref=e395]: EN
          - img [ref=e396]
        - paragraph [ref=e398]: All systems operational
  - region "Notifications"
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import * as path from 'path';
  3   | import * as fs from 'fs';
  4   | 
  5   | const TEST_IMAGE = path.resolve('public/images/demo-before.jpg');
  6   | const EMPTY_FILE = path.resolve('e2e/fixtures/empty.txt');
  7   | const INVALID_FILE = path.resolve('e2e/fixtures/not-an-image.txt');
  8   | 
  9   | const MAGIC: Record<string, number[]> = {
  10  |   jpeg: [0xff, 0xd8, 0xff],
  11  |   png: [0x89, 0x50, 0x4e, 0x47],
  12  | };
  13  | 
  14  | function checkMagic(buffer: Buffer, format: string): boolean {
  15  |   const expected = MAGIC[format];
  16  |   if (!expected) return true;
  17  |   return expected.every((b, i) => buffer[i] === b);
  18  | }
  19  | 
  20  | async function collectErrors(page: any) {
  21  |   const errors: string[] = [];
  22  |   page.on('console', (msg: any) => { if (msg.type() === 'error') errors.push(msg.text()); });
  23  |   page.on('pageerror', (err: any) => errors.push(err.message));
  24  |   return errors;
  25  | }
  26  | 
  27  | async function uploadViaInput(page: any, filePath: string) {
  28  |   await page.locator('[data-action="file-input"]').setInputFiles(filePath);
  29  | }
  30  | 
  31  | async function waitForImgLoaded(page: any, selector: string) {
  32  |   await page.waitForFunction(
  33  |     (sel: string) => {
  34  |       const img = document.querySelector(sel) as HTMLImageElement | null;
  35  |       return img?.getAttribute('src') && img.naturalWidth > 0 && img.naturalHeight > 0;
  36  |     },
  37  |     selector,
  38  |     { timeout: 15000 }
  39  |   );
  40  | }
  41  | 
  42  | async function waitForImgChanged(page: any, selector: string, origW: number, origH: number) {
  43  |   await page.waitForFunction(
  44  |     ({ sel, ow, oh }: { sel: string; ow: number; oh: number }) => {
  45  |       const img = document.querySelector(sel) as HTMLImageElement | null;
  46  |       return img && img.naturalWidth > 0 && (img.naturalWidth !== ow || img.naturalHeight !== oh);
  47  |     },
  48  |     { sel: selector, ow: origW, oh: origH },
  49  |     { timeout: 15000 }
  50  |   );
  51  | }
  52  | 
  53  | async function captureDownload(page: any, triggerLocator: any) {
  54  |   const downloadPromise = page.waitForEvent('download');
  55  |   await triggerLocator.click();
  56  | 
  57  |   const download = await downloadPromise;
  58  |   const suggestedName = download.suggestedFilename();
  59  |   const filePath = await download.path();
  60  |   expect(filePath).toBeTruthy();
  61  | 
  62  |   const buffer = fs.readFileSync(filePath!);
  63  |   expect(buffer.length).toBeGreaterThan(100);
  64  | 
  65  |   return { suggestedName, buffer };
  66  | }
  67  | 
  68  | test.beforeAll(() => {
  69  |   const dir = path.dirname(EMPTY_FILE);
  70  |   if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  71  |   if (!fs.existsSync(EMPTY_FILE)) fs.writeFileSync(EMPTY_FILE, '');
  72  |   if (!fs.existsSync(INVALID_FILE)) fs.writeFileSync(INVALID_FILE, 'this is not an image file');
  73  | });
  74  | 
  75  | test.describe('Image Compressor tool', () => {
  76  |   test('upload zone is visible', async ({ page }) => {
  77  |     await page.goto('/compressor/', { waitUntil: 'load' });
  78  |     await expect(page.locator('#upload-dropzone')).toBeVisible({ timeout: 10000 });
  79  |   });
  80  | 
  81  |   test('no console errors on load', async ({ page }) => {
  82  |     const errors = await collectErrors(page);
  83  |     await page.goto('/compressor/', { waitUntil: 'load' });
> 84  |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
  85  |   });
  86  | 
  87  |   test('image-compressor page renders upload zone', async ({ page }) => {
  88  |     await page.goto('/image-compressor/', { waitUntil: 'load' });
  89  |     await expect(page.locator('#upload-dropzone')).toBeVisible({ timeout: 10000 });
  90  |   });
  91  | 
  92  |   test('image-compressor page has no console errors', async ({ page }) => {
  93  |     const errors = await collectErrors(page);
  94  |     await page.goto('/image-compressor/', { waitUntil: 'load' });
  95  |     expect(errors).toEqual([]);
  96  |   });
  97  | });
  98  | 
  99  | test.describe('Image Rotator tool', () => {
  100 |   test('upload zone is visible', async ({ page }) => {
  101 |     await page.goto('/tools/rotator/', { waitUntil: 'load' });
  102 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  103 |   });
  104 | 
  105 |   test('no console errors on load', async ({ page }) => {
  106 |     const errors = await collectErrors(page);
  107 |     await page.goto('/tools/rotator/', { waitUntil: 'load' });
  108 |     expect(errors).toEqual([]);
  109 |   });
  110 | 
  111 |   test('rotates image 90° and downloads result', async ({ page }) => {
  112 |     await page.goto('/tools/rotator/', { waitUntil: 'load' });
  113 |     await uploadViaInput(page, TEST_IMAGE);
  114 |     await waitForImgLoaded(page, '[data-rotator-original-img]');
  115 | 
  116 |     const origDims = await page.evaluate(() => {
  117 |       const img = document.querySelector('[data-rotator-original-img]') as HTMLImageElement;
  118 |       return { w: img.naturalWidth, h: img.naturalHeight };
  119 |     });
  120 |     expect(origDims.w).toBe(1200);
  121 |     expect(origDims.h).toBe(800);
  122 | 
  123 |     const preset = page.locator('[data-rotator-preset="90"]');
  124 |     await preset.click();
  125 | 
  126 |     await waitForImgChanged(page, '[data-rotator-result-img]', origDims.w, origDims.h);
  127 | 
  128 |     const resultDims = await page.evaluate(() => {
  129 |       const img = document.querySelector('[data-rotator-result-img]') as HTMLImageElement;
  130 |       return { w: img.naturalWidth, h: img.naturalHeight };
  131 |     });
  132 |     expect(resultDims.w).toBe(800);
  133 |     expect(resultDims.h).toBe(1200);
  134 | 
  135 |     const { suggestedName, buffer } = await captureDownload(
  136 |       page,
  137 |       page.locator('[data-rotator-download-btn]')
  138 |     );
  139 |     expect(suggestedName).toMatch(/demo-before_edited\.(jpg|png)$/i);
  140 |     expect(checkMagic(buffer, 'png')).toBe(true);
  141 |   });
  142 | 
  143 |   test('rejects invalid file upload', async ({ page }) => {
  144 |     const errors = await collectErrors(page);
  145 |     await page.goto('/tools/rotator/', { waitUntil: 'load' });
  146 |     await uploadViaInput(page, INVALID_FILE);
  147 |     const errorEl = page.locator('[data-tool-errors]');
  148 |     await expect(errorEl).not.toBeHidden({ timeout: 5000 });
  149 |     expect(errors).toEqual([]);
  150 |   });
  151 | });
  152 | 
  153 | test.describe('Image Converter tool', () => {
  154 |   test('upload zone is visible', async ({ page }) => {
  155 |     await page.goto('/tools/converter/', { waitUntil: 'load' });
  156 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  157 |   });
  158 | 
  159 |   test('no console errors on load', async ({ page }) => {
  160 |     const errors = await collectErrors(page);
  161 |     await page.goto('/tools/converter/', { waitUntil: 'load' });
  162 |     expect(errors).toEqual([]);
  163 |   });
  164 | 
  165 |   test('converts JPEG to PNG and downloads valid PNG', async ({ page }) => {
  166 |     await page.goto('/tools/converter/', { waitUntil: 'load' });
  167 |     await uploadViaInput(page, TEST_IMAGE);
  168 |     await waitForImgLoaded(page, '[data-converter-original]');
  169 | 
  170 |     const pngBtn = page.locator('[data-converter-format="png"]');
  171 |     await pngBtn.click();
  172 |     await waitForImgLoaded(page, '[data-converter-result]');
  173 | 
  174 |     const { suggestedName, buffer } = await captureDownload(
  175 |       page,
  176 |       page.locator('[data-converter-download-btn]')
  177 |     );
  178 |     expect(suggestedName).toMatch(/\.png$/i);
  179 |     expect(checkMagic(buffer, 'png')).toBe(true);
  180 |   });
  181 | 
  182 |   test('rejects invalid file upload', async ({ page }) => {
  183 |     const errors = await collectErrors(page);
  184 |     await page.goto('/tools/converter/', { waitUntil: 'load' });
```