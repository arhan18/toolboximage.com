# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Rotator tool >> no console errors on load
- Location: e2e/tools.spec.ts:105:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Unexpected end of JSON input",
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
    - article [ref=e42]:
      - generic [ref=e43]:
        - navigation "Breadcrumb" [ref=e44]:
          - list [ref=e45]:
            - listitem [ref=e46]:
              - link "Tools" [ref=e47] [cursor=pointer]:
                - /url: /
              - img [ref=e49]
            - listitem [ref=e51]:
              - link "All Image Tools" [ref=e52] [cursor=pointer]:
                - /url: /image-tools
              - img [ref=e54]
            - listitem [ref=e56]:
              - generic [ref=e57]: Image Rotator
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Rotator" [level=1] [ref=e63]
          - paragraph [ref=e64]: Rotate single images or batches by preset angles or a custom degree value. Auto-crop to fit after rotation.
        - main [ref=e65]:
          - article [ref=e66]:
            - generic [ref=e67]:
              - region "Drop images anywhere on this page, or click to browse" [ref=e68]:
                - button "Drop images anywhere on this page, or click to browse" [ref=e69] [cursor=pointer]:
                  - img [ref=e71]
                  - paragraph [ref=e74]: Drop images anywhere on this page, or click to browse
                  - paragraph [ref=e75]:
                    - button "Browse Files" [ref=e76]
                    - generic [ref=e77]: ·
                    - button "Paste from Clipboard" [ref=e78]
                  - paragraph [ref=e79]: JPEG, PNG, WEBP, AVIF, GIF
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
                - generic [ref=e85]:
                  - group "Rotate" [ref=e86]:
                    - generic [ref=e87]: Rotate
                    - generic [ref=e88]:
                      - button "90° CW" [ref=e89] [cursor=pointer]:
                        - img [ref=e90]
                        - generic [ref=e93]: 90° CW
                      - button "180°" [ref=e94] [cursor=pointer]:
                        - img [ref=e95]
                        - generic [ref=e97]: 180°
                      - button "90° CCW" [ref=e98] [cursor=pointer]:
                        - img [ref=e99]
                        - generic [ref=e102]: 90° CCW
                      - button "Flip H" [ref=e103] [cursor=pointer]:
                        - img [ref=e104]
                        - generic [ref=e106]: Flip H
                      - button "Flip V" [ref=e107] [cursor=pointer]:
                        - img [ref=e108]
                        - generic [ref=e110]: Flip V
                  - generic [ref=e111]:
                    - generic [ref=e112]: Custom Angle
                    - spinbutton "Custom Angle degrees" [ref=e113]: "0"
                    - generic [ref=e114]: degrees
            - generic [ref=e116]:
              - navigation "Breadcrumb" [ref=e117]:
                - list [ref=e118]:
                  - listitem [ref=e119]:
                    - link "Home" [ref=e120] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e121]:
                    - text: /
                    - link "Image Tools" [ref=e122] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e123]: / Rotate Image
              - generic [ref=e124]:
                - heading "Rotate Images in Your Browser Without Uploading — Free Privacy-First Photo Rotator & Flipper" [level=2] [ref=e125]
                - paragraph [ref=e126]: ToolBox Image Rotator is a fast browser-based tool for rotating and flipping images. Whether you need to rotate a photo 90 degrees, flip an image horizontally, or apply a precise custom angle, this free online image rotator handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e127]: All image processing happens locally on your device using the HTML5 Canvas API. Your images never leave your computer, making this one of the most secure image rotation tools available. The rotator supports quick preset angles (90° CW, 90° CCW, 180°), custom degree input, and horizontal/vertical flipping with live preview.
                - heading "Rotation and Flip Options" [level=3] [ref=e128]
                - list [ref=e129]:
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "90° Clockwise:"
                    - text: Rotate the image 90 degrees to the right.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: "90° Counter-Clockwise:"
                    - text: Rotate the image 90 degrees to the left.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: "180°:"
                    - text: Turn the image upside down.
                  - listitem [ref=e136]:
                    - strong [ref=e137]: "Custom Angle:"
                    - text: Enter any degree value for precise rotation control.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "Flip Horizontal:"
                    - text: Mirror the image left-to-right.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Flip Vertical:"
                    - text: Mirror the image top-to-bottom.
                - heading "Why Use ToolBox Image Rotator?" [level=3] [ref=e142]
                - paragraph [ref=e143]: "Most online image rotators either upload your files to a server or require software installation. ToolBox Image Rotator is different:"
                - list [ref=e144]:
                  - listitem [ref=e145]:
                    - strong [ref=e146]: "100% Private:"
                    - text: No uploads, no servers. All rotation happens in your browser.
                  - listitem [ref=e147]:
                    - strong [ref=e148]: "Lossless Rotation:"
                    - text: 90° and 180° rotations are lossless — no quality degradation.
                  - listitem [ref=e149]:
                    - strong [ref=e150]: "Custom Angles:"
                    - text: Enter any degree value for precise control over rotation.
                  - listitem [ref=e151]:
                    - strong [ref=e152]: "Built-in Flip:"
                    - text: Mirror images horizontally or vertically without separate tools.
                  - listitem [ref=e153]:
                    - strong [ref=e154]: "Free Forever:"
                    - text: No sign-up, no paywall, unlimited use.
                - heading "How to Rotate Images Online" [level=3] [ref=e155]
                - paragraph [ref=e156]: "Rotating images with ToolBox Image is quick and easy:"
                - list [ref=e157]:
                  - listitem [ref=e158]:
                    - strong [ref=e159]: Upload
                    - text: — Click the upload area or drag and drop an image onto the page.
                  - listitem [ref=e160]:
                    - strong [ref=e161]: Choose Rotation
                    - text: — Select a preset angle (90° CW, 90° CCW, 180°) or enter a custom angle.
                  - listitem [ref=e162]:
                    - strong [ref=e163]: Flip (Optional)
                    - text: — Click Flip H or Flip V to mirror the image if needed.
                  - listitem [ref=e164]:
                    - strong [ref=e165]: Preview
                    - text: — See the rotated image in real time with updated dimensions.
                  - listitem [ref=e166]:
                    - strong [ref=e167]: Download
                    - text: — Click download to save your rotated image. The original file is never modified.
                - heading "Common Use Cases" [level=3] [ref=e168]
                - list [ref=e169]:
                  - listitem [ref=e170]:
                    - strong [ref=e171]: "Fix photo orientation:"
                    - text: Rotate photos taken in the wrong orientation — from portrait to landscape or vice versa.
                  - listitem [ref=e172]:
                    - strong [ref=e173]: "Create mirrored images:"
                    - text: Use the flip tools to create mirror effects for design projects, social media, and marketing materials.
                  - listitem [ref=e174]:
                    - strong [ref=e175]: "Prepare images for printing:"
                    - text: Rotate images to the correct orientation before sending them to a print service.
                  - listitem [ref=e176]:
                    - strong [ref=e177]: "Batch preparation:"
                    - text: For batch rotation of multiple images, combine with our Bulk Compressor tool.
              - generic [ref=e178]:
                - generic [ref=e179]:
                  - paragraph [ref=e180]: Rotate Image
                  - heading "Frequently Asked Questions" [level=2] [ref=e181]
                - list [ref=e182]:
                  - listitem [ref=e183]:
                    - group [ref=e184]:
                      - generic "What rotation angles are available?" [ref=e185] [cursor=pointer]:
                        - generic [ref=e186]:
                          - generic [ref=e187]: "01"
                          - generic [ref=e188]: What rotation angles are available?
                        - img [ref=e190]
                  - listitem [ref=e191]:
                    - group [ref=e192]:
                      - generic "Will rotating my image reduce quality?" [ref=e193] [cursor=pointer]:
                        - generic [ref=e194]:
                          - generic [ref=e195]: "02"
                          - generic [ref=e196]: Will rotating my image reduce quality?
                        - img [ref=e198]
                  - listitem [ref=e199]:
                    - group [ref=e200]:
                      - generic "Can I rotate multiple images at once?" [ref=e201] [cursor=pointer]:
                        - generic [ref=e202]:
                          - generic [ref=e203]: "03"
                          - generic [ref=e204]: Can I rotate multiple images at once?
                        - img [ref=e206]
                  - listitem [ref=e207]:
                    - group [ref=e208]:
                      - generic "Does the rotator support all image formats?" [ref=e209] [cursor=pointer]:
                        - generic [ref=e210]:
                          - generic [ref=e211]: "04"
                          - generic [ref=e212]: Does the rotator support all image formats?
                        - img [ref=e214]
                  - listitem [ref=e215]:
                    - group [ref=e216]:
                      - generic "Is my image uploaded to a server when I use the rotator?" [ref=e217] [cursor=pointer]:
                        - generic [ref=e218]:
                          - generic [ref=e219]: "05"
                          - generic [ref=e220]: Is my image uploaded to a server when I use the rotator?
                        - img [ref=e222]
              - complementary [ref=e223]:
                - generic [ref=e224]:
                  - paragraph [ref=e225]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e226]
                - generic [ref=e227]:
                  - link "Image Compressor Compress images without losing quality" [ref=e228] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e229]: Image Compressor
                    - generic [ref=e230]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e231] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e232]: Image Converter
                    - generic [ref=e233]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e234] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e235]: Image Resizer
                    - generic [ref=e236]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e237] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e238]: Image Cropper
                    - generic [ref=e239]: Crop images with preset ratios
  - contentinfo [ref=e240]:
    - generic [ref=e241]:
      - generic [ref=e242]:
        - link "ToolBox Image — Home" [ref=e243] [cursor=pointer]:
          - /url: /
          - img [ref=e244]
          - generic [ref=e247]: ToolBox Image
        - paragraph [ref=e248]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e249]:
        - generic [ref=e250]:
          - heading "Tools" [level=4] [ref=e251]
          - list [ref=e252]:
            - listitem [ref=e253]:
              - link "Compressor" [ref=e254] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e255]:
              - link "Rotate Image" [ref=e256] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e257]:
              - link "Format Converter" [ref=e258] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e259]:
              - link "Image Resizer" [ref=e260] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e261]:
              - link "Image Cropper" [ref=e262] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e263]:
              - link "All Image Tools" [ref=e264] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e265]:
          - heading "Resources" [level=4] [ref=e266]
          - list [ref=e267]:
            - listitem [ref=e268]:
              - link "Blog" [ref=e269] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e270]:
              - link "FAQ" [ref=e271] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e272]:
          - heading "Company" [level=4] [ref=e273]
          - list [ref=e274]:
            - listitem [ref=e275]:
              - link "About" [ref=e276] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e277]:
              - link "Support" [ref=e278] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e279]:
              - link "Contact" [ref=e280] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e281]:
              - link "Privacy" [ref=e282] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e283]:
              - link "Terms" [ref=e284] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e285]:
      - paragraph [ref=e286]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e287]:
        - button "Select language" [ref=e289] [cursor=pointer]:
          - img [ref=e290]
          - generic [ref=e293]: EN
          - img [ref=e294]
        - paragraph [ref=e296]: All systems operational
  - generic [ref=e299]:
    - generic [ref=e301]:
      - link [ref=e302] [cursor=pointer]:
        - /url: //
      - generic [ref=e305]: "Tenet: Stream for free"
    - generic [ref=e307]:
      - link [ref=e308] [cursor=pointer]:
        - /url: //
      - generic [ref=e311]: "LUST GODDESS: Play now!"
    - generic [ref=e313]:
      - link [ref=e314] [cursor=pointer]:
        - /url: //
      - generic [ref=e317]: Meet her now! Free Registration!
    - generic [ref=e319]:
      - link [ref=e320] [cursor=pointer]:
        - /url: //
      - generic [ref=e323]: "Barbie: Watch For Free"
  - region "Notifications"
```

# Test source

```ts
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
> 108 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  196 |   });
  197 | 
  198 |   test('no console errors on load', async ({ page }) => {
  199 |     const errors = await collectErrors(page);
  200 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  201 |     expect(errors).toEqual([]);
  202 |   });
  203 | 
  204 |   test('resizes image to specific width and downloads valid JPEG', async ({ page }) => {
  205 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  206 |     await uploadViaInput(page, TEST_IMAGE);
  207 |     await waitForImgLoaded(page, '[data-resizer-original]');
  208 | 
```