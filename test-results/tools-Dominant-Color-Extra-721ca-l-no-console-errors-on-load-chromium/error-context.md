# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Dominant Color Extractor tool >> no console errors on load
- Location: e2e/tools.spec.ts:965:3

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
              - generic [ref=e57]: Dominant Color Extractor
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Dominant Color Extractor" [level=1] [ref=e63]
          - paragraph [ref=e64]: Upload any image and instantly extract its dominant color palette. Uses a smart color quantization algorithm to find the most prominent colors, displays them with HEX codes and percentage distribution. Configurable color count (3-12), exclude white/black toggles, and one-click copy. All processing happens in your browser — no uploads.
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
                - generic [ref=e84]:
                  - group "Number of Colors" [ref=e85]:
                    - generic [ref=e86]: Number of Colors
                    - generic [ref=e87]:
                      - slider [ref=e88]: "8"
                      - generic [ref=e89]: "8"
                  - group "Exclude White" [ref=e90]:
                    - generic [ref=e91]: Exclude White
                    - generic [ref=e92] [cursor=pointer]:
                      - checkbox [checked]
                  - group "Exclude Black" [ref=e94]:
                    - generic [ref=e95]: Exclude Black
                    - generic [ref=e96] [cursor=pointer]:
                      - checkbox
                  - button "Extract Palette" [disabled] [ref=e98]
            - generic [ref=e100]:
              - navigation "Breadcrumb" [ref=e101]:
                - list [ref=e102]:
                  - listitem [ref=e103]:
                    - link "Home" [ref=e104] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e105]:
                    - text: /
                    - link "Image Tools" [ref=e106] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e107]: / Dominant Color Extractor
              - generic [ref=e108]:
                - heading "Extract Color Palette from Image Without Uploading — Browser-Based Dominant Color Extractor for Designers" [level=2] [ref=e109]
                - paragraph [ref=e110]:
                  - text: ToolBox Image
                  - strong [ref=e111]: Dominant Color Extractor
                  - text: is a fast browser-based tool for
                  - strong [ref=e112]: extracting dominant colors from any image
                  - text: using intelligent color quantization. Whether you need to
                  - strong [ref=e113]: find the most prominent colors in a photo
                  - text: ","
                  - strong [ref=e114]: generate a color palette from an image
                  - text: ", or"
                  - strong [ref=e115]: analyze images for design consistency
                  - text: ", this free online tool handles it instantly — with no uploads, no sign-up, and no file size limits."
                - paragraph [ref=e116]:
                  - text: Unlike online palette generators that send your images to a remote server, ToolBox Image Dominant Color Extractor processes everything locally using the
                  - strong [ref=e117]: HTML5 Canvas API
                  - text: . Your images never leave your device, making this one of the most secure
                  - strong [ref=e118]: color extraction tools
                  - text: available online. Upload any image, click "Extract Palette", and get instant
                  - strong [ref=e119]: HEX codes, RGB values, and percentage coverage
                  - text: for the most dominant colors. Adjust the color count, exclude white or black backgrounds, and copy any color with one click.
                - heading "Why Use ToolBox Image Dominant Color Extractor?" [level=3] [ref=e120]
                - list [ref=e121]:
                  - listitem [ref=e122]:
                    - strong [ref=e123]: "100% Private:"
                    - text: No uploads, no servers. All color extraction happens in your browser using the Canvas API.
                  - listitem [ref=e124]:
                    - strong [ref=e125]: "Smart Algorithm:"
                    - text: Uses color quantization with bucket merging for accurate, fast extraction — optimized for browser performance.
                  - listitem [ref=e126]:
                    - strong [ref=e127]: "Configurable Color Count:"
                    - text: Choose from 3 to 12 colors to get the ideal level of detail. Default 8 provides a balanced palette.
                  - listitem [ref=e128]:
                    - strong [ref=e129]: "Exclude White/Black:"
                    - text: Filter out background colors with one click. Essential for product photos, logos, and images with solid backgrounds.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "Percentage Coverage:"
                    - text: Each color shows its proportional coverage, helping you understand which colors dominate the image.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: "One-Click Copy:"
                    - text: Click any color swatch to copy its HEX code to your clipboard instantly.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: "Free Forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited color extraction.
                - heading "How to Extract Dominant Colors from an Image" [level=3] [ref=e136]
                - paragraph [ref=e137]: "Extracting colors with ToolBox Image is quick and straightforward:"
                - list [ref=e138]:
                  - listitem [ref=e139]:
                    - strong [ref=e140]: Upload your image
                    - text: — Click the upload area or drag and drop an image file. Supports JPG, PNG, WebP, AVIF, and GIF.
                  - listitem [ref=e141]:
                    - strong [ref=e142]: Adjust settings
                    - text: — Use the "Number of Colors" slider to choose how many colors to extract (3-12). Toggle Exclude White or Exclude Black to filter out background colors.
                  - listitem [ref=e143]:
                    - strong [ref=e144]: Extract the palette
                    - text: — Click "Extract Palette" to analyze the image. The dominant colors appear instantly with HEX codes, RGB values, and percentage coverage bars.
                  - listitem [ref=e145]:
                    - strong [ref=e146]: Copy colors
                    - text: — Click on any color swatch or its HEX code to copy it to your clipboard. Use the colors in your design tools, code editor, or style sheets.
                - heading "Common Use Cases" [level=3] [ref=e147]
                - list [ref=e148]:
                  - listitem [ref=e149]:
                    - strong [ref=e150]: "Brand color analysis:"
                    - text: Upload competitor logos and brand images to extract their color palettes. Understand the color psychology and positioning of competing brands.
                  - listitem [ref=e151]:
                    - strong [ref=e152]: "Design inspiration:"
                    - text: Found an image with beautiful colors? Upload it and extract the palette to use as inspiration for your next design project. Build harmonious color schemes from nature, architecture, or art.
                  - listitem [ref=e153]:
                    - strong [ref=e154]: "Product photography optimization:"
                    - text: Extract dominant colors from product photos to ensure consistent color presentation across your catalog. Identify color trends in your product lineup.
                  - listitem [ref=e155]:
                    - strong [ref=e156]: "Social media content:"
                    - text: Extract color palettes from brand images and create coordinated social media posts. Maintain visual consistency across your feed.
                  - listitem [ref=e157]:
                    - strong [ref=e158]: "Website theming:"
                    - text: Generate dynamic color schemes for websites by extracting the dominant colors from hero images or brand assets.
                  - listitem [ref=e159]:
                    - strong [ref=e160]: "Digital art and illustration:"
                    - text: Extract reference palettes from photographs and use the dominant colors as a limited palette for digital painting or illustration.
              - generic [ref=e161]:
                - generic [ref=e162]:
                  - paragraph [ref=e163]: Dominant Color Extractor
                  - heading "Frequently Asked Questions" [level=2] [ref=e164]
                - list [ref=e165]:
                  - listitem [ref=e166]:
                    - group [ref=e167]:
                      - generic "How do I extract dominant colors from an image online?" [ref=e168] [cursor=pointer]:
                        - generic [ref=e169]:
                          - generic [ref=e170]: "01"
                          - generic [ref=e171]: How do I extract dominant colors from an image online?
                        - img [ref=e173]
                  - listitem [ref=e174]:
                    - group [ref=e175]:
                      - generic "What is a dominant color extractor used for?" [ref=e176] [cursor=pointer]:
                        - generic [ref=e177]:
                          - generic [ref=e178]: "02"
                          - generic [ref=e179]: What is a dominant color extractor used for?
                        - img [ref=e181]
                  - listitem [ref=e182]:
                    - group [ref=e183]:
                      - generic "How does the dominant color extraction algorithm work?" [ref=e184] [cursor=pointer]:
                        - generic [ref=e185]:
                          - generic [ref=e186]: "03"
                          - generic [ref=e187]: How does the dominant color extraction algorithm work?
                        - img [ref=e189]
                  - listitem [ref=e190]:
                    - group [ref=e191]:
                      - generic "Can I customize how many colors are extracted?" [ref=e192] [cursor=pointer]:
                        - generic [ref=e193]:
                          - generic [ref=e194]: "04"
                          - generic [ref=e195]: Can I customize how many colors are extracted?
                        - img [ref=e197]
                  - listitem [ref=e198]:
                    - group [ref=e199]:
                      - generic "What do Exclude White and Exclude Black do?" [ref=e200] [cursor=pointer]:
                        - generic [ref=e201]:
                          - generic [ref=e202]: "05"
                          - generic [ref=e203]: What do Exclude White and Exclude Black do?
                        - img [ref=e205]
                  - listitem [ref=e206]:
                    - group [ref=e207]:
                      - generic "Is my image uploaded to a server during color extraction?" [ref=e208] [cursor=pointer]:
                        - generic [ref=e209]:
                          - generic [ref=e210]: "06"
                          - generic [ref=e211]: Is my image uploaded to a server during color extraction?
                        - img [ref=e213]
                  - listitem [ref=e214]:
                    - group [ref=e215]:
                      - generic "What image formats are supported for color extraction?" [ref=e216] [cursor=pointer]:
                        - generic [ref=e217]:
                          - generic [ref=e218]: "07"
                          - generic [ref=e219]: What image formats are supported for color extraction?
                        - img [ref=e221]
              - complementary [ref=e222]:
                - generic [ref=e223]:
                  - paragraph [ref=e224]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e225]
                - generic [ref=e226]:
                  - link "Image Compressor Compress images without losing quality" [ref=e227] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e228]: Image Compressor
                    - generic [ref=e229]: Compress images without losing quality
                  - link "Color Picker from Image Pick colors from any image" [ref=e230] [cursor=pointer]:
                    - /url: /tools/color-picker/
                    - strong [ref=e231]: Color Picker from Image
                    - generic [ref=e232]: Pick colors from any image
                  - link "Image Converter Convert between image formats" [ref=e233] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e234]: Image Converter
                    - generic [ref=e235]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e236] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e237]: Image Resizer
                    - generic [ref=e238]: Resize images for any platform
              - complementary [ref=e239]:
                - generic [ref=e240]:
                  - paragraph [ref=e241]: Tool Comparisons
                  - heading "Compare Color Extraction Tools" [level=2] [ref=e242]
                - link "ToolBox Image vs Coolors Color palette extraction compared — free vs freemium" [ref=e244] [cursor=pointer]:
                  - /url: /toolbox-vs-coolors/
                  - strong [ref=e245]: ToolBox Image vs Coolors
                  - generic [ref=e246]: Color palette extraction compared — free vs freemium
  - contentinfo [ref=e247]:
    - generic [ref=e248]:
      - generic [ref=e249]:
        - link "ToolBox Image — Home" [ref=e250] [cursor=pointer]:
          - /url: /
          - img [ref=e251]
          - generic [ref=e254]: ToolBox Image
        - paragraph [ref=e255]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e256]:
        - generic [ref=e257]:
          - heading "Tools" [level=4] [ref=e258]
          - list [ref=e259]:
            - listitem [ref=e260]:
              - link "Compressor" [ref=e261] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e262]:
              - link "Rotate Image" [ref=e263] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e264]:
              - link "Format Converter" [ref=e265] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e266]:
              - link "Image Resizer" [ref=e267] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e268]:
              - link "Image Cropper" [ref=e269] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e270]:
              - link "All Image Tools" [ref=e271] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e272]:
          - heading "Resources" [level=4] [ref=e273]
          - list [ref=e274]:
            - listitem [ref=e275]:
              - link "Blog" [ref=e276] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e277]:
              - link "FAQ" [ref=e278] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e279]:
          - heading "Company" [level=4] [ref=e280]
          - list [ref=e281]:
            - listitem [ref=e282]:
              - link "About" [ref=e283] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e284]:
              - link "Support" [ref=e285] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e286]:
              - link "Contact" [ref=e287] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e288]:
              - link "Privacy" [ref=e289] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e290]:
              - link "Terms" [ref=e291] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e292]:
      - paragraph [ref=e293]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e294]:
        - button "Select language" [ref=e296] [cursor=pointer]:
          - img [ref=e297]
          - generic [ref=e300]: EN
          - img [ref=e301]
        - paragraph [ref=e303]: All systems operational
  - generic [ref=e306]:
    - generic [ref=e308]:
      - link [ref=e309] [cursor=pointer]:
        - /url: //
      - generic [ref=e312]: "Pegasus 3: Watch ONLINE in 4K"
    - generic [ref=e314]:
      - link [ref=e315] [cursor=pointer]:
        - /url: //
      - generic [ref=e318]: "The Witches (2020): Watch now"
    - generic [ref=e320]:
      - link [ref=e321] [cursor=pointer]:
        - /url: //
      - generic [ref=e324]: Hottest instagram selfies
    - generic [ref=e326]:
      - link [ref=e327] [cursor=pointer]:
        - /url: //
      - generic [ref=e330]: Check out this sexy game.
  - region "Notifications"
