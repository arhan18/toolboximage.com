# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Rotator tool >> rejects invalid file upload
- Location: e2e/tools.spec.ts:143:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
                - alert [ref=e80]:
                  - paragraph [ref=e81]: Skipped
                  - list [ref=e82]:
                    - listitem [ref=e83]: not-an-image.txt
              - region "Settings" [ref=e84]:
                - heading "Settings" [level=2] [ref=e86]
                - generic [ref=e89]:
                  - group "Rotate" [ref=e90]:
                    - generic [ref=e91]: Rotate
                    - generic [ref=e92]:
                      - button "90° CW" [ref=e93] [cursor=pointer]:
                        - img [ref=e94]
                        - generic [ref=e97]: 90° CW
                      - button "180°" [ref=e98] [cursor=pointer]:
                        - img [ref=e99]
                        - generic [ref=e101]: 180°
                      - button "90° CCW" [ref=e102] [cursor=pointer]:
                        - img [ref=e103]
                        - generic [ref=e106]: 90° CCW
                      - button "Flip H" [ref=e107] [cursor=pointer]:
                        - img [ref=e108]
                        - generic [ref=e110]: Flip H
                      - button "Flip V" [ref=e111] [cursor=pointer]:
                        - img [ref=e112]
                        - generic [ref=e114]: Flip V
                  - generic [ref=e115]:
                    - generic [ref=e116]: Custom Angle
                    - spinbutton "Custom Angle degrees" [ref=e117]: "0"
                    - generic [ref=e118]: degrees
            - generic [ref=e120]:
              - navigation "Breadcrumb" [ref=e121]:
                - list [ref=e122]:
                  - listitem [ref=e123]:
                    - link "Home" [ref=e124] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e125]:
                    - text: /
                    - link "Image Tools" [ref=e126] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e127]: / Rotate Image
              - generic [ref=e128]:
                - heading "Rotate Images in Your Browser Without Uploading — Free Privacy-First Photo Rotator & Flipper" [level=2] [ref=e129]
                - paragraph [ref=e130]: ToolBox Image Rotator is a fast browser-based tool for rotating and flipping images. Whether you need to rotate a photo 90 degrees, flip an image horizontally, or apply a precise custom angle, this free online image rotator handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e131]: All image processing happens locally on your device using the HTML5 Canvas API. Your images never leave your computer, making this one of the most secure image rotation tools available. The rotator supports quick preset angles (90° CW, 90° CCW, 180°), custom degree input, and horizontal/vertical flipping with live preview.
                - heading "Rotation and Flip Options" [level=3] [ref=e132]
                - list [ref=e133]:
                  - listitem [ref=e134]:
                    - strong [ref=e135]: "90° Clockwise:"
                    - text: Rotate the image 90 degrees to the right.
                  - listitem [ref=e136]:
                    - strong [ref=e137]: "90° Counter-Clockwise:"
                    - text: Rotate the image 90 degrees to the left.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "180°:"
                    - text: Turn the image upside down.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Custom Angle:"
                    - text: Enter any degree value for precise rotation control.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Flip Horizontal:"
                    - text: Mirror the image left-to-right.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Flip Vertical:"
                    - text: Mirror the image top-to-bottom.
                - heading "Why Use ToolBox Image Rotator?" [level=3] [ref=e146]
                - paragraph [ref=e147]: "Most online image rotators either upload your files to a server or require software installation. ToolBox Image Rotator is different:"
                - list [ref=e148]:
                  - listitem [ref=e149]:
                    - strong [ref=e150]: "100% Private:"
                    - text: No uploads, no servers. All rotation happens in your browser.
                  - listitem [ref=e151]:
                    - strong [ref=e152]: "Lossless Rotation:"
                    - text: 90° and 180° rotations are lossless — no quality degradation.
                  - listitem [ref=e153]:
                    - strong [ref=e154]: "Custom Angles:"
                    - text: Enter any degree value for precise control over rotation.
                  - listitem [ref=e155]:
                    - strong [ref=e156]: "Built-in Flip:"
                    - text: Mirror images horizontally or vertically without separate tools.
                  - listitem [ref=e157]:
                    - strong [ref=e158]: "Free Forever:"
                    - text: No sign-up, no paywall, unlimited use.
                - heading "How to Rotate Images Online" [level=3] [ref=e159]
                - paragraph [ref=e160]: "Rotating images with ToolBox Image is quick and easy:"
                - list [ref=e161]:
                  - listitem [ref=e162]:
                    - strong [ref=e163]: Upload
                    - text: — Click the upload area or drag and drop an image onto the page.
                  - listitem [ref=e164]:
                    - strong [ref=e165]: Choose Rotation
                    - text: — Select a preset angle (90° CW, 90° CCW, 180°) or enter a custom angle.
                  - listitem [ref=e166]:
                    - strong [ref=e167]: Flip (Optional)
                    - text: — Click Flip H or Flip V to mirror the image if needed.
                  - listitem [ref=e168]:
                    - strong [ref=e169]: Preview
                    - text: — See the rotated image in real time with updated dimensions.
                  - listitem [ref=e170]:
                    - strong [ref=e171]: Download
                    - text: — Click download to save your rotated image. The original file is never modified.
                - heading "Common Use Cases" [level=3] [ref=e172]
                - list [ref=e173]:
                  - listitem [ref=e174]:
                    - strong [ref=e175]: "Fix photo orientation:"
                    - text: Rotate photos taken in the wrong orientation — from portrait to landscape or vice versa.
                  - listitem [ref=e176]:
                    - strong [ref=e177]: "Create mirrored images:"
                    - text: Use the flip tools to create mirror effects for design projects, social media, and marketing materials.
                  - listitem [ref=e178]:
                    - strong [ref=e179]: "Prepare images for printing:"
                    - text: Rotate images to the correct orientation before sending them to a print service.
                  - listitem [ref=e180]:
                    - strong [ref=e181]: "Batch preparation:"
                    - text: For batch rotation of multiple images, combine with our Bulk Compressor tool.
              - generic [ref=e182]:
                - generic [ref=e183]:
                  - paragraph [ref=e184]: Rotate Image
                  - heading "Frequently Asked Questions" [level=2] [ref=e185]
                - list [ref=e186]:
                  - listitem [ref=e187]:
                    - group [ref=e188]:
                      - generic "What rotation angles are available?" [ref=e189] [cursor=pointer]:
                        - generic [ref=e190]:
                          - generic [ref=e191]: "01"
                          - generic [ref=e192]: What rotation angles are available?
                        - img [ref=e194]
                  - listitem [ref=e195]:
                    - group [ref=e196]:
                      - generic "Will rotating my image reduce quality?" [ref=e197] [cursor=pointer]:
                        - generic [ref=e198]:
                          - generic [ref=e199]: "02"
                          - generic [ref=e200]: Will rotating my image reduce quality?
                        - img [ref=e202]
                  - listitem [ref=e203]:
                    - group [ref=e204]:
                      - generic "Can I rotate multiple images at once?" [ref=e205] [cursor=pointer]:
                        - generic [ref=e206]:
                          - generic [ref=e207]: "03"
                          - generic [ref=e208]: Can I rotate multiple images at once?
                        - img [ref=e210]
                  - listitem [ref=e211]:
                    - group [ref=e212]:
                      - generic "Does the rotator support all image formats?" [ref=e213] [cursor=pointer]:
                        - generic [ref=e214]:
                          - generic [ref=e215]: "04"
                          - generic [ref=e216]: Does the rotator support all image formats?
                        - img [ref=e218]
                  - listitem [ref=e219]:
                    - group [ref=e220]:
                      - generic "Is my image uploaded to a server when I use the rotator?" [ref=e221] [cursor=pointer]:
                        - generic [ref=e222]:
                          - generic [ref=e223]: "05"
                          - generic [ref=e224]: Is my image uploaded to a server when I use the rotator?
                        - img [ref=e226]
              - complementary [ref=e227]:
                - generic [ref=e228]:
                  - paragraph [ref=e229]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e230]
                - generic [ref=e231]:
                  - link "Image Compressor Compress images without losing quality" [ref=e232] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e233]: Image Compressor
                    - generic [ref=e234]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e235] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e236]: Image Converter
                    - generic [ref=e237]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e238] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e239]: Image Resizer
                    - generic [ref=e240]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e241] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e242]: Image Cropper
                    - generic [ref=e243]: Crop images with preset ratios
  - contentinfo [ref=e244]:
    - generic [ref=e245]:
      - generic [ref=e246]:
        - link "ToolBox Image — Home" [ref=e247] [cursor=pointer]:
          - /url: /
          - img [ref=e248]
          - generic [ref=e251]: ToolBox Image
        - paragraph [ref=e252]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e253]:
        - generic [ref=e254]:
          - heading "Tools" [level=4] [ref=e255]
          - list [ref=e256]:
            - listitem [ref=e257]:
              - link "Compressor" [ref=e258] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e259]:
              - link "Rotate Image" [ref=e260] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e261]:
              - link "Format Converter" [ref=e262] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e263]:
              - link "Image Resizer" [ref=e264] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e265]:
              - link "Image Cropper" [ref=e266] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e267]:
              - link "All Image Tools" [ref=e268] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e269]:
          - heading "Resources" [level=4] [ref=e270]
          - list [ref=e271]:
            - listitem [ref=e272]:
              - link "Blog" [ref=e273] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e274]:
              - link "FAQ" [ref=e275] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e276]:
          - heading "Company" [level=4] [ref=e277]
          - list [ref=e278]:
            - listitem [ref=e279]:
              - link "About" [ref=e280] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e281]:
              - link "Support" [ref=e282] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e283]:
              - link "Contact" [ref=e284] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e285]:
              - link "Privacy" [ref=e286] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e287]:
              - link "Terms" [ref=e288] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e289]:
      - paragraph [ref=e290]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e291]:
        - button "Select language" [ref=e293] [cursor=pointer]:
          - img [ref=e294]
          - generic [ref=e297]: EN
          - img [ref=e298]
        - paragraph [ref=e300]: All systems operational
  - generic [ref=e303]:
    - generic [ref=e305]:
      - link [ref=e306] [cursor=pointer]:
        - /url: //
      - generic [ref=e309]: "Corporate Retreat: Watch horror online without signup"
    - generic [ref=e311]:
      - link [ref=e312] [cursor=pointer]:
        - /url: //
      - generic [ref=e315]: "Vanishing Point: FREE thriller in HD"
    - generic [ref=e317]:
      - link [ref=e318] [cursor=pointer]:
        - /url: //
      - generic [ref=e321]: "Madame Web: Watch For Free"
    - generic [ref=e323]:
      - link [ref=e324] [cursor=pointer]:
        - /url: //
      - generic [ref=e327]: Don’t miss your chance with me!
  - region "Notifications"
