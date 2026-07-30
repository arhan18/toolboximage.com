# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Converter tool >> no console errors on load
- Location: e2e/tools.spec.ts:159:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
                - generic [ref=e84]:
                  - group "Target Format" [ref=e85]:
                    - generic [ref=e86]: Target Format
                    - generic [ref=e87]:
                      - button "JPEG" [ref=e88] [cursor=pointer]
                      - button "PNG" [ref=e89] [cursor=pointer]
                      - button "WebP" [ref=e90] [cursor=pointer]
                      - button "AVIF" [ref=e91] [cursor=pointer]
                  - generic [ref=e92]:
                    - generic [ref=e93]: Quality
                    - generic [ref=e94]:
                      - slider "Quality" [ref=e95] [cursor=pointer]: "92"
                      - generic [ref=e96]: 92%
            - generic [ref=e98]:
              - navigation "Breadcrumb" [ref=e99]:
                - list [ref=e100]:
                  - listitem [ref=e101]:
                    - link "Home" [ref=e102] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e103]:
                    - text: /
                    - link "Image Tools" [ref=e104] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e105]: / Image Converter
              - generic [ref=e106]:
                - heading "Convert Images Without Uploading — Privacy-First Browser Image Converter for PNG, JPG, WebP & AVIF" [level=2] [ref=e107]
                - paragraph [ref=e108]: ToolBox Image Converter is a fast, browser-based tool for converting images between the most popular web formats. Whether you need to convert PNG to JPG, JPG to WebP, WebP to PNG, or any other combination of JPEG, PNG, WebP, and AVIF, this free online image converter handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e109]: Unlike online image converters that send your files to a remote server, ToolBox Image Converter processes everything locally using the HTML5 Canvas API. Your images stay on your device, making this one of the most secure image conversion tools available. The converter supports lossy and lossless formats, a quality slider for fine-grained control, and instant side-by-side previews so you can compare before and after.
                - heading "Supported Image Format Conversions" [level=3] [ref=e110]
                - paragraph [ref=e111]: "ToolBox Image Converter supports all combinations of the four most common image formats:"
                - list [ref=e112]:
                  - listitem [ref=e113]:
                    - strong [ref=e114]: "JPEG (JPG):"
                    - text: Best for photographs and complex images. Converts to WebP, PNG, and AVIF.
                  - listitem [ref=e115]:
                    - strong [ref=e116]: "PNG:"
                    - text: Best for graphics, screenshots, and images requiring transparency. Converts to JPEG, WebP, and AVIF.
                  - listitem [ref=e117]:
                    - strong [ref=e118]: "WebP:"
                    - text: Google's modern format with superior compression. Converts to JPEG, PNG, and AVIF.
                  - listitem [ref=e119]:
                    - strong [ref=e120]: "AVIF:"
                    - text: The next-generation format with the best compression ratios. Converts to JPEG, PNG, and WebP.
                - heading "Why Use ToolBox Image Converter?" [level=3] [ref=e121]
                - paragraph [ref=e122]: "Most image conversion tools either upload your files to a server (compromising privacy) or require software installation. ToolBox Image Converter is different:"
                - list [ref=e123]:
                  - listitem [ref=e124]:
                    - strong [ref=e125]: "100% Private:"
                    - text: No uploads, no servers. All conversion happens in your browser.
                  - listitem [ref=e126]:
                    - strong [ref=e127]: "No File Size Limits:"
                    - text: Convert images of any size — the limitation is your device's memory, not our tool.
                  - listitem [ref=e128]:
                    - strong [ref=e129]: "Quality Control:"
                    - text: Fine-tune output quality with a precise slider (1-100%) for the perfect balance of size and clarity.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "Instant Preview:"
                    - text: See your original and converted image side by side with exact file size information.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: "Free Forever:"
                    - text: No sign-up, no paywall, no credit card. Unlimited conversions.
                - heading "How to Convert Images Online" [level=3] [ref=e134]
                - paragraph [ref=e135]: "Converting images with ToolBox Image is simple and takes just a few seconds:"
                - list [ref=e136]:
                  - listitem [ref=e137]:
                    - strong [ref=e138]: Upload
                    - text: — Click the upload area or drag and drop an image file onto this page.
                  - listitem [ref=e139]:
                    - strong [ref=e140]: Select Format
                    - text: — Choose your target output format (JPEG, PNG, WebP, or AVIF).
                  - listitem [ref=e141]:
                    - strong [ref=e142]: Adjust Quality
                    - text: — Move the quality slider to control file size. Higher = better quality, lower = smaller file.
                  - listitem [ref=e143]:
                    - strong [ref=e144]: Preview
                    - text: — See the original and converted image side by side with file size details.
                  - listitem [ref=e145]:
                    - strong [ref=e146]: Download
                    - text: — Click download to save your converted image. Your original file is never modified.
                - heading "Common Use Cases" [level=3] [ref=e147]
                - list [ref=e148]:
                  - listitem [ref=e149]:
                    - strong [ref=e150]: "Convert HEIC to JPEG:"
                    - text: iPhone and iOS devices capture photos in HEIC format. Convert them to JPEG for wider compatibility on Windows, Android, and web platforms.
                  - listitem [ref=e151]:
                    - strong [ref=e152]: "Convert PNG to JPG for websites:"
                    - text: PNG images can be large. Converting to JPEG significantly reduces file size for faster page loads, especially for photographs.
                  - listitem [ref=e153]:
                    - strong [ref=e154]: "Convert JPG to WebP for better performance:"
                    - text: WebP offers 25-35% smaller file sizes than JPEG at equivalent quality, making your website faster.
                  - listitem [ref=e155]:
                    - strong [ref=e156]: "Convert WebP to PNG for editing:"
                    - text: Some image editors and design tools don't support WebP. Convert to PNG for full compatibility.
              - generic [ref=e157]:
                - generic [ref=e158]:
                  - paragraph [ref=e159]: Image Converter
                  - heading "Frequently Asked Questions" [level=2] [ref=e160]
                - list [ref=e161]:
                  - listitem [ref=e162]:
                    - group [ref=e163]:
                      - generic "What image formats can I convert with ToolBox Image Converter?" [ref=e164] [cursor=pointer]:
                        - generic [ref=e165]:
                          - generic [ref=e166]: "01"
                          - generic [ref=e167]: What image formats can I convert with ToolBox Image Converter?
                        - img [ref=e169]
                  - listitem [ref=e170]:
                    - group [ref=e171]:
                      - generic "Is the image converter really free and secure?" [ref=e172] [cursor=pointer]:
                        - generic [ref=e173]:
                          - generic [ref=e174]: "02"
                          - generic [ref=e175]: Is the image converter really free and secure?
                        - img [ref=e177]
                  - listitem [ref=e178]:
                    - group [ref=e179]:
                      - generic "Can I convert HEIC images to JPEG?" [ref=e180] [cursor=pointer]:
                        - generic [ref=e181]:
                          - generic [ref=e182]: "03"
                          - generic [ref=e183]: Can I convert HEIC images to JPEG?
                        - img [ref=e185]
                  - listitem [ref=e186]:
                    - group [ref=e187]:
                      - generic "What is the maximum file size I can convert?" [ref=e188] [cursor=pointer]:
                        - generic [ref=e189]:
                          - generic [ref=e190]: "04"
                          - generic [ref=e191]: What is the maximum file size I can convert?
                        - img [ref=e193]
                  - listitem [ref=e194]:
                    - group [ref=e195]:
                      - generic "Do I need to create an account to use the converter?" [ref=e196] [cursor=pointer]:
                        - generic [ref=e197]:
                          - generic [ref=e198]: "05"
                          - generic [ref=e199]: Do I need to create an account to use the converter?
                        - img [ref=e201]
              - complementary [ref=e202]:
                - generic [ref=e203]:
                  - paragraph [ref=e204]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e205]
                - generic [ref=e206]:
                  - link "Image Compressor Compress images without losing quality" [ref=e207] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e208]: Image Compressor
                    - generic [ref=e209]: Compress images without losing quality
                  - link "Image Resizer Resize images for any platform" [ref=e210] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e211]: Image Resizer
                    - generic [ref=e212]: Resize images for any platform
                  - link "Rotate Image Rotate and flip images" [ref=e213] [cursor=pointer]:
                    - /url: /tools/rotator/
                    - strong [ref=e214]: Rotate Image
                    - generic [ref=e215]: Rotate and flip images
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e216] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e217]: Passport Photo Maker
                    - generic [ref=e218]: Create passport and ID photos
  - contentinfo [ref=e219]:
    - generic [ref=e220]:
      - generic [ref=e221]:
        - link "ToolBox Image — Home" [ref=e222] [cursor=pointer]:
          - /url: /
          - img [ref=e223]
          - generic [ref=e226]: ToolBox Image
        - paragraph [ref=e227]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e228]:
        - generic [ref=e229]:
          - heading "Tools" [level=4] [ref=e230]
          - list [ref=e231]:
            - listitem [ref=e232]:
              - link "Compressor" [ref=e233] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e234]:
              - link "Rotate Image" [ref=e235] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e236]:
              - link "Format Converter" [ref=e237] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e238]:
              - link "Image Resizer" [ref=e239] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e240]:
              - link "Image Cropper" [ref=e241] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e242]:
              - link "All Image Tools" [ref=e243] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e244]:
          - heading "Resources" [level=4] [ref=e245]
          - list [ref=e246]:
            - listitem [ref=e247]:
              - link "Blog" [ref=e248] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e249]:
              - link "FAQ" [ref=e250] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e251]:
          - heading "Company" [level=4] [ref=e252]
          - list [ref=e253]:
            - listitem [ref=e254]:
              - link "About" [ref=e255] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e256]:
              - link "Support" [ref=e257] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e258]:
              - link "Contact" [ref=e259] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e260]:
              - link "Privacy" [ref=e261] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e262]:
              - link "Terms" [ref=e263] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e264]:
      - paragraph [ref=e265]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e266]:
        - button "Select language" [ref=e268] [cursor=pointer]:
          - img [ref=e269]
          - generic [ref=e272]: EN
          - img [ref=e273]
        - paragraph [ref=e275]: All systems operational
  - generic [ref=e278]:
    - generic [ref=e280]:
      - link [ref=e281] [cursor=pointer]:
        - /url: //
      - generic [ref=e284]: "Dune: Part 2"
    - generic [ref=e286]:
      - link [ref=e287] [cursor=pointer]:
        - /url: //
      - generic [ref=e290]: 100% Free football straming
    - generic [ref=e292]:
      - link [ref=e293] [cursor=pointer]:
        - /url: //
      - generic [ref=e296]: Hot girls are waitng for you here🔥
    - generic [ref=e298]:
      - link [ref=e299] [cursor=pointer]:
        - /url: //
      - generic [ref=e302]: Instagram girls want to date
  - region "Notifications"
```

# Test source

```ts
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
> 162 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```