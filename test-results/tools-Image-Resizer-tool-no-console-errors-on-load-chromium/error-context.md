# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Resizer tool >> no console errors on load
- Location: e2e/tools.spec.ts:198:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 9

- Array []
+ Array [
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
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
              - region "Settings" [ref=e80]:
                - generic [ref=e81]:
                  - heading "Settings" [level=2] [ref=e82]
                  - button "Crop" [ref=e84] [cursor=pointer]:
                    - img [ref=e85]
                    - text: Crop
                - generic [ref=e92]:
                  - generic [ref=e93]:
                    - generic [ref=e94]:
                      - generic [ref=e95]: Width
                      - generic [ref=e96]:
                        - spinbutton "Width" [ref=e97]: "800"
                        - generic [ref=e98]: px
                      - button "Locked" [pressed] [ref=e99] [cursor=pointer]:
                        - img [ref=e100]
                      - generic [ref=e103]:
                        - spinbutton [ref=e104]: "800"
                        - generic [ref=e105]: px
                    - generic [ref=e106]:
                      - generic [ref=e107]: Presets
                      - combobox "Presets" [ref=e108] [cursor=pointer]:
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
                  - generic [ref=e109]:
                    - generic [ref=e110]: Mode
                    - generic [ref=e111]:
                      - button "Fit" [ref=e112] [cursor=pointer]
                      - button "Fill" [ref=e113] [cursor=pointer]
                      - button "Stretch" [ref=e114] [cursor=pointer]
                  - group "Output Format" [ref=e115]:
                    - generic [ref=e116]: Output Format
                    - generic [ref=e117]:
                      - button "JPEG" [ref=e118] [cursor=pointer]
                      - button "PNG" [ref=e119] [cursor=pointer]
                      - button "WebP" [ref=e120] [cursor=pointer]
                  - generic [ref=e121]:
                    - generic [ref=e122]: Quality
                    - generic [ref=e123]:
                      - slider "Quality" [ref=e124] [cursor=pointer]: "92"
                      - generic [ref=e125]: 92%
            - generic [ref=e127]:
              - navigation "Breadcrumb" [ref=e128]:
                - list [ref=e129]:
                  - listitem [ref=e130]:
                    - link "Home" [ref=e131] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e132]:
                    - text: /
                    - link "Image Tools" [ref=e133] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e134]: / Image Resizer
              - generic [ref=e135]:
                - heading "Resize Photos for Social Media Without Uploading — Browser-Based Privacy-First Image Resizer" [level=2] [ref=e136]
                - paragraph [ref=e137]: ToolBox Image Resizer is a powerful, browser-based tool for resizing images to any dimensions. Whether you need to resize images for Instagram, Facebook, X/Twitter, LinkedIn, YouTube, or custom dimensions, this free online image resizer handles it all with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e138]: All image processing happens locally on your device using the HTML5 Canvas API with a step-down resizing algorithm for cleaner results. Your images never leave your computer, making ToolBox Image Resizer one of the most secure image resizing tools available. Choose from social media presets, set custom dimensions, and pick your output format — all in one place.
                - heading "Social Media Presets" [level=3] [ref=e139]
                - paragraph [ref=e140]: "Save time with built-in presets for every major social platform. No need to remember dimension specs — just pick your platform and resize instantly:"
                - list [ref=e141]:
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Instagram:"
                    - text: Square (1080×1080), Portrait (1080×1350), Story (1080×1920)
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Facebook:"
                    - text: Post (1200×630)
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "X / Twitter:"
                    - text: Post (1200×675), Header (1500×500)
                  - listitem [ref=e148]:
                    - strong [ref=e149]: "LinkedIn:"
                    - text: Banner (1584×396)
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "YouTube:"
                    - text: Thumbnail (1280×720)
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "HD & Full HD:"
                    - text: 1280×720 and 1920×1080 for presentations, wallpapers, and video stills
                - heading "Resize Modes Explained" [level=3] [ref=e154]
                - list [ref=e155]:
                  - listitem [ref=e156]:
                    - strong [ref=e157]: Fit
                    - text: — Maintains the original aspect ratio by adding white padding around the image. Best for social media posts where you want to preserve the entire image.
                  - listitem [ref=e158]:
                    - strong [ref=e159]: Fill
                    - text: — Scales the image to cover the entire target dimensions, cropping any overflow. Perfect for thumbnails and banners where full coverage matters.
                  - listitem [ref=e160]:
                    - strong [ref=e161]: Stretch
                    - text: — Distorts the image to exactly match the target width and height. Use sparingly, as it can change the image's proportions.
                - heading "How to Resize Images Online" [level=3] [ref=e162]
                - list [ref=e163]:
                  - listitem [ref=e164]:
                    - strong [ref=e165]: Upload
                    - text: — Click the upload area or drag and drop an image onto the page.
                  - listitem [ref=e166]:
                    - strong [ref=e167]: Set Dimensions
                    - text: — Enter custom width and height, or pick a social media preset from the dropdown.
                  - listitem [ref=e168]:
                    - strong [ref=e169]: Lock Aspect Ratio
                    - text: — Keep the aspect ratio locked to maintain proportions when changing dimensions.
                  - listitem [ref=e170]:
                    - strong [ref=e171]: Choose Mode
                    - text: — Select Fit, Fill, or Stretch depending on how you want the image to fit the target dimensions.
                  - listitem [ref=e172]:
                    - strong [ref=e173]: Select Format
                    - text: — Choose JPEG, PNG, or WebP as your output format and adjust quality.
                  - listitem [ref=e174]:
                    - strong [ref=e175]: Download
                    - text: — Preview the resized image and download. All processing stays in your browser.
                - heading "Common Use Cases" [level=3] [ref=e176]
                - list [ref=e177]:
                  - listitem [ref=e178]:
                    - strong [ref=e179]: "Resize images for Instagram:"
                    - text: Use the Instagram presets to get perfect square posts, portrait photos, or Stories without manual cropping.
                  - listitem [ref=e180]:
                    - strong [ref=e181]: "Resize for social media marketing:"
                    - text: Create consistent-sized images for Facebook posts, Twitter cards, LinkedIn banners, and YouTube thumbnails.
                  - listitem [ref=e182]:
                    - strong [ref=e183]: "Resize images for e-commerce:"
                    - text: Standardize product photos to uniform dimensions for your online store or marketplace listings.
                  - listitem [ref=e184]:
                    - strong [ref=e185]: "Resize for email signatures:"
                    - text: Scale down large images to fit email signature requirements (typically 300-600 pixels wide).
              - generic [ref=e186]:
                - generic [ref=e187]:
                  - paragraph [ref=e188]: Image Resizer
                  - heading "Frequently Asked Questions" [level=2] [ref=e189]
                - list [ref=e190]:
                  - listitem [ref=e191]:
                    - group [ref=e192]:
                      - generic "What image formats can I resize with ToolBox Image Resizer?" [ref=e193] [cursor=pointer]:
                        - generic [ref=e194]:
                          - generic [ref=e195]: "01"
                          - generic [ref=e196]: What image formats can I resize with ToolBox Image Resizer?
                        - img [ref=e198]
                  - listitem [ref=e199]:
                    - group [ref=e200]:
                      - generic "Will resizing reduce the quality of my image?" [ref=e201] [cursor=pointer]:
                        - generic [ref=e202]:
                          - generic [ref=e203]: "02"
                          - generic [ref=e204]: Will resizing reduce the quality of my image?
                        - img [ref=e206]
                  - listitem [ref=e207]:
                    - group [ref=e208]:
                      - generic "Does the resizer maintain the aspect ratio?" [ref=e209] [cursor=pointer]:
                        - generic [ref=e210]:
                          - generic [ref=e211]: "03"
                          - generic [ref=e212]: Does the resizer maintain the aspect ratio?
                        - img [ref=e214]
                  - listitem [ref=e215]:
                    - group [ref=e216]:
                      - generic "What are the social media preset sizes?" [ref=e217] [cursor=pointer]:
                        - generic [ref=e218]:
                          - generic [ref=e219]: "04"
                          - generic [ref=e220]: What are the social media preset sizes?
                        - img [ref=e222]
                  - listitem [ref=e223]:
                    - group [ref=e224]:
                      - generic "Is there a limit on how many images I can resize?" [ref=e225] [cursor=pointer]:
                        - generic [ref=e226]:
                          - generic [ref=e227]: "05"
                          - generic [ref=e228]: Is there a limit on how many images I can resize?
                        - img [ref=e230]
              - complementary [ref=e231]:
                - generic [ref=e232]:
                  - paragraph [ref=e233]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e234]
                - generic [ref=e235]:
                  - link "Image Compressor Compress images without losing quality" [ref=e236] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e237]: Image Compressor
                    - generic [ref=e238]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e239] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e240]: Image Converter
                    - generic [ref=e241]: Convert between image formats
                  - link "Rotate Image Rotate and flip images" [ref=e242] [cursor=pointer]:
                    - /url: /tools/rotator/
                    - strong [ref=e243]: Rotate Image
                    - generic [ref=e244]: Rotate and flip images
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e245] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e246]: Passport Photo Maker
                    - generic [ref=e247]: Create passport and ID photos
  - contentinfo [ref=e248]:
    - generic [ref=e249]:
      - generic [ref=e250]:
        - link "ToolBox Image — Home" [ref=e251] [cursor=pointer]:
          - /url: /
          - img [ref=e252]
          - generic [ref=e255]: ToolBox Image
        - paragraph [ref=e256]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e257]:
        - generic [ref=e258]:
          - heading "Tools" [level=4] [ref=e259]
          - list [ref=e260]:
            - listitem [ref=e261]:
              - link "Compressor" [ref=e262] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e263]:
              - link "Rotate Image" [ref=e264] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e265]:
              - link "Format Converter" [ref=e266] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e267]:
              - link "Image Resizer" [ref=e268] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e269]:
              - link "Image Cropper" [ref=e270] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e271]:
              - link "All Image Tools" [ref=e272] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e273]:
          - heading "Resources" [level=4] [ref=e274]
          - list [ref=e275]:
            - listitem [ref=e276]:
              - link "Blog" [ref=e277] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e278]:
              - link "FAQ" [ref=e279] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e280]:
          - heading "Company" [level=4] [ref=e281]
          - list [ref=e282]:
            - listitem [ref=e283]:
              - link "About" [ref=e284] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e285]:
              - link "Support" [ref=e286] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e287]:
              - link "Contact" [ref=e288] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e289]:
              - link "Privacy" [ref=e290] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e291]:
              - link "Terms" [ref=e292] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e293]:
      - paragraph [ref=e294]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e295]:
        - button "Select language" [ref=e297] [cursor=pointer]:
          - img [ref=e298]
          - generic [ref=e301]: EN
          - img [ref=e302]
        - paragraph [ref=e304]: All systems operational
  - generic [ref=e307]:
    - generic [ref=e309]:
      - link [ref=e310] [cursor=pointer]:
        - /url: //
      - generic [ref=e313]: Real women. Real photos. Real chats!
    - generic [ref=e315]:
      - link [ref=e316] [cursor=pointer]:
        - /url: //
      - generic [ref=e319]: Get cashback on your blackjack bets!
    - generic [ref=e321]:
      - link [ref=e322] [cursor=pointer]:
        - /url: //
      - generic [ref=e325]: "Deep Water: Watch secrets beneath the surface in HD"
    - generic [ref=e327]:
      - link [ref=e328] [cursor=pointer]:
        - /url: //
      - generic [ref=e331]: Stream Footbool For 100% Free
  - region "Notifications"
```

# Test source

```ts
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
  196 |   });
  197 | 
  198 |   test('no console errors on load', async ({ page }) => {
  199 |     const errors = await collectErrors(page);
  200 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
> 201 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```