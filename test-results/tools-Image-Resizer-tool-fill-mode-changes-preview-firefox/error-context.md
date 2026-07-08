# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Resizer tool >> fill mode changes preview
- Location: e2e/tools.spec.ts:304:3

# Error details

```
TimeoutError: page.waitForFunction: Timeout 15000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
          - generic [ref=e25]: EN
          - img [ref=e26]
        - link "Contact" [ref=e28] [cursor=pointer]:
          - /url: /contact/
        - button "Switch to light mode" [ref=e29] [cursor=pointer]:
          - generic [ref=e30]:
            - img [ref=e31]
            - img [ref=e41]
          - generic [ref=e43]:
            - generic [ref=e44]: Light
            - generic [ref=e45]: Dark
  - main [ref=e46]:
    - article [ref=e47]:
      - generic [ref=e48]:
        - navigation "Breadcrumb" [ref=e49]:
          - list [ref=e50]:
            - listitem [ref=e51]:
              - link "Tools" [ref=e52] [cursor=pointer]:
                - /url: /
              - img [ref=e54]
            - listitem [ref=e56]:
              - link "All Image Tools" [ref=e57] [cursor=pointer]:
                - /url: /image-tools
              - img [ref=e59]
            - listitem [ref=e61]:
              - generic [ref=e62]: Image Resizer
        - generic [ref=e63]:
          - generic [ref=e65]:
            - generic [ref=e66]: Live
            - generic [ref=e67]: Live
          - heading "Image Resizer" [level=1] [ref=e68]
          - paragraph [ref=e69]: Resize images for social media with preset dimension profiles for Instagram, Twitter, LinkedIn, and more. Aspect-ratio lock, fit/fill modes, batch resize.
        - main [ref=e70]:
          - article [ref=e71]:
            - generic [ref=e72]:
              - region "Drop images anywhere on this page, or click to browse" [ref=e73]:
                - button "Drop images anywhere on this page, or click to browse" [ref=e74] [cursor=pointer]:
                  - img [ref=e76]
                  - paragraph [ref=e80]: Drop images anywhere on this page, or click to browse
                  - paragraph [ref=e81]:
                    - button "Browse Files" [ref=e82]
                    - generic [ref=e83]: ·
                    - button "Paste from Clipboard" [ref=e84]
                  - paragraph [ref=e85]: JPEG, PNG, WEBP, AVIF, GIF
              - region "Settings" [ref=e86]:
                - generic [ref=e87]:
                  - heading "Settings" [level=2] [ref=e88]
                  - button "Crop" [ref=e90] [cursor=pointer]:
                    - img [ref=e91]
                    - text: Crop
                - generic [ref=e98]:
                  - generic [ref=e99]:
                    - generic [ref=e100]:
                      - generic [ref=e101]: Width
                      - generic [ref=e102]:
                        - spinbutton "Width" [ref=e103]: "1200"
                        - generic [ref=e104]: px
                      - button "Locked" [pressed] [ref=e105] [cursor=pointer]:
                        - img [ref=e106]
                      - generic [ref=e109]:
                        - spinbutton [ref=e110]: "800"
                        - generic [ref=e111]: px
                    - generic [ref=e112]:
                      - generic [ref=e113]: Presets
                      - combobox "Presets" [ref=e114] [cursor=pointer]:
                        - option "Custom" [selected]
                        - option "Instagram Square — 1080×1080"
                        - option "Instagram Portrait — 1080×1350"
                        - option "Instagram Story — 1080×1920"
                        - option "Facebook Post — 1200×630"
                        - option "X / Twitter Post — 1200×675"
                        - option "X / Twitter Header — 1500×500"
                        - option "LinkedIn Banner — 1584×396"
                        - option "YouTube Thumbnail — 1280×720"
                        - option "HD (1280×720) — 1280×720"
                        - option "Full HD (1920×1080) — 1920×1080"
                  - generic [ref=e115]:
                    - generic [ref=e116]: Mode
                    - generic [ref=e117]:
                      - button "Fit" [ref=e118] [cursor=pointer]
                      - button "Fill" [active] [ref=e119] [cursor=pointer]
                      - button "Stretch" [ref=e120] [cursor=pointer]
                  - group "Output Format" [ref=e121]:
                    - generic [ref=e122]: Output Format
                    - generic [ref=e123]:
                      - button "JPEG" [ref=e124] [cursor=pointer]
                      - button "PNG" [ref=e125] [cursor=pointer]
                      - button "WebP" [ref=e126] [cursor=pointer]
                  - generic [ref=e127]:
                    - generic [ref=e128]: Quality
                    - generic [ref=e129]:
                      - slider "Quality" [ref=e130] [cursor=pointer]: "92"
                      - generic [ref=e131]: 92%
              - generic [ref=e132]:
                - generic [ref=e133]:
                  - figure "Original" [ref=e134]:
                    - generic [ref=e135]: Original
                    - img "Original" [ref=e137]
                    - paragraph [ref=e138]: 1200 × 800 · 124.8 KB
                  - img [ref=e140]
                  - figure "1200 × 800" [ref=e142]:
                    - generic [ref=e143]: 1200 × 800
                    - img "Result" [ref=e145]
                    - paragraph [ref=e146]: 1200 × 800 · 177.3 KB
                - generic [ref=e147]:
                  - button "Replace Image" [ref=e148] [cursor=pointer]:
                    - img [ref=e149]
                    - text: Replace Image
                  - button "Clear" [ref=e153] [cursor=pointer]:
                    - img [ref=e154]
                    - text: Clear
              - generic [ref=e158]:
                - generic [ref=e159]:
                  - paragraph [ref=e160]: Download
                  - paragraph [ref=e161]: demo-before.jpeg
                - generic [ref=e162]:
                  - button "Clear" [ref=e163] [cursor=pointer]
                  - button "Download" [ref=e164] [cursor=pointer]:
                    - img [ref=e165]
                    - text: Download
            - generic [ref=e170]:
              - navigation "Breadcrumb" [ref=e171]:
                - list [ref=e172]:
                  - listitem [ref=e173]:
                    - link "Home" [ref=e174] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e175]:
                    - text: /
                    - link "Image Tools" [ref=e176] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e177]: / Image Resizer
              - generic [ref=e178]:
                - heading "Free Online Image Resizer — Resize for Social Media & More" [level=2] [ref=e179]
                - paragraph [ref=e180]: ToolBox Image Resizer is a powerful, browser-based tool for resizing images to any dimensions. Whether you need to resize images for Instagram, Facebook, X/Twitter, LinkedIn, YouTube, or custom dimensions, this free online image resizer handles it all with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e181]: All image processing happens locally on your device using the HTML5 Canvas API with a step-down resizing algorithm for cleaner results. Your images never leave your computer, making ToolBox Image Resizer one of the most secure image resizing tools available. Choose from social media presets, set custom dimensions, and pick your output format — all in one place.
                - heading "Social Media Presets" [level=3] [ref=e182]
                - paragraph [ref=e183]: "Save time with built-in presets for every major social platform. No need to remember dimension specs — just pick your platform and resize instantly:"
                - list [ref=e184]:
                  - listitem [ref=e185]:
                    - strong [ref=e186]: "Instagram:"
                    - text: Square (1080×1080), Portrait (1080×1350), Story (1080×1920)
                  - listitem [ref=e187]:
                    - strong [ref=e188]: "Facebook:"
                    - text: Post (1200×630)
                  - listitem [ref=e189]:
                    - strong [ref=e190]: "X / Twitter:"
                    - text: Post (1200×675), Header (1500×500)
                  - listitem [ref=e191]:
                    - strong [ref=e192]: "LinkedIn:"
                    - text: Banner (1584×396)
                  - listitem [ref=e193]:
                    - strong [ref=e194]: "YouTube:"
                    - text: Thumbnail (1280×720)
                  - listitem [ref=e195]:
                    - strong [ref=e196]: "HD & Full HD:"
                    - text: 1280×720 and 1920×1080 for presentations, wallpapers, and video stills
                - heading "Resize Modes Explained" [level=3] [ref=e197]
                - list [ref=e198]:
                  - listitem [ref=e199]:
                    - strong [ref=e200]: Fit
                    - text: — Maintains the original aspect ratio by adding white padding around the image. Best for social media posts where you want to preserve the entire image.
                  - listitem [ref=e201]:
                    - strong [ref=e202]: Fill
                    - text: — Scales the image to cover the entire target dimensions, cropping any overflow. Perfect for thumbnails and banners where full coverage matters.
                  - listitem [ref=e203]:
                    - strong [ref=e204]: Stretch
                    - text: — Distorts the image to exactly match the target width and height. Use sparingly, as it can change the image's proportions.
                - heading "How to Resize Images Online" [level=3] [ref=e205]
                - list [ref=e206]:
                  - listitem [ref=e207]:
                    - strong [ref=e208]: Upload
                    - text: — Click the upload area or drag and drop an image onto the page.
                  - listitem [ref=e209]:
                    - strong [ref=e210]: Set Dimensions
                    - text: — Enter custom width and height, or pick a social media preset from the dropdown.
                  - listitem [ref=e211]:
                    - strong [ref=e212]: Lock Aspect Ratio
                    - text: — Keep the aspect ratio locked to maintain proportions when changing dimensions.
                  - listitem [ref=e213]:
                    - strong [ref=e214]: Choose Mode
                    - text: — Select Fit, Fill, or Stretch depending on how you want the image to fit the target dimensions.
                  - listitem [ref=e215]:
                    - strong [ref=e216]: Select Format
                    - text: — Choose JPEG, PNG, or WebP as your output format and adjust quality.
                  - listitem [ref=e217]:
                    - strong [ref=e218]: Download
                    - text: — Preview the resized image and download. All processing stays in your browser.
                - heading "Common Use Cases" [level=3] [ref=e219]
                - list [ref=e220]:
                  - listitem [ref=e221]:
                    - strong [ref=e222]: "Resize images for Instagram:"
                    - text: Use the Instagram presets to get perfect square posts, portrait photos, or Stories without manual cropping.
                  - listitem [ref=e223]:
                    - strong [ref=e224]: "Resize for social media marketing:"
                    - text: Create consistent-sized images for Facebook posts, Twitter cards, LinkedIn banners, and YouTube thumbnails.
                  - listitem [ref=e225]:
                    - strong [ref=e226]: "Resize images for e-commerce:"
                    - text: Standardize product photos to uniform dimensions for your online store or marketplace listings.
                  - listitem [ref=e227]:
                    - strong [ref=e228]: "Resize for email signatures:"
                    - text: Scale down large images to fit email signature requirements (typically 300-600 pixels wide).
              - generic [ref=e229]:
                - generic [ref=e230]:
                  - paragraph [ref=e231]: Image Resizer
                  - heading "Frequently Asked Questions" [level=2] [ref=e232]
                - list [ref=e233]:
                  - listitem [ref=e234]:
                    - group [ref=e235]:
                      - generic "What image formats can I resize with ToolBox Image Resizer?" [ref=e236] [cursor=pointer]:
                        - generic [ref=e237]:
                          - generic [ref=e238]: "01"
                          - generic [ref=e239]: What image formats can I resize with ToolBox Image Resizer?
                        - img [ref=e241]
                  - listitem [ref=e244]:
                    - group [ref=e245]:
                      - generic "Will resizing reduce the quality of my image?" [ref=e246] [cursor=pointer]:
                        - generic [ref=e247]:
                          - generic [ref=e248]: "02"
                          - generic [ref=e249]: Will resizing reduce the quality of my image?
                        - img [ref=e251]
                  - listitem [ref=e254]:
                    - group [ref=e255]:
                      - generic "Does the resizer maintain the aspect ratio?" [ref=e256] [cursor=pointer]:
                        - generic [ref=e257]:
                          - generic [ref=e258]: "03"
                          - generic [ref=e259]: Does the resizer maintain the aspect ratio?
                        - img [ref=e261]
                  - listitem [ref=e264]:
                    - group [ref=e265]:
                      - generic "What are the social media preset sizes?" [ref=e266] [cursor=pointer]:
                        - generic [ref=e267]:
                          - generic [ref=e268]: "04"
                          - generic [ref=e269]: What are the social media preset sizes?
                        - img [ref=e271]
                  - listitem [ref=e274]:
                    - group [ref=e275]:
                      - generic "Is there a limit on how many images I can resize?" [ref=e276] [cursor=pointer]:
                        - generic [ref=e277]:
                          - generic [ref=e278]: "05"
                          - generic [ref=e279]: Is there a limit on how many images I can resize?
                        - img [ref=e281]
              - complementary [ref=e284]:
                - generic [ref=e285]:
                  - paragraph [ref=e286]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e287]
                - generic [ref=e288]:
                  - link "Image Compressor Compress images without losing quality" [ref=e289] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e290]: Image Compressor
                    - generic [ref=e291]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e292] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e293]: Image Converter
                    - generic [ref=e294]: Convert between image formats
                  - link "Rotate Image Rotate and flip images" [ref=e295] [cursor=pointer]:
                    - /url: /tools/rotator/
                    - strong [ref=e296]: Rotate Image
                    - generic [ref=e297]: Rotate and flip images
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e298] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e299]: Passport Photo Maker
                    - generic [ref=e300]: Create passport and ID photos
  - contentinfo [ref=e301]:
    - generic [ref=e302]:
      - generic [ref=e303]:
        - link "ToolBox Image — Home" [ref=e304] [cursor=pointer]:
          - /url: /
          - img [ref=e305]
          - generic [ref=e308]: ToolBox Image
        - paragraph [ref=e309]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e310]:
        - generic [ref=e311]:
          - heading "Tools" [level=4] [ref=e312]
          - list [ref=e313]:
            - listitem [ref=e314]:
              - link "Compressor" [ref=e315] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e316]:
              - link "Rotate Image" [ref=e317] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e318]:
              - link "Format Converter" [ref=e319] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e320]:
              - link "Image Resizer" [ref=e321] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e322]:
              - link "Image Cropper" [ref=e323] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e324]:
              - link "All Image Tools" [ref=e325] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e326]:
          - heading "Resources" [level=4] [ref=e327]
          - list [ref=e328]:
            - listitem [ref=e329]:
              - link "Blog" [ref=e330] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e331]:
              - link "FAQ" [ref=e332] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e333]:
          - heading "Company" [level=4] [ref=e334]
          - list [ref=e335]:
            - listitem [ref=e336]:
              - link "About" [ref=e337] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e338]:
              - link "Support" [ref=e339] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e340]:
              - link "Contact" [ref=e341] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e342]:
              - link "Privacy" [ref=e343] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e344]:
              - link "Terms" [ref=e345] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e346]:
      - paragraph [ref=e347]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e348]:
        - button "Select language" [ref=e350] [cursor=pointer]:
          - img [ref=e351]
          - generic [ref=e355]: EN
          - img [ref=e356]
        - paragraph [ref=e358]: All systems operational
  - region "Notifications"
```

# Test source

```ts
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
  250 |   });
  251 | 
  252 |   test('preview shows actual image content (not blank)', async ({ page }) => {
  253 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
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
> 313 |     await page.waitForFunction(
      |                ^ TimeoutError: page.waitForFunction: Timeout 15000ms exceeded.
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
```