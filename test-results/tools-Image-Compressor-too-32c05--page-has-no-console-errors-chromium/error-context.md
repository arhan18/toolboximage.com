# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Compressor tool >> image-compressor page has no console errors
- Location: e2e/tools.spec.ts:92:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 15

- Array []
+ Array [
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "Unexpected end of JSON input",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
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
            - generic [ref=e57]: Image Compressor
      - generic [ref=e58]:
        - generic [ref=e60]:
          - generic [ref=e61]: Image Compressor
          - generic [ref=e62]: Free
        - heading "Free online image compressor." [level=1] [ref=e64]
        - paragraph [ref=e66]: Unlimited batch image compression — entirely in your browser. Compress JPG, PNG, WebP, AVIF, GIF, SVG, and HEIC images with no caps, no uploads, and no sign-up. Drop a folder of 500 photos and we will handle the queue in parallel on your device.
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
      - heading "The best free image compressor online." [level=2] [ref=e131]
      - paragraph [ref=e132]: "Most free image compressors have a catch: they upload your images to a server, limit you to a handful of files, slap watermarks on the output, or ask for your email before letting you download. ToolBox Image is different because it does not have a server. The entire compressor — decoding, re-encoding, resizing, metadata stripping — runs in your browser via WebAssembly. Your images stay on your machine, period."
      - paragraph [ref=e133]: This architecture means there are no file size limits (other than what your device can handle in memory), no queue caps, and no premium tier. You can drag in a folder of 200 high-resolution photos and compress them all at once. The compressor uses Mozilla's mozJPEG for JPEG, Google's libwebp for WebP, and libaom for AVIF — all compiled to WebAssembly for native-level performance. It also supports format conversion, so you can drop a folder full of HEIC photos from an iPhone and export them all as JPEG or WebP in one batch.
      - heading "Why use an online image compressor?" [level=3] [ref=e134]
      - paragraph [ref=e135]: Images make up the majority of bytes on the average web page. Compressing them is the single highest-impact optimisation you can make — it improves page load times, reduces bandwidth costs, and creates a better experience for visitors on slow connections. Beyond the web, compressed images take up less storage space on your phone or computer and upload faster to social media, email attachments, and cloud services. A typical photo from a modern smartphone is 4-8 MB. Compressed for the web, the same photo is 200-600 KB — a 90% reduction with no visible quality loss.
      - paragraph [ref=e136]:
        - text: ToolBox Image handles all major formats in a single interface. You do not need separate tools for JPEG, PNG, and WebP — just drop everything into one queue, pick your settings, and download the results. Each image gets its own before-and-after comparison so you can verify quality before saving. For format-specific needs, check our dedicated
        - link "JPEG compressor" [ref=e137] [cursor=pointer]:
          - /url: /compress-jpeg/
        - text: ","
        - link "PNG compressor" [ref=e138] [cursor=pointer]:
          - /url: /compress-png/
        - text: ","
        - link "WebP compressor" [ref=e139] [cursor=pointer]:
          - /url: /compress-webp/
        - text: ", and"
        - link "AVIF compressor" [ref=e140] [cursor=pointer]:
          - /url: /compress-avif/
        - text: pages.
      - heading "Privacy you can trust" [level=3] [ref=e141]
      - paragraph [ref=e142]: Every image you compress stays on your device. There is no server to upload to, no database to store your files, and no analytics of what you compress. Because the encoder runs locally via WebAssembly, the only copies of your images are the ones you choose to save. This is especially important for sensitive documents, design assets, and personal photos — you get the utility of a powerful compressor with the privacy of a desktop application.
      - paragraph [ref=e143]: Processing is parallelized across all available CPU cores via Web Workers. A batch of 50 images compresses in seconds. The interface shows real-time progress, individual file comparisons, and a running tally of total bytes saved. There is no registration, no email collection, no limits on usage.
      - heading "Tips for best results" [level=3] [ref=e144]
      - paragraph [ref=e145]:
        - text: Use the Auto preset for most images — it picks the right format and quality for each file individually. For design assets that need pixel-perfect output, switch to Lossless mode. Use target-size mode when you need to hit a specific file size for a platform like Discord (
        - link "Discord compressor" [ref=e146] [cursor=pointer]:
          - /url: /image-compressor-for-discord/
        - text: ) or email (
        - link "100KB compressor" [ref=e147] [cursor=pointer]:
          - /url: /image-compressor-100kb/
        - text: ). For large batches, the
        - link "bulk compressor" [ref=e148] [cursor=pointer]:
          - /url: /bulk-image-compressor/
        - text: maintains folder structure and processes everything in parallel.
    - generic [ref=e150]:
      - generic [ref=e151]:
        - heading "All image tools" [level=2] [ref=e152]
        - paragraph [ref=e153]: Compress, resize, crop, convert, and more — all in your browser.
      - generic [ref=e154]:
        - link "Compress JPEG Optimize JPEG images with mozJPEG" [ref=e156] [cursor=pointer]:
          - /url: /compress-jpeg/
          - heading "Compress JPEG" [level=3] [ref=e157]
          - paragraph [ref=e158]: Optimize JPEG images with mozJPEG
        - link "Compress PNG Lossless and lossy PNG compression" [ref=e160] [cursor=pointer]:
          - /url: /compress-png/
          - heading "Compress PNG" [level=3] [ref=e161]
          - paragraph [ref=e162]: Lossless and lossy PNG compression
        - link "Compress WebP WebP optimization with libwebp" [ref=e164] [cursor=pointer]:
          - /url: /compress-webp/
          - heading "Compress WebP" [level=3] [ref=e165]
          - paragraph [ref=e166]: WebP optimization with libwebp
        - link "Compress AVIF AVIF encoding with the AV1 codec" [ref=e168] [cursor=pointer]:
          - /url: /compress-avif/
          - heading "Compress AVIF" [level=3] [ref=e169]
          - paragraph [ref=e170]: AVIF encoding with the AV1 codec
        - link "Image Compressor All-in-one image compression" [ref=e172] [cursor=pointer]:
          - /url: /image-compressor/
          - heading "Image Compressor" [level=3] [ref=e173]
          - paragraph [ref=e174]: All-in-one image compression
        - link "Email Compressor Compress images for email attachments" [ref=e176] [cursor=pointer]:
          - /url: /compress-for-email/
          - heading "Email Compressor" [level=3] [ref=e177]
          - paragraph [ref=e178]: Compress images for email attachments
        - link "WhatsApp Compressor Optimize images for WhatsApp sharing" [ref=e180] [cursor=pointer]:
          - /url: /compress-for-whatsapp/
          - heading "WhatsApp Compressor" [level=3] [ref=e181]
          - paragraph [ref=e182]: Optimize images for WhatsApp sharing
        - link "Instagram Compressor Resize and compress for Instagram" [ref=e184] [cursor=pointer]:
          - /url: /compress-for-instagram/
          - heading "Instagram Compressor" [level=3] [ref=e185]
          - paragraph [ref=e186]: Resize and compress for Instagram
        - link "Resize Image Resize to exact dimensions or aspect ratios" [ref=e188] [cursor=pointer]:
          - /url: /tools/resizer/
          - heading "Resize Image" [level=3] [ref=e189]
          - paragraph [ref=e190]: Resize to exact dimensions or aspect ratios
        - link "Crop Image Crop with preset ratios or freeform" [ref=e192] [cursor=pointer]:
          - /url: /tools/cropper/
          - heading "Crop Image" [level=3] [ref=e193]
          - paragraph [ref=e194]: Crop with preset ratios or freeform
        - link "Convert Image Convert between JPEG, PNG, WebP, AVIF" [ref=e196] [cursor=pointer]:
          - /url: /tools/converter/
          - heading "Convert Image" [level=3] [ref=e197]
          - paragraph [ref=e198]: Convert between JPEG, PNG, WebP, AVIF
        - link "Rotate Image Rotate 90°, 180°, 270°, or custom angle" [ref=e200] [cursor=pointer]:
          - /url: /tools/rotator/
          - heading "Rotate Image" [level=3] [ref=e201]
          - paragraph [ref=e202]: Rotate 90°, 180°, 270°, or custom angle
        - link "Flip Image Flip horizontally, vertically, or both" [ref=e204] [cursor=pointer]:
          - /url: /tools/flipper/
          - heading "Flip Image" [level=3] [ref=e205]
          - paragraph [ref=e206]: Flip horizontally, vertically, or both
        - link "JPEG vs PNG Compare JPEG and PNG compression formats" [ref=e208] [cursor=pointer]:
          - /url: /jpeg-vs-png-compression/
          - heading "JPEG vs PNG" [level=3] [ref=e209]
          - paragraph [ref=e210]: Compare JPEG and PNG compression formats
    - generic [ref=e212]:
      - generic [ref=e213]:
        - heading "Related compressor tools" [level=2] [ref=e214]
        - paragraph [ref=e215]: Optimize your images for any format, platform, or file size.
      - generic [ref=e216]:
        - link "Image Compressor General image compression for all formats" [ref=e218] [cursor=pointer]:
          - /url: /image-compressor/
          - heading "Image Compressor" [level=3] [ref=e219]
          - paragraph [ref=e220]: General image compression for all formats
        - link "Compress JPEG JPEG optimization with mozJPEG" [ref=e222] [cursor=pointer]:
          - /url: /compress-jpeg/
          - heading "Compress JPEG" [level=3] [ref=e223]
          - paragraph [ref=e224]: JPEG optimization with mozJPEG
        - link "Compress PNG PNG compression with lossless and lossy" [ref=e226] [cursor=pointer]:
          - /url: /compress-png/
          - heading "Compress PNG" [level=3] [ref=e227]
          - paragraph [ref=e228]: PNG compression with lossless and lossy
        - link "Compress WebP WebP optimization with libwebp" [ref=e230] [cursor=pointer]:
          - /url: /compress-webp/
          - heading "Compress WebP" [level=3] [ref=e231]
          - paragraph [ref=e232]: WebP optimization with libwebp
        - link "Compress AVIF AVIF encoding with libaom" [ref=e234] [cursor=pointer]:
          - /url: /compress-avif/
          - heading "Compress AVIF" [level=3] [ref=e235]
          - paragraph [ref=e236]: AVIF encoding with libaom
        - link "Compress to 100KB Target file size compression" [ref=e238] [cursor=pointer]:
          - /url: /image-compressor-100kb/
          - heading "Compress to 100KB" [level=3] [ref=e239]
          - paragraph [ref=e240]: Target file size compression
        - link "For Discord Compress images for Discord" [ref=e242] [cursor=pointer]:
          - /url: /image-compressor-for-discord/
          - heading "For Discord" [level=3] [ref=e243]
          - paragraph [ref=e244]: Compress images for Discord
        - link "For Email Compress images for email attachments" [ref=e246] [cursor=pointer]:
          - /url: /compress-for-email/
          - heading "For Email" [level=3] [ref=e247]
          - paragraph [ref=e248]: Compress images for email attachments
        - link "For WhatsApp Optimize images for WhatsApp" [ref=e250] [cursor=pointer]:
          - /url: /compress-for-whatsapp/
          - heading "For WhatsApp" [level=3] [ref=e251]
          - paragraph [ref=e252]: Optimize images for WhatsApp
        - link "For Instagram Resize and compress for Instagram" [ref=e254] [cursor=pointer]:
          - /url: /compress-for-instagram/
          - heading "For Instagram" [level=3] [ref=e255]
          - paragraph [ref=e256]: Resize and compress for Instagram
        - link "Bulk Compressor Batch compress hundreds of images" [ref=e258] [cursor=pointer]:
          - /url: /bulk-image-compressor/
          - heading "Bulk Compressor" [level=3] [ref=e259]
          - paragraph [ref=e260]: Batch compress hundreds of images
        - link "JPEG vs PNG Compare JPEG and PNG compression" [ref=e262] [cursor=pointer]:
          - /url: /jpeg-vs-png-compression/
          - heading "JPEG vs PNG" [level=3] [ref=e263]
          - paragraph [ref=e264]: Compare JPEG and PNG compression
    - generic [ref=e266]:
      - heading "Frequently asked questions" [level=2] [ref=e268]
      - list [ref=e270]:
        - listitem [ref=e271]:
          - group [ref=e272]:
            - generic "What is an image compressor?" [ref=e273] [cursor=pointer]:
              - generic [ref=e274]:
                - generic [ref=e275]: "01"
                - generic [ref=e276]: What is an image compressor?
              - img [ref=e278]
        - listitem [ref=e279]:
          - group [ref=e280]:
            - generic "Is this image compressor really free?" [ref=e281] [cursor=pointer]:
              - generic [ref=e282]:
                - generic [ref=e283]: "02"
                - generic [ref=e284]: Is this image compressor really free?
              - img [ref=e286]
        - listitem [ref=e287]:
          - group [ref=e288]:
            - generic "What image formats are supported?" [ref=e289] [cursor=pointer]:
              - generic [ref=e290]:
                - generic [ref=e291]: "03"
                - generic [ref=e292]: What image formats are supported?
              - img [ref=e294]
        - listitem [ref=e295]:
          - group [ref=e296]:
            - generic "Are my images uploaded to a server?" [ref=e297] [cursor=pointer]:
              - generic [ref=e298]:
                - generic [ref=e299]: "04"
                - generic [ref=e300]: Are my images uploaded to a server?
              - img [ref=e302]
        - listitem [ref=e303]:
          - group [ref=e304]:
            - generic "How many images can I compress at once?" [ref=e305] [cursor=pointer]:
              - generic [ref=e306]:
                - generic [ref=e307]: "05"
                - generic [ref=e308]: How many images can I compress at once?
              - img [ref=e310]
        - listitem [ref=e311]:
          - group [ref=e312]:
            - generic "Does the compressor reduce image quality?" [ref=e313] [cursor=pointer]:
              - generic [ref=e314]:
                - generic [ref=e315]: "06"
                - generic [ref=e316]: Does the compressor reduce image quality?
              - img [ref=e318]
    - generic [ref=e321]:
      - paragraph [ref=e322]: Get started
      - heading "Ready to compress your images?" [level=2] [ref=e323]
      - paragraph [ref=e324]: Free. Unlimited. Your files never leave your device.
  - contentinfo [ref=e325]:
    - generic [ref=e326]:
      - generic [ref=e327]:
        - link "ToolBox Image — Home" [ref=e328] [cursor=pointer]:
          - /url: /
          - img [ref=e329]
          - generic [ref=e332]: ToolBox Image
        - paragraph [ref=e333]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e334]:
        - generic [ref=e335]:
          - heading "Tools" [level=4] [ref=e336]
          - list [ref=e337]:
            - listitem [ref=e338]:
              - link "Compressor" [ref=e339] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e340]:
              - link "Rotate Image" [ref=e341] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e342]:
              - link "Format Converter" [ref=e343] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e344]:
              - link "Image Resizer" [ref=e345] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e346]:
              - link "Image Cropper" [ref=e347] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e348]:
              - link "All Image Tools" [ref=e349] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e350]:
          - heading "Resources" [level=4] [ref=e351]
          - list [ref=e352]:
            - listitem [ref=e353]:
              - link "Blog" [ref=e354] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e355]:
              - link "FAQ" [ref=e356] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e357]:
          - heading "Company" [level=4] [ref=e358]
          - list [ref=e359]:
            - listitem [ref=e360]:
              - link "About" [ref=e361] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e362]:
              - link "Support" [ref=e363] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e364]:
              - link "Contact" [ref=e365] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e366]:
              - link "Privacy" [ref=e367] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e368]:
              - link "Terms" [ref=e369] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e370]:
      - paragraph [ref=e371]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e372]:
        - button "Select language" [ref=e374] [cursor=pointer]:
          - img [ref=e375]
          - generic [ref=e378]: EN
          - img [ref=e379]
        - paragraph [ref=e381]: All systems operational
  - generic [ref=e384]:
    - generic [ref=e386]:
      - link [ref=e387] [cursor=pointer]:
        - /url: //
      - generic [ref=e390]: "Crypto Casino: Check Out Now!"
    - generic [ref=e392]:
      - link [ref=e393] [cursor=pointer]:
        - /url: //
      - generic [ref=e396]: Crypto Roulette! Play Now!
    - generic [ref=e398]:
      - link [ref=e399] [cursor=pointer]:
        - /url: //
      - generic [ref=e402]: Europa Final — Watch without signup
    - generic [ref=e404]:
      - link [ref=e405] [cursor=pointer]:
        - /url: //
      - generic [ref=e408]: Won 10k$ in roulette. Try your luck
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
  84  |     expect(errors).toEqual([]);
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
> 95  |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  185 |     await uploadViaInput(page, INVALID_FILE);
  186 |     const errorEl = page.locator('[data-tool-errors]');
  187 |     await expect(errorEl).not.toBeHidden({ timeout: 5000 });
  188 |     expect(errors).toEqual([]);
  189 |   });
  190 | });
  191 | 
  192 | test.describe('Image Resizer tool', () => {
  193 |   test('upload zone is visible', async ({ page }) => {
  194 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  195 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
```