# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Cropper tool >> no console errors on load
- Location: e2e/tools.spec.ts:351:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: Image Cropper
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Cropper" [level=1] [ref=e63]
          - paragraph [ref=e64]: Crop images to popular aspect ratios — 1:1 for profile pics, 4:5 for Instagram, 16:9 for YouTube thumbnails. Freeform crop and batch-crop support.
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
                  - paragraph [ref=e79]: JPEG, PNG, WEBP, AVIF
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
                - generic [ref=e84]:
                  - group "Aspect Ratio" [ref=e85]:
                    - generic [ref=e86]: Aspect Ratio
                    - generic [ref=e87]:
                      - button "Free" [ref=e88] [cursor=pointer]
                      - button "1:1" [ref=e89] [cursor=pointer]
                      - button "4:5" [ref=e90] [cursor=pointer]
                      - button "16:9" [ref=e91] [cursor=pointer]
                      - button "3:2" [ref=e92] [cursor=pointer]
                      - button "4:3" [ref=e93] [cursor=pointer]
                  - group "Target Format" [ref=e94]:
                    - generic [ref=e95]: Target Format
                    - generic [ref=e96]:
                      - button "JPEG" [ref=e97] [cursor=pointer]
                      - button "PNG" [ref=e98] [cursor=pointer]
                      - button "WebP" [ref=e99] [cursor=pointer]
            - generic [ref=e101]:
              - navigation "Breadcrumb" [ref=e102]:
                - list [ref=e103]:
                  - listitem [ref=e104]:
                    - link "Home" [ref=e105] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e106]:
                    - text: /
                    - link "Image Tools" [ref=e107] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e108]: / Image Cropper
              - generic [ref=e109]:
                - heading "Crop Photos to Exact Aspect Ratios Without Uploading — Privacy-First Browser Image Cropper" [level=2] [ref=e110]
                - paragraph [ref=e111]:
                  - text: ToolBox Image Cropper is a fast browser-based tool for cropping images to any aspect ratio or dimension. Whether you need to
                  - strong [ref=e112]: crop images online
                  - text: for Instagram, create YouTube thumbnails, or remove unwanted edges from a photograph, this free online image cropper handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e113]: All image processing happens locally on your device using the HTML5 Canvas API. Your images never leave your computer, making ToolBox Image Cropper one of the most secure image cropping tools online. Whether you choose a preset ratio or freeform selection, every crop is executed losslessly on the selected region.
                - heading "Aspect Ratio Presets" [level=3] [ref=e114]
                - paragraph [ref=e115]: "Save time with built-in aspect ratio presets for every common use case. No need to calculate dimensions manually — just pick your ratio and adjust the crop area:"
                - list [ref=e116]:
                  - listitem [ref=e117]:
                    - strong [ref=e118]: "1:1 (Square):"
                    - text: Perfect for Instagram posts, profile pictures, app icons, and product thumbnails. The most versatile crop ratio.
                  - listitem [ref=e119]:
                    - strong [ref=e120]: "4:5 (Portrait):"
                    - text: The dominant Instagram feed format. Creates tall images that take up more screen space and drive engagement.
                  - listitem [ref=e121]:
                    - strong [ref=e122]: "16:9 (Landscape):"
                    - text: Standard widescreen ratio for YouTube thumbnails, video content, presentations, and website hero images.
                  - listitem [ref=e123]:
                    - strong [ref=e124]: "3:2:"
                    - text: The classic 35mm film ratio. Ideal for print photography and DSLR-style compositions.
                  - listitem [ref=e125]:
                    - strong [ref=e126]: "4:3:"
                    - text: Standard ratio used by most smartphone cameras and older displays. Common for iPad screenshots.
                  - listitem [ref=e127]:
                    - strong [ref=e128]: "Freeform:"
                    - text: No aspect ratio constraint. Perfect for removing borders, custom cropping, or unique layout requirements.
                - heading "Why Use ToolBox Image Cropper?" [level=3] [ref=e129]
                - paragraph [ref=e130]: "Most online image cropping tools upload your files to a server, compromising your privacy. ToolBox Image Cropper is different:"
                - list [ref=e131]:
                  - listitem [ref=e132]:
                    - strong [ref=e133]: "100% Private:"
                    - text: No uploads, no servers. All cropping happens in your browser using the Canvas API.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: "No File Size Limits:"
                    - text: Crop images of any size — the only limit is your device's available memory.
                  - listitem [ref=e136]:
                    - strong [ref=e137]: "Pixel-Precise Controls:"
                    - text: Drag crop handles, use arrow keys for nudge, or snap to edges for full-image selection.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "Multiple Output Formats:"
                    - text: Save cropped images as JPEG, PNG, or WebP with adjustable quality.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Free Forever:"
                    - text: No sign-up, no paywall, no credit card. Unlimited crops.
                - heading "How to Crop Images Online" [level=3] [ref=e142]
                - paragraph [ref=e143]: "Cropping images with ToolBox Image is quick and easy:"
                - list [ref=e144]:
                  - listitem [ref=e145]:
                    - strong [ref=e146]: Upload
                    - text: — Click the upload area or drag and drop an image file onto the page.
                  - listitem [ref=e147]:
                    - strong [ref=e148]: Choose Aspect Ratio
                    - text: — Select from the preset buttons (1:1, 4:5, 16:9, 3:2, 4:3) or choose Freeform for unrestricted cropping.
                  - listitem [ref=e149]:
                    - strong [ref=e150]: Adjust the Crop Area
                    - text: — Drag the edges or corners of the crop box to fine-tune your selection. Use arrow keys for pixel-level precision.
                  - listitem [ref=e151]:
                    - strong [ref=e152]: Apply the Crop
                    - text: — Click "Apply Crop" to preview the result alongside the original for comparison.
                  - listitem [ref=e153]:
                    - strong [ref=e154]: Download
                    - text: — Choose your output format and click download to save your cropped image.
                - heading "Common Use Cases" [level=3] [ref=e155]
                - list [ref=e156]:
                  - listitem [ref=e157]:
                    - strong [ref=e158]: "Crop images for Instagram:"
                    - text: Use the 1:1 preset for square posts or the 4:5 preset for portrait-format feed images that maximise screen space.
                  - listitem [ref=e159]:
                    - strong [ref=e160]: "Crop images for YouTube thumbnails:"
                    - text: The 16:9 preset creates perfectly proportioned thumbnails at the standard 1280×720 resolution.
                  - listitem [ref=e161]:
                    - strong [ref=e162]: "Crop profile pictures:"
                    - text: Use the 1:1 square preset to create consistent profile photos for LinkedIn, Twitter, Facebook, and other platforms.
                  - listitem [ref=e163]:
                    - strong [ref=e164]: "Crop product photos for e-commerce:"
                    - text: Standardise product images to uniform aspect ratios for a professional store appearance.
              - generic [ref=e165]:
                - generic [ref=e166]:
                  - paragraph [ref=e167]: Image Cropper
                  - heading "Frequently Asked Questions" [level=2] [ref=e168]
                - list [ref=e169]:
                  - listitem [ref=e170]:
                    - group [ref=e171]:
                      - generic "Is this image cropper really free?" [ref=e172] [cursor=pointer]:
                        - generic [ref=e173]:
                          - generic [ref=e174]: "01"
                          - generic [ref=e175]: Is this image cropper really free?
                        - img [ref=e177]
                  - listitem [ref=e178]:
                    - group [ref=e179]:
                      - generic "What aspect ratios are available?" [ref=e180] [cursor=pointer]:
                        - generic [ref=e181]:
                          - generic [ref=e182]: "02"
                          - generic [ref=e183]: What aspect ratios are available?
                        - img [ref=e185]
                  - listitem [ref=e186]:
                    - group [ref=e187]:
                      - generic "What image formats are supported?" [ref=e188] [cursor=pointer]:
                        - generic [ref=e189]:
                          - generic [ref=e190]: "03"
                          - generic [ref=e191]: What image formats are supported?
                        - img [ref=e193]
                  - listitem [ref=e194]:
                    - group [ref=e195]:
                      - generic "Does cropping reduce image quality?" [ref=e196] [cursor=pointer]:
                        - generic [ref=e197]:
                          - generic [ref=e198]: "04"
                          - generic [ref=e199]: Does cropping reduce image quality?
                        - img [ref=e201]
                  - listitem [ref=e202]:
                    - group [ref=e203]:
                      - generic "Is my image uploaded to a server when I crop it?" [ref=e204] [cursor=pointer]:
                        - generic [ref=e205]:
                          - generic [ref=e206]: "05"
                          - generic [ref=e207]: Is my image uploaded to a server when I crop it?
                        - img [ref=e209]
                  - listitem [ref=e210]:
                    - group [ref=e211]:
                      - generic "Can I crop images on my phone or tablet?" [ref=e212] [cursor=pointer]:
                        - generic [ref=e213]:
                          - generic [ref=e214]: "06"
                          - generic [ref=e215]: Can I crop images on my phone or tablet?
                        - img [ref=e217]
                  - listitem [ref=e218]:
                    - group [ref=e219]:
                      - generic "Can I crop to exact pixel dimensions?" [ref=e220] [cursor=pointer]:
                        - generic [ref=e221]:
                          - generic [ref=e222]: "07"
                          - generic [ref=e223]: Can I crop to exact pixel dimensions?
                        - img [ref=e225]
              - complementary [ref=e226]:
                - generic [ref=e227]:
                  - paragraph [ref=e228]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e229]
                - generic [ref=e230]:
                  - link "Image Compressor Compress images without losing quality" [ref=e231] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e232]: Image Compressor
                    - generic [ref=e233]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e234] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e235]: Image Converter
                    - generic [ref=e236]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e237] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e238]: Image Resizer
                    - generic [ref=e239]: Resize images for any platform
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e240] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e241]: Passport Photo Maker
                    - generic [ref=e242]: Create passport and ID photos
  - contentinfo [ref=e243]:
    - generic [ref=e244]:
      - generic [ref=e245]:
        - link "ToolBox Image — Home" [ref=e246] [cursor=pointer]:
          - /url: /
          - img [ref=e247]
          - generic [ref=e250]: ToolBox Image
        - paragraph [ref=e251]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e252]:
        - generic [ref=e253]:
          - heading "Tools" [level=4] [ref=e254]
          - list [ref=e255]:
            - listitem [ref=e256]:
              - link "Compressor" [ref=e257] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e258]:
              - link "Rotate Image" [ref=e259] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e260]:
              - link "Format Converter" [ref=e261] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e262]:
              - link "Image Resizer" [ref=e263] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e264]:
              - link "Image Cropper" [ref=e265] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e266]:
              - link "All Image Tools" [ref=e267] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e268]:
          - heading "Resources" [level=4] [ref=e269]
          - list [ref=e270]:
            - listitem [ref=e271]:
              - link "Blog" [ref=e272] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e273]:
              - link "FAQ" [ref=e274] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e275]:
          - heading "Company" [level=4] [ref=e276]
          - list [ref=e277]:
            - listitem [ref=e278]:
              - link "About" [ref=e279] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e280]:
              - link "Support" [ref=e281] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e282]:
              - link "Contact" [ref=e283] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e284]:
              - link "Privacy" [ref=e285] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e286]:
              - link "Terms" [ref=e287] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e288]:
      - paragraph [ref=e289]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e290]:
        - button "Select language" [ref=e292] [cursor=pointer]:
          - img [ref=e293]
          - generic [ref=e296]: EN
          - img [ref=e297]
        - paragraph [ref=e299]: All systems operational
  - generic [ref=e302]:
    - generic [ref=e304]:
      - link [ref=e305] [cursor=pointer]:
        - /url: //
      - generic [ref=e308]: Russian hotties wanna date
    - generic [ref=e310]:
      - link [ref=e311] [cursor=pointer]:
        - /url: //
      - generic [ref=e314]: Best Online Casino
    - generic [ref=e316]:
      - link [ref=e317] [cursor=pointer]:
        - /url: //
      - generic [ref=e320]: Just won 5000$ in one spin. Try it now!
    - generic [ref=e322]:
      - link [ref=e323] [cursor=pointer]:
        - /url: //
      - generic [ref=e326]: Won 10k$ in roulette. Try your luck
  - region "Notifications"