```

# Test source

```ts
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
> 149 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  209 |     const origDims = await page.evaluate(() => {
  210 |       const img = document.querySelector('[data-resizer-original]') as HTMLImageElement;
  211 |       return { w: img.naturalWidth, h: img.naturalHeight };
  212 |     });
  213 | 
  214 |     const targetWidth = 200;
  215 |     const expectedHeight = Math.round(targetWidth * (origDims.h / origDims.w));
  216 | 
  217 |     const widthInput = page.locator('[data-resizer-width]');
  218 |     await widthInput.fill(String(targetWidth));
  219 |     await page.waitForFunction(
  220 |       ({ sel, tgtW }: { sel: string; tgtW: number }) => {
  221 |         const img = document.querySelector(sel) as HTMLImageElement | null;
  222 |         return img && img.naturalWidth > 0 && Math.abs(img.naturalWidth - tgtW) <= 2;
  223 |       },
  224 |       { sel: '[data-resizer-result]', tgtW: targetWidth },
  225 |       { timeout: 15000 }
  226 |     );
  227 | 
  228 |     const resultDims = await page.evaluate(() => {
  229 |       const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
  230 |       return { w: img.naturalWidth, h: img.naturalHeight };
  231 |     });
  232 |     expect(Math.abs(resultDims.w - targetWidth)).toBeLessThanOrEqual(2);
  233 |     expect(Math.abs(resultDims.h - expectedHeight)).toBeLessThanOrEqual(2);
  234 | 
  235 |     const { suggestedName, buffer } = await captureDownload(
  236 |       page,
  237 |       page.locator('[data-resizer-download-btn]')
  238 |     );
  239 |     expect(suggestedName).toMatch(/\.jpe?g$/i);
  240 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  241 |   });
  242 | 
  243 |   test('rejects invalid file upload', async ({ page }) => {
  244 |     const errors = await collectErrors(page);
  245 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  246 |     await uploadViaInput(page, INVALID_FILE);
  247 |     const errorEl = page.locator('[data-tool-errors]');
  248 |     await expect(errorEl).not.toBeHidden({ timeout: 5000 });
  249 |     expect(errors).toEqual([]);
```