# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Resizer tool >> rejects invalid file upload
- Location: e2e/tools.spec.ts:243:3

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
              - generic [ref=e57]: Image Resizer
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Resizer" [level=1] [ref=e63]
          - paragraph [ref=e64]: Resize images for social media with preset dimension profiles for Instagram, Twitter, LinkedIn, and more. Aspect-ratio lock, fit/fill modes, batch resize.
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
                - generic [ref=e85]:
                  - heading "Settings" [level=2] [ref=e86]
                  - button "Crop" [ref=e88] [cursor=pointer]:
                    - img [ref=e89]
                    - text: Crop
                - generic [ref=e96]:
                  - generic [ref=e97]:
                    - generic [ref=e98]:
                      - generic [ref=e99]: Width
                      - generic [ref=e100]:
                        - spinbutton "Width" [ref=e101]: "800"
                        - generic [ref=e102]: px
                      - button "Locked" [pressed] [ref=e103] [cursor=pointer]:
                        - img [ref=e104]
                      - generic [ref=e107]:
                        - spinbutton [ref=e108]: "800"
                        - generic [ref=e109]: px
                    - generic [ref=e110]:
                      - generic [ref=e111]: Presets
                      - combobox "Presets" [ref=e112] [cursor=pointer]:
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
                  - generic [ref=e113]:
                    - generic [ref=e114]: Mode
                    - generic [ref=e115]:
                      - button "Fit" [ref=e116] [cursor=pointer]
                      - button "Fill" [ref=e117] [cursor=pointer]
                      - button "Stretch" [ref=e118] [cursor=pointer]
                  - group "Output Format" [ref=e119]:
                    - generic [ref=e120]: Output Format
                    - generic [ref=e121]:
                      - button "JPEG" [ref=e122] [cursor=pointer]
                      - button "PNG" [ref=e123] [cursor=pointer]
                      - button "WebP" [ref=e124] [cursor=pointer]
                  - generic [ref=e125]:
                    - generic [ref=e126]: Quality
                    - generic [ref=e127]:
                      - slider "Quality" [ref=e128] [cursor=pointer]: "92"
                      - generic [ref=e129]: 92%
            - generic [ref=e131]:
              - navigation "Breadcrumb" [ref=e132]:
                - list [ref=e133]:
                  - listitem [ref=e134]:
                    - link "Home" [ref=e135] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e136]:
                    - text: /
                    - link "Image Tools" [ref=e137] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e138]: / Image Resizer
              - generic [ref=e139]:
                - heading "Resize Photos for Social Media Without Uploading — Browser-Based Privacy-First Image Resizer" [level=2] [ref=e140]
                - paragraph [ref=e141]: ToolBox Image Resizer is a powerful, browser-based tool for resizing images to any dimensions. Whether you need to resize images for Instagram, Facebook, X/Twitter, LinkedIn, YouTube, or custom dimensions, this free online image resizer handles it all with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e142]: All image processing happens locally on your device using the HTML5 Canvas API with a step-down resizing algorithm for cleaner results. Your images never leave your computer, making ToolBox Image Resizer one of the most secure image resizing tools available. Choose from social media presets, set custom dimensions, and pick your output format — all in one place.
                - heading "Social Media Presets" [level=3] [ref=e143]
                - paragraph [ref=e144]: "Save time with built-in presets for every major social platform. No need to remember dimension specs — just pick your platform and resize instantly:"
                - list [ref=e145]:
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Instagram:"
                    - text: Square (1080×1080), Portrait (1080×1350), Story (1080×1920)
                  - listitem [ref=e148]:
                    - strong [ref=e149]: "Facebook:"
                    - text: Post (1200×630)
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "X / Twitter:"
                    - text: Post (1200×675), Header (1500×500)
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "LinkedIn:"
                    - text: Banner (1584×396)
                  - listitem [ref=e154]:
                    - strong [ref=e155]: "YouTube:"
                    - text: Thumbnail (1280×720)
                  - listitem [ref=e156]:
                    - strong [ref=e157]: "HD & Full HD:"
                    - text: 1280×720 and 1920×1080 for presentations, wallpapers, and video stills
                - heading "Resize Modes Explained" [level=3] [ref=e158]
                - list [ref=e159]:
                  - listitem [ref=e160]:
                    - strong [ref=e161]: Fit
                    - text: — Maintains the original aspect ratio by adding white padding around the image. Best for social media posts where you want to preserve the entire image.
                  - listitem [ref=e162]:
                    - strong [ref=e163]: Fill
                    - text: — Scales the image to cover the entire target dimensions, cropping any overflow. Perfect for thumbnails and banners where full coverage matters.
                  - listitem [ref=e164]:
                    - strong [ref=e165]: Stretch
                    - text: — Distorts the image to exactly match the target width and height. Use sparingly, as it can change the image's proportions.
                - heading "How to Resize Images Online" [level=3] [ref=e166]
                - list [ref=e167]:
                  - listitem [ref=e168]:
                    - strong [ref=e169]: Upload
                    - text: — Click the upload area or drag and drop an image onto the page.
                  - listitem [ref=e170]:
                    - strong [ref=e171]: Set Dimensions
                    - text: — Enter custom width and height, or pick a social media preset from the dropdown.
                  - listitem [ref=e172]:
                    - strong [ref=e173]: Lock Aspect Ratio
                    - text: — Keep the aspect ratio locked to maintain proportions when changing dimensions.
                  - listitem [ref=e174]:
                    - strong [ref=e175]: Choose Mode
                    - text: — Select Fit, Fill, or Stretch depending on how you want the image to fit the target dimensions.
                  - listitem [ref=e176]:
                    - strong [ref=e177]: Select Format
                    - text: — Choose JPEG, PNG, or WebP as your output format and adjust quality.
                  - listitem [ref=e178]:
                    - strong [ref=e179]: Download
                    - text: — Preview the resized image and download. All processing stays in your browser.
                - heading "Common Use Cases" [level=3] [ref=e180]
                - list [ref=e181]:
                  - listitem [ref=e182]:
                    - strong [ref=e183]: "Resize images for Instagram:"
                    - text: Use the Instagram presets to get perfect square posts, portrait photos, or Stories without manual cropping.
                  - listitem [ref=e184]:
                    - strong [ref=e185]: "Resize for social media marketing:"
                    - text: Create consistent-sized images for Facebook posts, Twitter cards, LinkedIn banners, and YouTube thumbnails.
                  - listitem [ref=e186]:
                    - strong [ref=e187]: "Resize images for e-commerce:"
                    - text: Standardize product photos to uniform dimensions for your online store or marketplace listings.
                  - listitem [ref=e188]:
                    - strong [ref=e189]: "Resize for email signatures:"
                    - text: Scale down large images to fit email signature requirements (typically 300-600 pixels wide).
              - generic [ref=e190]:
                - generic [ref=e191]:
                  - paragraph [ref=e192]: Image Resizer
                  - heading "Frequently Asked Questions" [level=2] [ref=e193]
                - list [ref=e194]:
                  - listitem [ref=e195]:
                    - group [ref=e196]:
                      - generic "What image formats can I resize with ToolBox Image Resizer?" [ref=e197] [cursor=pointer]:
                        - generic [ref=e198]:
                          - generic [ref=e199]: "01"
                          - generic [ref=e200]: What image formats can I resize with ToolBox Image Resizer?
                        - img [ref=e202]
                  - listitem [ref=e203]:
                    - group [ref=e204]:
                      - generic "Will resizing reduce the quality of my image?" [ref=e205] [cursor=pointer]:
                        - generic [ref=e206]:
                          - generic [ref=e207]: "02"
                          - generic [ref=e208]: Will resizing reduce the quality of my image?
                        - img [ref=e210]
                  - listitem [ref=e211]:
                    - group [ref=e212]:
                      - generic "Does the resizer maintain the aspect ratio?" [ref=e213] [cursor=pointer]:
                        - generic [ref=e214]:
                          - generic [ref=e215]: "03"
                          - generic [ref=e216]: Does the resizer maintain the aspect ratio?
                        - img [ref=e218]
                  - listitem [ref=e219]:
                    - group [ref=e220]:
                      - generic "What are the social media preset sizes?" [ref=e221] [cursor=pointer]:
                        - generic [ref=e222]:
                          - generic [ref=e223]: "04"
                          - generic [ref=e224]: What are the social media preset sizes?
                        - img [ref=e226]
                  - listitem [ref=e227]:
                    - group [ref=e228]:
                      - generic "Is there a limit on how many images I can resize?" [ref=e229] [cursor=pointer]:
                        - generic [ref=e230]:
                          - generic [ref=e231]: "05"
                          - generic [ref=e232]: Is there a limit on how many images I can resize?
                        - img [ref=e234]
              - complementary [ref=e235]:
                - generic [ref=e236]:
                  - paragraph [ref=e237]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e238]
                - generic [ref=e239]:
                  - link "Image Compressor Compress images without losing quality" [ref=e240] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e241]: Image Compressor
                    - generic [ref=e242]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e243] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e244]: Image Converter
                    - generic [ref=e245]: Convert between image formats
                  - link "Rotate Image Rotate and flip images" [ref=e246] [cursor=pointer]:
                    - /url: /tools/rotator/
                    - strong [ref=e247]: Rotate Image
                    - generic [ref=e248]: Rotate and flip images
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e249] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e250]: Passport Photo Maker
                    - generic [ref=e251]: Create passport and ID photos
  - contentinfo [ref=e252]:
    - generic [ref=e253]:
      - generic [ref=e254]:
        - link "ToolBox Image — Home" [ref=e255] [cursor=pointer]:
          - /url: /
          - img [ref=e256]
          - generic [ref=e259]: ToolBox Image
        - paragraph [ref=e260]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e261]:
        - generic [ref=e262]:
          - heading "Tools" [level=4] [ref=e263]
          - list [ref=e264]:
            - listitem [ref=e265]:
              - link "Compressor" [ref=e266] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e267]:
              - link "Rotate Image" [ref=e268] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e269]:
              - link "Format Converter" [ref=e270] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e271]:
              - link "Image Resizer" [ref=e272] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e273]:
              - link "Image Cropper" [ref=e274] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e275]:
              - link "All Image Tools" [ref=e276] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e277]:
          - heading "Resources" [level=4] [ref=e278]
          - list [ref=e279]:
            - listitem [ref=e280]:
              - link "Blog" [ref=e281] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e282]:
              - link "FAQ" [ref=e283] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e284]:
          - heading "Company" [level=4] [ref=e285]
          - list [ref=e286]:
            - listitem [ref=e287]:
              - link "About" [ref=e288] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e289]:
              - link "Support" [ref=e290] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e291]:
              - link "Contact" [ref=e292] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e293]:
              - link "Privacy" [ref=e294] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e295]:
              - link "Terms" [ref=e296] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e297]:
      - paragraph [ref=e298]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e299]:
        - button "Select language" [ref=e301] [cursor=pointer]:
          - img [ref=e302]
          - generic [ref=e305]: EN
          - img [ref=e306]
        - paragraph [ref=e308]: All systems operational
  - generic [ref=e311]:
    - generic [ref=e313]:
      - link [ref=e314] [cursor=pointer]:
        - /url: //
      - generic [ref=e317]: Russian brides agency [Free Signup]
    - generic [ref=e319]:
      - link [ref=e320] [cursor=pointer]:
        - /url: //
      - generic [ref=e323]: "Dune: Part 2"
    - generic [ref=e325]:
      - link [ref=e326] [cursor=pointer]:
        - /url: //
      - generic [ref=e329]: Ukrainian girls looking for men
    - generic [ref=e331]:
      - link [ref=e332] [cursor=pointer]:
        - /url: //
      - generic [ref=e335]: Bad Boys 4 (2024)
  - region "Notifications"
```

# Test source

```ts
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
> 249 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```