```

# Test source

```ts
  868  | 
  869  |   test('mode buttons are present and clickable', async ({ page }) => {
  870  |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  871  |     await uploadViaInput(page, TEST_IMAGE);
  872  | 
  873  |     const blurBtn = page.locator('[data-ir-mode="blur"]');
  874  |     const pxBtn = page.locator('[data-ir-mode="pixelate"]');
  875  |     const boBtn = page.locator('[data-ir-mode="blackout"]');
  876  | 
  877  |     await expect(blurBtn).toBeVisible({ timeout: 10000 });
  878  |     await expect(pxBtn).toBeVisible();
  879  |     await expect(boBtn).toBeVisible();
  880  | 
  881  |     // Click pixelate, then blackout
  882  |     await pxBtn.click();
  883  |     await expect(pxBtn).toHaveAttribute('data-active', 'true');
  884  |     await expect(blurBtn).toHaveAttribute('data-active', 'false');
  885  | 
  886  |     await boBtn.click();
  887  |     await expect(boBtn).toHaveAttribute('data-active', 'true');
  888  |     await expect(pxBtn).toHaveAttribute('data-active', 'false');
  889  |   });
  890  | 
  891  |   test('drawing on canvas reveals result and download sections', async ({ page }) => {
  892  |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  893  |     await uploadViaInput(page, TEST_IMAGE);
  894  | 
  895  |     const canvas = page.locator('[data-ir-result-canvas]');
  896  |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  897  | 
  898  |     // Use page.evaluate to apply redaction (bypassing mouse coordinate issues)
  899  |     await page.evaluate(() => {
  900  |       const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
  901  |       if (!canvasEl) return;
  902  |       // Dispatch mousedown with valid coordinates (center of canvas)
  903  |       const rect = canvasEl.getBoundingClientRect();
  904  |       const cx = rect.left + rect.width / 2;
  905  |       const cy = rect.top + rect.height / 2;
  906  |       canvasEl.dispatchEvent(new MouseEvent('mousedown', {
  907  |         clientX: cx, clientY: cy, bubbles: true, cancelable: true
  908  |       }));
  909  |     });
  910  |     await page.waitForTimeout(300);
  911  | 
  912  |     const resultSection = page.locator('[data-ir-result]');
  913  |     await expect(resultSection).toBeVisible({ timeout: 5000 });
  914  | 
  915  |     const downloadSection = page.locator('[data-ir-download]');
  916  |     await expect(downloadSection).toBeVisible({ timeout: 5000 });
  917  | 
  918  |     // Undo button should be enabled
  919  |     const undoBtn = page.locator('[data-ir-undo]');
  920  |     await expect(undoBtn).not.toBeDisabled({ timeout: 5000 });
  921  | 
  922  |     // Clear should work
  923  |     const clearBtn = page.locator('[data-ir-clear]');
  924  |     await expect(clearBtn).not.toBeDisabled();
  925  |     await clearBtn.click();
  926  |     await expect(downloadSection).toBeHidden();
  927  |   });
  928  | 
  929  |   test('downloads redacted image as PNG', async ({ page }) => {
  930  |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  931  |     await uploadViaInput(page, TEST_IMAGE);
  932  | 
  933  |     const canvas = page.locator('[data-ir-result-canvas]');
  934  |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  935  | 
  936  |     // Trigger redaction to enable download
  937  |     await page.evaluate(() => {
  938  |       const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
  939  |       if (!canvasEl) return;
  940  |       const rect = canvasEl.getBoundingClientRect();
  941  |       const cx = rect.left + rect.width / 2;
  942  |       const cy = rect.top + rect.height / 2;
  943  |       canvasEl.dispatchEvent(new MouseEvent('mousedown', {
  944  |         clientX: cx, clientY: cy, bubbles: true, cancelable: true
  945  |       }));
  946  |     });
  947  |     await page.waitForTimeout(300);
  948  | 
  949  |     const { suggestedName, buffer } = await captureDownload(
  950  |       page,
  951  |       page.locator('[data-ir-download-btn]')
  952  |     );
  953  |     expect(suggestedName).toMatch(/demo-before_redacted\.\w+$/i);
  954  |     expect(checkMagic(buffer, 'png')).toBe(true);
  955  |     expect(buffer.length).toBeGreaterThan(500);
  956  |   });
  957  | });
  958  | 
  959  | test.describe('Dominant Color Extractor tool', () => {
  960  |   test('upload zone is visible', async ({ page }) => {
  961  |     await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
  962  |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  963  |   });
  964  | 
  965  |   test('no console errors on load', async ({ page }) => {
  966  |     const errors = await collectErrors(page);
  967  |     await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
> 968  |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
  969  |   });
  970  | 
  971  |   test('uploads image and shows preview', async ({ page }) => {
  972  |     await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
  973  |     await page.locator('[data-dce-file-input]').setInputFiles(TEST_IMAGE);
  974  | 
  975  |     const extractBtn = page.locator('[data-dce-extract]');
  976  |     await expect(extractBtn).not.toBeDisabled({ timeout: 10000 });
  977  | 
  978  |     const preview = page.locator('[data-dce-preview]');
  979  |     await expect(preview).not.toBeHidden({ timeout: 5000 });
  980  | 
  981  |     const previewImg = page.locator('[data-dce-preview-img]');
  982  |     await expect(previewImg).not.toHaveAttribute('src', '', { timeout: 5000 });
  983  |   });
  984  | 
  985  |   test('extract palette button works', async ({ page }) => {
  986  |     await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
  987  |     await page.locator('[data-dce-file-input]').setInputFiles(TEST_IMAGE);
  988  | 
  989  |     const extractBtn = page.locator('[data-dce-extract]');
  990  |     await expect(extractBtn).not.toBeDisabled({ timeout: 10000 });
  991  |     await extractBtn.click();
  992  | 
  993  |     const palette = page.locator('[data-dce-palette]');
  994  |     await expect(palette).not.toBeHidden({ timeout: 15000 });
  995  |   });
  996  | 
  997  |   test('settings controls are visible', async ({ page }) => {
  998  |     await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
  999  |     await page.locator('[data-dce-file-input]').setInputFiles(TEST_IMAGE);
  1000 | 
  1001 |     const extractBtn = page.locator('[data-dce-extract]');
  1002 |     await expect(extractBtn).toBeVisible({ timeout: 10000 });
  1003 | 
  1004 |     const colorCountSlider = page.locator('[data-dce-count]');
  1005 |     await expect(colorCountSlider).toBeVisible({ timeout: 5000 });
  1006 | 
  1007 |     const excludeWhite = page.locator('.dce-switch-track').first();
  1008 |     await expect(excludeWhite).toBeVisible({ timeout: 5000 });
  1009 | 
  1010 |     const excludeBlack = page.locator('.dce-switch-track').last();
  1011 |     await expect(excludeBlack).toBeVisible({ timeout: 5000 });
  1012 |   });
  1013 | 
  1014 |   // ── SVG Optimizer ───────────────────────────────────────────
  1015 | 
  1016 |   const TEST_SVG = path.resolve('e2e/fixtures/test.svg');
  1017 | 
  1018 |   test.describe('SVG Optimizer', () => {
  1019 |     test('page loads with upload zone', async ({ page }) => {
  1020 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1021 |       await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1022 |     });
  1023 | 
  1024 |     test('upload SVG shows preview', async ({ page }) => {
  1025 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1026 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1027 |       const controls = page.locator('[data-so-controls]');
  1028 |       await expect(controls).toBeVisible({ timeout: 10000 });
  1029 |     });
  1030 | 
  1031 |     test('optimize button becomes active after upload', async ({ page }) => {
  1032 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1033 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1034 |       const optimizeBtn = page.locator('[data-so-optimize]');
  1035 |       await expect(optimizeBtn).toBeVisible({ timeout: 10000 });
  1036 |     });
  1037 | 
  1038 |     test('optimization options are togglable', async ({ page }) => {
  1039 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1040 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1041 |       const commentsToggle = page.locator('[data-so-opt="removeComments"]');
  1042 |       await expect(commentsToggle).toBeChecked();
  1043 |       await page.locator('label:has([data-so-opt="removeComments"]) > .so-toggle-track').click();
  1044 |       await expect(commentsToggle).not.toBeChecked();
  1045 |       await page.locator('label:has([data-so-opt="removeComments"]) > .so-toggle-track').click();
  1046 |       await expect(commentsToggle).toBeChecked();
  1047 |     });
  1048 | 
  1049 |     test('reset button clears state', async ({ page }) => {
  1050 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1051 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1052 |       const controls = page.locator('[data-so-controls]');
  1053 |       await expect(controls).not.toHaveAttribute('hidden', { timeout: 15000 });
  1054 |       const resetBtn = page.locator('[data-so-reset]');
  1055 |       await expect(resetBtn).toBeVisible({ timeout: 5000 });
  1056 |       await resetBtn.click();
  1057 |       await expect(controls).toHaveAttribute('hidden', '', { timeout: 5000 });
  1058 |     });
  1059 | 
  1060 |     test('drag-drop zone is present', async ({ page }) => {
  1061 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1062 |       await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1063 |     });
  1064 | 
  1065 |     test('no console errors on load', async ({ page }) => {
  1066 |       const errors: string[] = [];
  1067 |       page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1068 |       page.on('pageerror', (err) => errors.push(err.message));
```