```

# Test source

```ts
  254 |     await uploadViaInput(page, TEST_IMAGE);
  255 |     await waitForImgLoaded(page, '[data-resizer-result]');
  256 | 
  257 |     const hasContent = await page.evaluate(() => {
  258 |       const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
  259 |       if (!img || !img.naturalWidth) return false;
  260 |       const c = document.createElement('canvas');
  261 |       c.width = img.naturalWidth;
  262 |       c.height = img.naturalHeight;
  263 |       const ctx = c.getContext('2d')!;
  264 |       ctx.drawImage(img, 0, 0);
  265 |       const data = ctx.getImageData(0, 0, c.width, c.height).data;
  266 |       let nonWhite = 0;
  267 |       const total = data.length / 4;
  268 |       for (let i = 0; i < data.length; i += 4) {
  269 |         if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) nonWhite++;
  270 |       }
  271 |       return nonWhite / total > 0.05;
  272 |     });
  273 |     expect(hasContent).toBe(true);
  274 |   });
  275 | 
  276 |   test('preview updates when dimensions change', async ({ page }) => {
  277 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  278 |     await uploadViaInput(page, TEST_IMAGE);
  279 |     await waitForImgLoaded(page, '[data-resizer-result]');
  280 | 
  281 |     const resultImg = page.locator('[data-resizer-result]');
  282 |     const firstSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
  283 | 
  284 |     await page.locator('[data-resizer-width]').fill('400');
  285 |     await page.waitForFunction(
  286 |       ({ sel, tgtW }: { sel: string; tgtW: number }) => {
  287 |         const img = document.querySelector(sel) as HTMLImageElement | null;
  288 |         return img && img.naturalWidth > 0 && Math.abs(img.naturalWidth - tgtW) <= 2;
  289 |       },
  290 |       { sel: '[data-resizer-result]', tgtW: 400 },
  291 |       { timeout: 15000 }
  292 |     );
  293 | 
  294 |     const secondSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
  295 |     expect(secondSrc).not.toBe(firstSrc);
  296 | 
  297 |     const dims = await page.evaluate(() => {
  298 |       const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
  299 |       return { w: img.naturalWidth, h: img.naturalHeight };
  300 |     });
  301 |     expect(Math.abs(dims.w - 400)).toBeLessThanOrEqual(2);
  302 |   });
  303 | 
  304 |   test('fill mode changes preview', async ({ page }) => {
  305 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  306 |     await uploadViaInput(page, TEST_IMAGE);
  307 |     await waitForImgLoaded(page, '[data-resizer-result]');
  308 | 
  309 |     const resultImg = page.locator('[data-resizer-result]');
  310 |     const fitSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
  311 | 
  312 |     await page.locator('[data-resizer-mode="fill"]').click();
  313 |     await page.waitForFunction(
  314 |       ({ sel, oldSrc }: { sel: string; oldSrc: string }) => {
  315 |         const img = document.querySelector(sel) as HTMLImageElement | null;
  316 |         return img && img.src && img.src !== oldSrc && img.naturalWidth > 0;
  317 |       },
  318 |       { sel: '[data-resizer-result]', oldSrc: fitSrc },
  319 |       { timeout: 15000 }
  320 |     );
  321 | 
  322 |     const fillSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
  323 |     expect(fillSrc).not.toBe(fitSrc);
  324 |   });
  325 | });
  326 | 
  327 | test.describe('Tools directory page', () => {
  328 |   test('tabs switch panels', async ({ page }) => {
  329 |     await page.goto('/image-tools/', { waitUntil: 'load' });
  330 | 
  331 |     const allPanel = page.locator('[data-panel="all"]');
  332 |     const compressPanel = page.locator('[data-panel="compress"]');
  333 | 
  334 |     await expect(allPanel).toBeVisible({ timeout: 10000 });
  335 |     await expect(compressPanel).toBeHidden();
  336 | 
  337 |     const compressTab = page.locator('[data-tab="compress"]');
  338 |     await compressTab.click();
  339 | 
  340 |     await expect(allPanel).toBeHidden();
  341 |     await expect(compressPanel).toBeVisible();
  342 |   });
  343 | });
  344 | 
  345 | test.describe('Image Cropper tool', () => {
  346 |   test('upload zone is visible', async ({ page }) => {
  347 |     await page.goto('/tools/cropper/', { waitUntil: 'load' });
  348 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  349 |   });
  350 | 
  351 |   test('no console errors on load', async ({ page }) => {
  352 |     const errors = await collectErrors(page);
  353 |     await page.goto('/tools/cropper/', { waitUntil: 'load' });
> 354 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
  355 |   });
  356 | 
  357 |   test('uploads image, applies crop, and downloads valid result', async ({ page }) => {
  358 |     await page.goto('/tools/cropper/', { waitUntil: 'load' });
  359 |     await uploadViaInput(page, TEST_IMAGE);
  360 |     await waitForImgLoaded(page, '[data-cropper-image]');
  361 | 
  362 |     const cropArea = page.locator('[data-cropper-preview]');
  363 |     await expect(cropArea).not.toBeHidden({ timeout: 8000 });
  364 | 
  365 |     const cropWindow = page.locator('[data-cropper-window]');
  366 |     await expect(cropWindow).toBeVisible({ timeout: 5000 });
  367 | 
  368 |     const applyBtn = page.locator('[data-cropper-apply]');
  369 |     await expect(applyBtn).toBeVisible();
  370 | 
  371 |     await applyBtn.click();
  372 | 
  373 |     const resultArea = page.locator('section[data-cropper-result]');
  374 |     await expect(resultArea).not.toBeHidden({ timeout: 8000 });
  375 | 
  376 |     const downloadSection = page.locator('section[data-cropper-download]');
  377 |     await expect(downloadSection).not.toBeHidden({ timeout: 5000 });
  378 | 
  379 |     const { suggestedName, buffer } = await captureDownload(
  380 |       page,
  381 |       page.locator('button[data-cropper-download-btn]')
  382 |     );
  383 |     expect(suggestedName).toMatch(/demo-before_cropped\.jpe?g$/i);
  384 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  385 |     expect(buffer.length).toBeGreaterThan(500);
  386 |   });
  387 | 
  388 |   test.describe('Image Watermark tool', () => {
  389 |     test('upload zone visible on load', async ({ page }) => {
  390 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  391 |       await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  392 |     });
  393 | 
  394 |     test('no console errors on load', async ({ page }) => {
  395 |       const errors = await collectErrors(page);
  396 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  397 |       expect(errors).toEqual([]);
  398 |     });
  399 | 
  400 |     test('uploads image, applies watermark, and downloads result', async ({ page }) => {
  401 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  402 |       await uploadViaInput(page, TEST_IMAGE);
  403 |       await waitForImgLoaded(page, '[data-wm-original-img]');
  404 | 
  405 |       const previewArea = page.locator('[data-wm-preview]');
  406 |       await expect(previewArea).not.toBeHidden({ timeout: 8000 });
  407 | 
  408 |       const applyBtn = page.locator('[data-wm-apply]');
  409 |       await expect(applyBtn).toBeVisible();
  410 | 
  411 |       // Change watermark text
  412 |       const textInput = page.locator('[data-wm-text]');
  413 |       await textInput.fill('Test Watermark');
  414 | 
  415 |       // Click apply
  416 |       await applyBtn.click();
  417 | 
  418 |       const downloadSection = page.locator('[data-wm-download]');
  419 |       await expect(downloadSection).not.toBeHidden({ timeout: 8000 });
  420 | 
  421 |       const { suggestedName, buffer } = await captureDownload(
  422 |         page,
  423 |         page.locator('button[data-wm-download-btn]')
  424 |       );
  425 |       expect(suggestedName).toMatch(/demo-before_watermarked\.\w+$/i);
  426 |       expect(checkMagic(buffer, 'png')).toBe(true);
  427 |       expect(buffer.length).toBeGreaterThan(500);
  428 |     });
  429 | 
  430 |     test('rejects invalid file type', async ({ page }) => {
  431 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  432 |       await uploadViaInput(page, INVALID_FILE);
  433 |       const previewArea = page.locator('[data-wm-preview]');
  434 |       await expect(previewArea).toBeHidden();
  435 |     });
  436 |   });
  437 | });
  438 | 
  439 | test.describe('Image Metadata Viewer tool', () => {
  440 |   test('upload zone visible on load', async ({ page }) => {
  441 |     await page.goto('/tools/metadata/', { waitUntil: 'load' });
  442 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  443 |   });
  444 | 
  445 |   test('no console errors on load', async ({ page }) => {
  446 |     const errors = await collectErrors(page);
  447 |     await page.goto('/tools/metadata/', { waitUntil: 'load' });
  448 |     expect(errors).toEqual([]);
  449 |   });
  450 | 
  451 |   test('uploads image and displays metadata results', async ({ page }) => {
  452 |     await page.goto('/tools/metadata/', { waitUntil: 'load' });
  453 |     await uploadViaInput(page, TEST_IMAGE);
  454 | 
```