# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Cropper tool >> Image Watermark tool >> no console errors on load
- Location: e2e/tools.spec.ts:394:5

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
              - generic [ref=e57]: Image Watermark
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Watermark" [level=1] [ref=e63]
          - paragraph [ref=e64]: Add visible text watermarks to protect your images. Customize font, size, color, opacity, rotation, and position. Perfect for branding, copyright notices, and social media content.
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
                  - generic [ref=e86]:
                    - generic [ref=e87]: Watermark Text
                    - textbox "Watermark Text" [ref=e88]: © ToolBox Image
                  - generic [ref=e89]:
                    - generic [ref=e90]:
                      - generic [ref=e91]: Font Size
                      - slider "Font Size 48px" [ref=e92]: "48"
                      - generic [ref=e93]: 48px
                    - generic [ref=e94]:
                      - generic [ref=e95]: Opacity
                      - slider "Opacity 50%" [ref=e96]: "0.5"
                      - generic [ref=e97]: 50%
                  - generic [ref=e98]:
                    - generic [ref=e99]:
                      - generic [ref=e100]: Color
                      - textbox "Color" [ref=e101] [cursor=pointer]: "#ffffff"
                    - generic [ref=e102]:
                      - generic [ref=e103]: Font
                      - combobox "Font" [ref=e104]:
                        - option "Arial" [selected]
                        - option "Impact"
                        - option "Times New Roman"
                        - option "Georgia"
                        - option "Verdana"
                        - option "Courier New"
                        - option "Trebuchet MS"
                        - option "Comic Sans MS"
                  - group "Position" [ref=e105]:
                    - generic [ref=e106]: Position
                    - generic [ref=e107]:
                      - button "Top Left" [ref=e108] [cursor=pointer]
                      - button "Top Right" [ref=e109] [cursor=pointer]
                      - button "Center" [ref=e110] [cursor=pointer]
                      - button "Bottom Left" [ref=e111] [cursor=pointer]
                      - button "Bottom Right" [ref=e112] [cursor=pointer]
                      - button "Tile" [ref=e113] [cursor=pointer]
                  - generic [ref=e114]:
                    - generic [ref=e115]: Rotate
                    - slider "Rotate 0°" [ref=e116]: "0"
                    - generic [ref=e117]: 0°
                  - button "Apply Watermark" [ref=e118] [cursor=pointer]:
                    - img [ref=e119]
                    - text: Apply Watermark
            - generic [ref=e122]:
              - navigation "Breadcrumb" [ref=e123]:
                - list [ref=e124]:
                  - listitem [ref=e125]:
                    - link "Home" [ref=e126] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e127]:
                    - text: /
                    - link "Image Tools" [ref=e128] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e129]: / Image Watermark
              - generic [ref=e130]:
                - heading "Add Text Watermark to Photos Without Uploading — Browser-Based Privacy-First Image Watermark Tool" [level=2] [ref=e131]
                - paragraph [ref=e132]:
                  - text: ToolBox Image Watermark is a fast, browser-based tool for adding
                  - strong [ref=e133]: text watermarks
                  - text: to your images. Whether you need to protect your photography portfolio, brand your social media content, or add copyright notices before sharing, this free online watermark tool handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e134]: Unlike online watermark tools that send your images to a remote server, ToolBox Image Watermark processes everything locally using the HTML5 Canvas API. Your images and your watermarked results never leave your device. This makes it one of the most secure image watermarking tools available online.
                - heading "Customizable Watermark Options" [level=3] [ref=e135]
                - paragraph [ref=e136]: "ToolBox Image Watermark gives you full control over the appearance and placement of your text watermark:"
                - list [ref=e137]:
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "Custom Text:"
                    - text: Enter any text — your brand name, copyright notice, website URL, or logo text.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Font Size & Family:"
                    - text: Choose from eight font families and adjust the size from small captions to bold overlays.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Text Color:"
                    - text: Pick any color using the built-in color picker. White, black, or brand colors — whatever works best.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Opacity Control:"
                    - text: Adjust transparency from subtle (5%) to fully opaque (100%). Perfect for discreet copyright marks.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Rotation:"
                    - text: Rotate the watermark text from -180° to 180° for angled watermark effects.
                  - listitem [ref=e148]:
                    - strong [ref=e149]: "Position Presets:"
                    - text: Top Left, Top Right, Center, Bottom Left, Bottom Right, or Tile the watermark across the entire image.
                - heading "Why Use ToolBox Image Watermark?" [level=3] [ref=e150]
                - paragraph [ref=e151]: "Most online watermarking tools either upload your files to a server or require expensive software. ToolBox Image Watermark is different:"
                - list [ref=e152]:
                  - listitem [ref=e153]:
                    - strong [ref=e154]: "100% Private:"
                    - text: No uploads, no servers. All watermarking happens in your browser.
                  - listitem [ref=e155]:
                    - strong [ref=e156]: "No File Size Limits:"
                    - text: Watermark images of any size — the only limit is your device's available memory.
                  - listitem [ref=e157]:
                    - strong [ref=e158]: "Full Customization:"
                    - text: Control every aspect of the watermark — text, font, size, color, opacity, rotation, and position.
                  - listitem [ref=e159]:
                    - strong [ref=e160]: "Tile Mode:"
                    - text: Cover the entire image with repeating watermarks for maximum protection against unauthorized use.
                  - listitem [ref=e161]:
                    - strong [ref=e162]: "Free Forever:"
                    - text: No sign-up, no paywall, no credit card. Unlimited watermarking.
                - heading "How to Add a Watermark to an Image Online" [level=3] [ref=e163]
                - paragraph [ref=e164]: "Watermarking images with ToolBox Image is quick and easy:"
                - list [ref=e165]:
                  - listitem [ref=e166]:
                    - strong [ref=e167]: Upload
                    - text: — Click the upload area or drag and drop an image file onto the page.
                  - listitem [ref=e168]:
                    - strong [ref=e169]: Enter Text
                    - text: — Type your watermark text in the input field. Use your brand name, copyright, or any custom message.
                  - listitem [ref=e170]:
                    - strong [ref=e171]: Customize
                    - text: — Adjust font size, color, opacity, rotation, and font family using the controls.
                  - listitem [ref=e172]:
                    - strong [ref=e173]: Choose Position
                    - text: — Select where the watermark should appear — corner, center, or tiled across the image.
                  - listitem [ref=e174]:
                    - strong [ref=e175]: Apply & Download
                    - text: — Click "Apply Watermark" to see the result, then download your watermarked image.
                - heading "Common Use Cases" [level=3] [ref=e176]
                - list [ref=e177]:
                  - listitem [ref=e178]:
                    - strong [ref=e179]: "Protect photography portfolios:"
                    - text: Add visible watermarks to your online portfolio images to deter unauthorized use and content theft.
                  - listitem [ref=e180]:
                    - strong [ref=e181]: "Brand social media content:"
                    - text: Add your brand name or logo text to images before posting on Instagram, Facebook, Twitter, and LinkedIn.
                  - listitem [ref=e182]:
                    - strong [ref=e183]: "Copyright notices for images:"
                    - text: Include © copyright symbols and your name or business name to assert ownership over your creative work.
                  - listitem [ref=e184]:
                    - strong [ref=e185]: "Preview watermarks for clients:"
                    - text: Add "DRAFT" or "PROOF" watermarks to client preview images before delivering final files.
                  - listitem [ref=e186]:
                    - strong [ref=e187]: "Batch watermark for e-commerce:"
                    - text: Use tiled watermarks across all product images to prevent competitors from copying your catalog photos.
              - generic [ref=e188]:
                - generic [ref=e189]:
                  - paragraph [ref=e190]: Image Watermark
                  - heading "Frequently Asked Questions" [level=2] [ref=e191]
                - list [ref=e192]:
                  - listitem [ref=e193]:
                    - group [ref=e194]:
                      - generic "What is an image watermark?" [ref=e195] [cursor=pointer]:
                        - generic [ref=e196]:
                          - generic [ref=e197]: "01"
                          - generic [ref=e198]: What is an image watermark?
                        - img [ref=e200]
                  - listitem [ref=e201]:
                    - group [ref=e202]:
                      - generic "Is ToolBox Image Watermark really free?" [ref=e203] [cursor=pointer]:
                        - generic [ref=e204]:
                          - generic [ref=e205]: "02"
                          - generic [ref=e206]: Is ToolBox Image Watermark really free?
                        - img [ref=e208]
                  - listitem [ref=e209]:
                    - group [ref=e210]:
                      - generic "Can I customize the watermark text style?" [ref=e211] [cursor=pointer]:
                        - generic [ref=e212]:
                          - generic [ref=e213]: "03"
                          - generic [ref=e214]: Can I customize the watermark text style?
                        - img [ref=e216]
                  - listitem [ref=e217]:
                    - group [ref=e218]:
                      - generic "What image formats can I watermark?" [ref=e219] [cursor=pointer]:
                        - generic [ref=e220]:
                          - generic [ref=e221]: "04"
                          - generic [ref=e222]: What image formats can I watermark?
                        - img [ref=e224]
                  - listitem [ref=e225]:
                    - group [ref=e226]:
                      - generic "Is my image uploaded to a server when I add a watermark?" [ref=e227] [cursor=pointer]:
                        - generic [ref=e228]:
                          - generic [ref=e229]: "05"
                          - generic [ref=e230]: Is my image uploaded to a server when I add a watermark?
                        - img [ref=e232]
              - complementary [ref=e233]:
                - generic [ref=e234]:
                  - paragraph [ref=e235]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e236]
                - generic [ref=e237]:
                  - link "Image Compressor Compress images without losing quality" [ref=e238] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e239]: Image Compressor
                    - generic [ref=e240]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e241] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e242]: Image Converter
                    - generic [ref=e243]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e244] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e245]: Image Resizer
                    - generic [ref=e246]: Resize images for any platform
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e247] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e248]: Passport Photo Maker
                    - generic [ref=e249]: Create passport and ID photos
  - contentinfo [ref=e250]:
    - generic [ref=e251]:
      - generic [ref=e252]:
        - link "ToolBox Image — Home" [ref=e253] [cursor=pointer]:
          - /url: /
          - img [ref=e254]
          - generic [ref=e257]: ToolBox Image
        - paragraph [ref=e258]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e259]:
        - generic [ref=e260]:
          - heading "Tools" [level=4] [ref=e261]
          - list [ref=e262]:
            - listitem [ref=e263]:
              - link "Compressor" [ref=e264] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e265]:
              - link "Rotate Image" [ref=e266] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e267]:
              - link "Format Converter" [ref=e268] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e269]:
              - link "Image Resizer" [ref=e270] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e271]:
              - link "Image Cropper" [ref=e272] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e273]:
              - link "All Image Tools" [ref=e274] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e275]:
          - heading "Resources" [level=4] [ref=e276]
          - list [ref=e277]:
            - listitem [ref=e278]:
              - link "Blog" [ref=e279] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e280]:
              - link "FAQ" [ref=e281] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e282]:
          - heading "Company" [level=4] [ref=e283]
          - list [ref=e284]:
            - listitem [ref=e285]:
              - link "About" [ref=e286] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e287]:
              - link "Support" [ref=e288] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e289]:
              - link "Contact" [ref=e290] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e291]:
              - link "Privacy" [ref=e292] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e293]:
              - link "Terms" [ref=e294] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e295]:
      - paragraph [ref=e296]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e297]:
        - button "Select language" [ref=e299] [cursor=pointer]:
          - img [ref=e300]
          - generic [ref=e303]: EN
          - img [ref=e304]
        - paragraph [ref=e306]: All systems operational
  - generic [ref=e309]:
    - generic [ref=e311]:
      - link [ref=e312] [cursor=pointer]:
        - /url: //
      - generic [ref=e315]: "Spider-Man: Across the Spider-Verse"
    - generic [ref=e317]:
      - link [ref=e318] [cursor=pointer]:
        - /url: //
      - generic [ref=e321]: 100% bonus up to $500. Click to get bonus
    - generic [ref=e323]:
      - link [ref=e324] [cursor=pointer]:
        - /url: //
      - generic [ref=e327]: One spin. $14k. Play now
    - generic [ref=e329]:
      - link [ref=e330] [cursor=pointer]:
        - /url: //
      - generic [ref=e333]: "The Sheep Detectives: Mystery starts now in 4K"
  - region "Notifications"
