# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Converter tool >> rejects invalid file upload
- Location: e2e/tools.spec.ts:182:3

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
              - generic [ref=e57]: Image Converter
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Converter" [level=1] [ref=e63]
          - paragraph [ref=e64]: Batch convert images between formats while preserving quality. Perfect for converting HEIC to JPG, WebP to PNG, or preparing assets for specific platforms.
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
                  - paragraph [ref=e79]: JPEG, PNG, WEBP, AVIF, GIF, SVG+XML, HEIC
                - alert [ref=e80]:
                  - paragraph [ref=e81]: Skipped
                  - list [ref=e82]:
                    - listitem [ref=e83]: not-an-image.txt
              - region "Settings" [ref=e84]:
                - heading "Settings" [level=2] [ref=e86]
                - generic [ref=e88]:
                  - group "Target Format" [ref=e89]:
                    - generic [ref=e90]: Target Format
                    - generic [ref=e91]:
                      - button "JPEG" [ref=e92] [cursor=pointer]
                      - button "PNG" [ref=e93] [cursor=pointer]
                      - button "WebP" [ref=e94] [cursor=pointer]
                      - button "AVIF" [ref=e95] [cursor=pointer]
                  - generic [ref=e96]:
                    - generic [ref=e97]: Quality
                    - generic [ref=e98]:
                      - slider "Quality" [ref=e99] [cursor=pointer]: "92"
                      - generic [ref=e100]: 92%
            - generic [ref=e102]:
              - navigation "Breadcrumb" [ref=e103]:
                - list [ref=e104]:
                  - listitem [ref=e105]:
                    - link "Home" [ref=e106] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e107]:
                    - text: /
                    - link "Image Tools" [ref=e108] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e109]: / Image Converter
              - generic [ref=e110]:
                - heading "Convert Images Without Uploading — Privacy-First Browser Image Converter for PNG, JPG, WebP & AVIF" [level=2] [ref=e111]
                - paragraph [ref=e112]: ToolBox Image Converter is a fast, browser-based tool for converting images between the most popular web formats. Whether you need to convert PNG to JPG, JPG to WebP, WebP to PNG, or any other combination of JPEG, PNG, WebP, and AVIF, this free online image converter handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e113]: Unlike online image converters that send your files to a remote server, ToolBox Image Converter processes everything locally using the HTML5 Canvas API. Your images stay on your device, making this one of the most secure image conversion tools available. The converter supports lossy and lossless formats, a quality slider for fine-grained control, and instant side-by-side previews so you can compare before and after.
                - heading "Supported Image Format Conversions" [level=3] [ref=e114]
                - paragraph [ref=e115]: "ToolBox Image Converter supports all combinations of the four most common image formats:"
                - list [ref=e116]:
                  - listitem [ref=e117]:
                    - strong [ref=e118]: "JPEG (JPG):"
                    - text: Best for photographs and complex images. Converts to WebP, PNG, and AVIF.
                  - listitem [ref=e119]:
                    - strong [ref=e120]: "PNG:"
                    - text: Best for graphics, screenshots, and images requiring transparency. Converts to JPEG, WebP, and AVIF.
                  - listitem [ref=e121]:
                    - strong [ref=e122]: "WebP:"
                    - text: Google's modern format with superior compression. Converts to JPEG, PNG, and AVIF.
                  - listitem [ref=e123]:
                    - strong [ref=e124]: "AVIF:"
                    - text: The next-generation format with the best compression ratios. Converts to JPEG, PNG, and WebP.
                - heading "Why Use ToolBox Image Converter?" [level=3] [ref=e125]
                - paragraph [ref=e126]: "Most image conversion tools either upload your files to a server (compromising privacy) or require software installation. ToolBox Image Converter is different:"
                - list [ref=e127]:
                  - listitem [ref=e128]:
                    - strong [ref=e129]: "100% Private:"
                    - text: No uploads, no servers. All conversion happens in your browser.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "No File Size Limits:"
                    - text: Convert images of any size — the limitation is your device's memory, not our tool.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: "Quality Control:"
                    - text: Fine-tune output quality with a precise slider (1-100%) for the perfect balance of size and clarity.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: "Instant Preview:"
                    - text: See your original and converted image side by side with exact file size information.
                  - listitem [ref=e136]:
                    - strong [ref=e137]: "Free Forever:"
                    - text: No sign-up, no paywall, no credit card. Unlimited conversions.
                - heading "How to Convert Images Online" [level=3] [ref=e138]
                - paragraph [ref=e139]: "Converting images with ToolBox Image is simple and takes just a few seconds:"
                - list [ref=e140]:
                  - listitem [ref=e141]:
                    - strong [ref=e142]: Upload
                    - text: — Click the upload area or drag and drop an image file onto this page.
                  - listitem [ref=e143]:
                    - strong [ref=e144]: Select Format
                    - text: — Choose your target output format (JPEG, PNG, WebP, or AVIF).
                  - listitem [ref=e145]:
                    - strong [ref=e146]: Adjust Quality
                    - text: — Move the quality slider to control file size. Higher = better quality, lower = smaller file.
                  - listitem [ref=e147]:
                    - strong [ref=e148]: Preview
                    - text: — See the original and converted image side by side with file size details.
                  - listitem [ref=e149]:
                    - strong [ref=e150]: Download
                    - text: — Click download to save your converted image. Your original file is never modified.
                - heading "Common Use Cases" [level=3] [ref=e151]
                - list [ref=e152]:
                  - listitem [ref=e153]:
                    - strong [ref=e154]: "Convert HEIC to JPEG:"
                    - text: iPhone and iOS devices capture photos in HEIC format. Convert them to JPEG for wider compatibility on Windows, Android, and web platforms.
                  - listitem [ref=e155]:
                    - strong [ref=e156]: "Convert PNG to JPG for websites:"
                    - text: PNG images can be large. Converting to JPEG significantly reduces file size for faster page loads, especially for photographs.
                  - listitem [ref=e157]:
                    - strong [ref=e158]: "Convert JPG to WebP for better performance:"
                    - text: WebP offers 25-35% smaller file sizes than JPEG at equivalent quality, making your website faster.
                  - listitem [ref=e159]:
                    - strong [ref=e160]: "Convert WebP to PNG for editing:"
                    - text: Some image editors and design tools don't support WebP. Convert to PNG for full compatibility.
              - generic [ref=e161]:
                - generic [ref=e162]:
                  - paragraph [ref=e163]: Image Converter
                  - heading "Frequently Asked Questions" [level=2] [ref=e164]
                - list [ref=e165]:
                  - listitem [ref=e166]:
                    - group [ref=e167]:
                      - generic "What image formats can I convert with ToolBox Image Converter?" [ref=e168] [cursor=pointer]:
                        - generic [ref=e169]:
                          - generic [ref=e170]: "01"
                          - generic [ref=e171]: What image formats can I convert with ToolBox Image Converter?
                        - img [ref=e173]
                  - listitem [ref=e174]:
                    - group [ref=e175]:
                      - generic "Is the image converter really free and secure?" [ref=e176] [cursor=pointer]:
                        - generic [ref=e177]:
                          - generic [ref=e178]: "02"
                          - generic [ref=e179]: Is the image converter really free and secure?
                        - img [ref=e181]
                  - listitem [ref=e182]:
                    - group [ref=e183]:
                      - generic "Can I convert HEIC images to JPEG?" [ref=e184] [cursor=pointer]:
                        - generic [ref=e185]:
                          - generic [ref=e186]: "03"
                          - generic [ref=e187]: Can I convert HEIC images to JPEG?
                        - img [ref=e189]
                  - listitem [ref=e190]:
                    - group [ref=e191]:
                      - generic "What is the maximum file size I can convert?" [ref=e192] [cursor=pointer]:
                        - generic [ref=e193]:
                          - generic [ref=e194]: "04"
                          - generic [ref=e195]: What is the maximum file size I can convert?
                        - img [ref=e197]
                  - listitem [ref=e198]:
                    - group [ref=e199]:
                      - generic "Do I need to create an account to use the converter?" [ref=e200] [cursor=pointer]:
                        - generic [ref=e201]:
                          - generic [ref=e202]: "05"
                          - generic [ref=e203]: Do I need to create an account to use the converter?
                        - img [ref=e205]
              - complementary [ref=e206]:
                - generic [ref=e207]:
                  - paragraph [ref=e208]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e209]
                - generic [ref=e210]:
                  - link "Image Compressor Compress images without losing quality" [ref=e211] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e212]: Image Compressor
                    - generic [ref=e213]: Compress images without losing quality
                  - link "Image Resizer Resize images for any platform" [ref=e214] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e215]: Image Resizer
                    - generic [ref=e216]: Resize images for any platform
                  - link "Rotate Image Rotate and flip images" [ref=e217] [cursor=pointer]:
                    - /url: /tools/rotator/
                    - strong [ref=e218]: Rotate Image
                    - generic [ref=e219]: Rotate and flip images
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e220] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e221]: Passport Photo Maker
                    - generic [ref=e222]: Create passport and ID photos
  - contentinfo [ref=e223]:
    - generic [ref=e224]:
      - generic [ref=e225]:
        - link "ToolBox Image — Home" [ref=e226] [cursor=pointer]:
          - /url: /
          - img [ref=e227]
          - generic [ref=e230]: ToolBox Image
        - paragraph [ref=e231]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e232]:
        - generic [ref=e233]:
          - heading "Tools" [level=4] [ref=e234]
          - list [ref=e235]:
            - listitem [ref=e236]:
              - link "Compressor" [ref=e237] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e238]:
              - link "Rotate Image" [ref=e239] [cursor=pointer]:
                - /url: /tools/rotator/
            - listitem [ref=e240]:
              - link "Format Converter" [ref=e241] [cursor=pointer]:
                - /url: /tools/converter/
            - listitem [ref=e242]:
              - link "Image Resizer" [ref=e243] [cursor=pointer]:
                - /url: /tools/resizer/
            - listitem [ref=e244]:
              - link "Image Cropper" [ref=e245] [cursor=pointer]:
                - /url: /tools/cropper/
            - listitem [ref=e246]:
              - link "All Image Tools" [ref=e247] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e248]:
          - heading "Resources" [level=4] [ref=e249]
          - list [ref=e250]:
            - listitem [ref=e251]:
              - link "Blog" [ref=e252] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e253]:
              - link "FAQ" [ref=e254] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e255]:
          - heading "Company" [level=4] [ref=e256]
          - list [ref=e257]:
            - listitem [ref=e258]:
              - link "About" [ref=e259] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e260]:
              - link "Support" [ref=e261] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e262]:
              - link "Contact" [ref=e263] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e264]:
              - link "Privacy" [ref=e265] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e266]:
              - link "Terms" [ref=e267] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e268]:
      - paragraph [ref=e269]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e270]:
        - button "Select language" [ref=e272] [cursor=pointer]:
          - img [ref=e273]
          - generic [ref=e276]: EN
          - img [ref=e277]
        - paragraph [ref=e279]: All systems operational
  - region "Notifications"
```

# Test source

```ts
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
  185 |     await uploadViaInput(page, INVALID_FILE);
  186 |     const errorEl = page.locator('[data-tool-errors]');
  187 |     await expect(errorEl).not.toBeHidden({ timeout: 5000 });
> 188 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```