```

# Test source

```ts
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
  354 |     expect(errors).toEqual([]);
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
> 397 |       expect(errors).toEqual([]);
      |                      ^ Error: expect(received).toEqual(expected) // deep equality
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
  455 |     await expect(page.locator('[data-md-results]')).not.toBeHidden({ timeout: 15000 });
  456 | 
  457 |     // File info section should be visible
  458 |     const formatVal = page.locator('[data-md-format]');
  459 |     await expect(formatVal).not.toBeEmpty({ timeout: 8000 });
  460 | 
  461 |     const sizeVal = page.locator('[data-md-size]');
  462 |     await expect(sizeVal).not.toBeEmpty({ timeout: 5000 });
  463 |   });
  464 | 
  465 |   test('shows strip metadata section after upload', async ({ page }) => {
  466 |     await page.goto('/tools/metadata/', { waitUntil: 'load' });
  467 |     await uploadViaInput(page, TEST_IMAGE);
  468 | 
  469 |     await expect(page.locator('[data-md-strip-section]')).not.toBeHidden({ timeout: 15000 });
  470 |   });
  471 | 
  472 |   test('handles unsupported file type gracefully', async ({ page }) => {
  473 |     const errors = await collectErrors(page);
  474 |     await page.goto('/tools/metadata/', { waitUntil: 'load' });
  475 |     await uploadViaInput(page, INVALID_FILE);
  476 |     const resultsSection = page.locator('[data-md-results]');
  477 |     await expect(resultsSection).toBeHidden({ timeout: 5000 });
  478 |     expect(errors).toEqual([]);
  479 |   });
  480 | 
  481 |   test('strips metadata and downloads cleaned image', async ({ page }) => {
  482 |     await page.goto('/tools/metadata/', { waitUntil: 'load' });
  483 |     await uploadViaInput(page, TEST_IMAGE);
  484 |     await expect(page.locator('[data-md-results]')).not.toBeHidden({ timeout: 15000 });
  485 |     // Open the strip details section
  486 |     await page.locator('.metadata-strip-summary').click();
  487 |     // Click the strip button
  488 |     await page.locator('[data-md-strip-btn]').click();
  489 |     // Wait for download section to appear
  490 |     await expect(page.locator('[data-md-download]')).not.toBeHidden({ timeout: 10000 });
  491 |     const { suggestedName, buffer } = await captureDownload(
  492 |       page,
  493 |       page.locator('[data-md-download-btn]')
  494 |     );
  495 |     expect(suggestedName).toMatch(/_clean\.\w+$/i);
  496 |     expect(buffer.length).toBeGreaterThan(500);
  497 |   });
```