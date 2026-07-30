# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Denoiser tool >> no console errors on load
- Location: e2e/tools.spec.ts:1092:3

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
              - generic [ref=e57]: Image Denoiser
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Denoiser" [level=1] [ref=e63]
          - paragraph [ref=e64]: Reduce unwanted noise and grain from your photos with two powerful denoising modes. The Median filter removes salt-and-pepper noise while preserving edges. The Gaussian blur smooths out uniform noise for a cleaner look. Adjust strength in real time, preview side by side, and download. All processing happens locally — no uploads.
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
                  - group "Mode" [ref=e85]:
                    - generic [ref=e86]: Mode
                    - generic [ref=e87]:
                      - button "Median" [ref=e88] [cursor=pointer]
                      - button "Gaussian" [ref=e89] [cursor=pointer]
                  - generic [ref=e90]:
                    - generic [ref=e91]: Denoising Strength
                    - generic [ref=e92]:
                      - slider "Denoising Strength 50%" [ref=e93]: "50"
                      - generic [ref=e94]: 50%
            - generic [ref=e96]:
              - navigation "Breadcrumb" [ref=e97]:
                - list [ref=e98]:
                  - listitem [ref=e99]:
                    - link "Home" [ref=e100] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e101]:
                    - text: /
                    - link "Image Tools" [ref=e102] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e103]: / Image Denoiser
              - generic [ref=e104]:
                - heading "Fix Grainy Photos Without Uploading — Browser-Based Image Denoiser with Median Filter & Grain Reduction" [level=2] [ref=e105]
                - paragraph [ref=e106]:
                  - text: ToolBox Image
                  - strong [ref=e107]: Image Denoiser
                  - text: is a free online tool to
                  - strong [ref=e108]: remove noise from images
                  - text: right in your browser — no uploads, no servers, no sign-up. Whether you need to
                  - strong [ref=e109]: remove salt-and-pepper noise from scanned documents
                  - text: ","
                  - strong [ref=e110]: fix grainy low-light photos
                  - text: ", or"
                  - strong [ref=e111]: remove grain from photos without uploading
                  - text: to a remote server, this tool handles it instantly using edge-preserving median filtering and Gaussian blur.
                - paragraph [ref=e112]:
                  - text: Unlike AI-powered image denoisers that send your photos to external servers (Topaz, Nero AI, Pixelcut), ToolBox Image Denoiser applies
                  - strong [ref=e113]: median filtering and Gaussian blur
                  - text: directly via the Canvas API — every pixel stays on your device. This makes it the most secure
                  - strong [ref=e114]: browser-based image denoiser
                  - text: available. The real-time preview updates as you adjust the strength slider or switch between modes, so you see exactly how the final result will look.
                - heading "Median Filter Denoiser — Edge-Preserving Noise Removal" [level=3] [ref=e115]
                - list [ref=e116]:
                  - listitem [ref=e117]:
                    - strong [ref=e118]: "Median Filter:"
                    - text: "Replaces each pixel with the median value of its neighbors. Excellent for removing salt-and-pepper noise (random white and black pixels) while preserving edges and fine details. Best for scanned photos, documents, and images with speckle noise. Strength adjusts kernel size: low (3×3), medium (5×5), high (7×7)."
                  - listitem [ref=e119]:
                    - strong [ref=e120]: "Gaussian Blur:"
                    - text: Applies a weighted average based on a Gaussian distribution, smoothing out uniform grain for a cleaner appearance. Ideal for high-ISO digital photos and general noise reduction when edge preservation is less critical. Strength controls the blur radius.
                - heading "Why Use This Browser-Based Image Denoiser?" [level=3] [ref=e121]
                - list [ref=e122]:
                  - listitem [ref=e123]:
                    - strong [ref=e124]: "Median Filter — Not AI:"
                    - text: "Unlike black-box AI denoisers, our median filter is deterministic and predictable. You know exactly how it works: each pixel is replaced by the median of its neighbors. No opaque neural networks, no unexpected results."
                  - listitem [ref=e125]:
                    - strong [ref=e126]: "Remove Noise Without Uploading:"
                    - text: All processing happens in your browser. Your photos never leave your device — no servers, no uploads. Check the Network tab to verify zero outbound requests.
                  - listitem [ref=e127]:
                    - strong [ref=e128]: "Edge-Preserving Noise Reduction:"
                    - text: The median filter removes salt-and-pepper noise without blurring edges — ideal for scanned documents, text-heavy images, and photos with fine details. Unlike Gaussian blur, it doesn't trade sharpness for smoothness.
                  - listitem [ref=e129]:
                    - strong [ref=e130]: "Real-Time Preview:"
                    - text: See the denoised result update instantly as you adjust the strength slider or switch modes. Compare original vs result side by side.
                  - listitem [ref=e131]:
                    - strong [ref=e132]: "Free Forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image denoising.
                - heading "How to Remove Salt-and-Pepper Noise from Images Online" [level=3] [ref=e133]
                - paragraph [ref=e134]: "Using this median filter denoiser takes seconds:"
                - list [ref=e135]:
                  - listitem [ref=e136]:
                    - strong [ref=e137]: Upload
                    - text: — Click the upload area or drag and drop your noisy image. Supports JPG, PNG, WebP, and AVIF.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: Choose a Mode
                    - text: — Select Median filter for salt-and-pepper noise / speckles, or Gaussian blur for uniform grain.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: Adjust Strength
                    - text: — Move the slider to control denoising intensity. Start at 30-50% and increase as needed.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: Preview
                    - text: — Compare original and denoised image side by side with real-time updates.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: Download
                    - text: — Click download to save your denoised image as PNG. Your original file stays untouched.
                - heading "Common Use Cases for This Image Denoiser" [level=3] [ref=e146]
                - list [ref=e147]:
                  - listitem [ref=e148]:
                    - strong [ref=e149]: "Remove salt-and-pepper noise from scanned documents:"
                    - text: Flatbed scanners produce random speckles from dust and sensor artifacts. The median filter at 3×3 or 5×5 kernel removes virtually all speckles while keeping text sharp.
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "Fix grainy low-light photos:"
                    - text: Photos taken in dim lighting have visible noise and grain. A mild median filter (3×3 kernel at 30-50%) removes most noise while keeping details sharp.
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "Clean high-ISO digital photos:"
                    - text: Photos shot at ISO 1600+ have a characteristic grainy texture. Use Gaussian blur at low strength (20-40%) to smooth grain while preserving the overall image structure.
                  - listitem [ref=e154]:
                    - strong [ref=e155]: "Reduce JPEG artifacts:"
                    - text: Heavily compressed JPEGs develop block artifacts and color banding. A light median filter (30% strength) softens artifacts for a cleaner look.
                  - listitem [ref=e156]:
                    - strong [ref=e157]: "Prepare images for print:"
                    - text: Noise invisible on screen becomes visible in print. Apply light Gaussian denoising (20-30%) before sending to a print service for professional results.
                - heading "Denoising Images in the Browser vs AI Denoisers" [level=3] [ref=e158]
                - paragraph [ref=e159]:
                  - text: Most online image denoisers (Topaz Labs, Nero AI, imgbuddy) upload your photos to remote servers for AI processing. ToolBox Image Denoiser is different — it uses a
                  - strong [ref=e160]: median filter approach
                  - text: "that runs locally on your device. This means your photos stay on your device, you don't need an account, and there are no file size limits imposed by server bandwidth. The trade-off: median filtering handles light-to-moderate noise exceptionally well but may not match AI denoisers for extremely noisy images (ISO 6400+)."
                - heading "Tips for Best Denoising Results" [level=3] [ref=e161]
                - list [ref=e162]:
                  - listitem [ref=e163]:
                    - strong [ref=e164]: "Use Median for salt-and-pepper noise:"
                    - text: If your image has random white or black pixels (common in scans), Median mode removes them while keeping edges sharp.
                  - listitem [ref=e165]:
                    - strong [ref=e166]: "Use Gaussian for uniform grain:"
                    - text: If your image has consistent grainy texture (common in high-ISO photos), Gaussian mode provides even smoothing without blocky artifacts.
                  - listitem [ref=e167]:
                    - strong [ref=e168]: "Start low, increase gradually:"
                    - text: Begin at 30% strength and slowly increase until noise is reduced without losing detail. Over-denoising creates a plastic, artificial look.
                  - listitem [ref=e169]:
                    - strong [ref=e170]: "Preview at full size:"
                    - text: Check the denoised result at actual pixel size to evaluate whether important details are preserved before downloading.
                  - listitem [ref=e171]:
                    - strong [ref=e172]: "Denoise before resizing:"
                    - text: Unlike sharpening, denoising works better before resizing. Resizing distributes noise across more pixels, making it harder to remove cleanly.
                - heading "Related Tools" [level=3] [ref=e173]
                - navigation [ref=e174]:
                  - link "Image Sharpen" [ref=e175] [cursor=pointer]:
                    - /url: /tools/sharpen/
                  - link "Image Resizer" [ref=e176] [cursor=pointer]:
                    - /url: /tools/resizer/
                  - link "Image Converter" [ref=e177] [cursor=pointer]:
                    - /url: /tools/converter/
                  - link "Image Compressor" [ref=e178] [cursor=pointer]:
                    - /url: /compressor/
                  - link "How to Denoise Images Online — Full Guide" [ref=e179] [cursor=pointer]:
                    - /url: /blog/how-to-denoise-images-online/
              - generic [ref=e180]:
                - generic [ref=e181]:
                  - paragraph [ref=e182]: Image Denoiser
                  - heading "Frequently Asked Questions" [level=2] [ref=e183]
                - list [ref=e184]:
                  - listitem [ref=e185]:
                    - group [ref=e186]:
                      - generic "How do I remove noise from a photo online for free?" [ref=e187] [cursor=pointer]:
                        - generic [ref=e188]:
                          - generic [ref=e189]: "01"
                          - generic [ref=e190]: How do I remove noise from a photo online for free?
                        - img [ref=e192]
                  - listitem [ref=e193]:
                    - group [ref=e194]:
                      - generic "Can I remove high ISO noise from photos?" [ref=e195] [cursor=pointer]:
                        - generic [ref=e196]:
                          - generic [ref=e197]: "02"
                          - generic [ref=e198]: Can I remove high ISO noise from photos?
                        - img [ref=e200]
                  - listitem [ref=e201]:
                    - group [ref=e202]:
                      - generic "What is the difference between Median and Gaussian denoising?" [ref=e203] [cursor=pointer]:
                        - generic [ref=e204]:
                          - generic [ref=e205]: "03"
                          - generic [ref=e206]: What is the difference between Median and Gaussian denoising?
                        - img [ref=e208]
                  - listitem [ref=e209]:
                    - group [ref=e210]:
                      - generic "What is salt-and-pepper noise and how do I remove it?" [ref=e211] [cursor=pointer]:
                        - generic [ref=e212]:
                          - generic [ref=e213]: "04"
                          - generic [ref=e214]: What is salt-and-pepper noise and how do I remove it?
                        - img [ref=e216]
                  - listitem [ref=e217]:
                    - group [ref=e218]:
                      - generic "Will denoising reduce image quality?" [ref=e219] [cursor=pointer]:
                        - generic [ref=e220]:
                          - generic [ref=e221]: "05"
                          - generic [ref=e222]: Will denoising reduce image quality?
                        - img [ref=e224]
                  - listitem [ref=e225]:
                    - group [ref=e226]:
                      - generic "Is my image uploaded to a server during denoising?" [ref=e227] [cursor=pointer]:
                        - generic [ref=e228]:
                          - generic [ref=e229]: "06"
                          - generic [ref=e230]: Is my image uploaded to a server during denoising?
                        - img [ref=e232]
                  - listitem [ref=e233]:
                    - group [ref=e234]:
                      - generic "How is this median filter denoiser different from AI denoisers like Topaz or Nero AI?" [ref=e235] [cursor=pointer]:
                        - generic [ref=e236]:
                          - generic [ref=e237]: "07"
                          - generic [ref=e238]: How is this median filter denoiser different from AI denoisers like Topaz or Nero AI?
                        - img [ref=e240]
                  - listitem [ref=e241]:
                    - group [ref=e242]:
                      - generic "How to fix grainy photos on iPhone or Android?" [ref=e243] [cursor=pointer]:
                        - generic [ref=e244]:
                          - generic [ref=e245]: "08"
                          - generic [ref=e246]: How to fix grainy photos on iPhone or Android?
                        - img [ref=e248]
                  - listitem [ref=e249]:
                    - group [ref=e250]:
                      - generic "What strength setting should I use for denoising?" [ref=e251] [cursor=pointer]:
                        - generic [ref=e252]:
                          - generic [ref=e253]: "09"
                          - generic [ref=e254]: What strength setting should I use for denoising?
                        - img [ref=e256]
                  - listitem [ref=e257]:
                    - group [ref=e258]:
                      - generic "Can I remove noise from scanned documents?" [ref=e259] [cursor=pointer]:
                        - generic [ref=e260]:
                          - generic [ref=e261]: "10"
                          - generic [ref=e262]: Can I remove noise from scanned documents?
                        - img [ref=e264]
                  - listitem [ref=e265]:
                    - group [ref=e266]:
                      - generic "Does the denoiser work on JPEG artifacts?" [ref=e267] [cursor=pointer]:
                        - generic [ref=e268]:
                          - generic [ref=e269]: "11"
                          - generic [ref=e270]: Does the denoiser work on JPEG artifacts?
                        - img [ref=e272]
              - complementary [ref=e273]:
                - generic [ref=e274]:
                  - paragraph [ref=e275]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e276]
                - generic [ref=e277]:
                  - link "Image Compressor Compress images without losing quality" [ref=e278] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e279]: Image Compressor
                    - generic [ref=e280]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e281] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e282]: Image Converter
                    - generic [ref=e283]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e284] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e285]: Image Resizer
                    - generic [ref=e286]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e287] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e288]: Image Cropper
                    - generic [ref=e289]: Crop images with preset ratios
  - contentinfo [ref=e290]:
    - generic [ref=e291]:
      - generic [ref=e292]:
        - link "ToolBox Image — Home" [ref=e293] [cursor=pointer]:
          - /url: /
          - img [ref=e294]
          - generic [ref=e297]: ToolBox Image
        - paragraph [ref=e298]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e299]:
        - generic [ref=e300]:
          - heading "Tools" [level=4] [ref=e301]
          - list [ref=e302]:
            - listitem [ref=e303]:
              - link "Compressor" [ref=e304] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e305]:
              - link "Rotate Image" [ref=e306] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e307]:
              - link "Format Converter" [ref=e308] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e309]:
              - link "Image Resizer" [ref=e310] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e311]:
              - link "Image Cropper" [ref=e312] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e313]:
              - link "All Image Tools" [ref=e314] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e315]:
          - heading "Resources" [level=4] [ref=e316]
          - list [ref=e317]:
            - listitem [ref=e318]:
              - link "Blog" [ref=e319] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e320]:
              - link "FAQ" [ref=e321] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e322]:
          - heading "Company" [level=4] [ref=e323]
          - list [ref=e324]:
            - listitem [ref=e325]:
              - link "About" [ref=e326] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e327]:
              - link "Support" [ref=e328] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e329]:
              - link "Contact" [ref=e330] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e331]:
              - link "Privacy" [ref=e332] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e333]:
              - link "Terms" [ref=e334] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e335]:
      - paragraph [ref=e336]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e337]:
        - button "Select language" [ref=e339] [cursor=pointer]:
          - img [ref=e340]
          - generic [ref=e343]: EN
          - img [ref=e344]
        - paragraph [ref=e346]: All systems operational
  - generic [ref=e349]:
    - generic [ref=e351]:
      - link [ref=e352] [cursor=pointer]:
        - /url: //
      - generic [ref=e355]: "John Wick: Chapter 4"
    - generic [ref=e357]:
      - link [ref=e358] [cursor=pointer]:
        - /url: //
      - generic [ref=e361]: "Dune: Part Two (2024)"
    - generic [ref=e363]:
      - link [ref=e364] [cursor=pointer]:
        - /url: //
      - generic [ref=e367]: Click here to see the girl from Kota
    - generic [ref=e369]:
      - link [ref=e370] [cursor=pointer]:
        - /url: //
      - generic [ref=e373]: Logged in. Won $3k in 5 minutes. Spin now
  - region "Notifications"
```

# Test source

```ts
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
  1069 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1070 |       await page.waitForTimeout(1000);
  1071 |       expect(errors.filter(e => !e.includes('favicon') && !e.includes('504') && !e.includes('Failed to load resource: the server responded with a status of 404') && !e.includes('net::ERR_FILE_NOT_FOUND')).length).toBe(0);
  1072 |     });
  1073 | 
  1074 |     test('download and copy code buttons are present after upload', async ({ page }) => {
  1075 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1076 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1077 |       // Download and copy buttons exist in the DOM (visible after optimization)
  1078 |       await expect(page.locator('[data-so-download]')).toBeAttached({ timeout: 5000 });
  1079 |       await expect(page.locator('[data-so-copy-code]')).toBeAttached({ timeout: 5000 });
  1080 |       // Reset button should now be visible
  1081 |       await expect(page.locator('[data-so-reset]')).toBeVisible({ timeout: 5000 });
  1082 |     });
  1083 |   });
  1084 | });
  1085 | 
  1086 | test.describe('Image Denoiser tool', () => {
  1087 |   test('upload zone is visible', async ({ page }) => {
  1088 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1089 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1090 |   });
  1091 | 
  1092 |   test('no console errors on load', async ({ page }) => {
  1093 |     const errors = await collectErrors(page);
  1094 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
> 1095 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
  1096 |   });
  1097 | 
  1098 |   test('uploads image and shows preview area', async ({ page }) => {
  1099 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1100 |     await uploadViaInput(page, TEST_IMAGE);
  1101 | 
  1102 |     const previewArea = page.locator('[data-denoiser-preview]');
  1103 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  1104 |   });
  1105 | 
  1106 |   test('mode buttons are present and switch correctly', async ({ page }) => {
  1107 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1108 |     await uploadViaInput(page, TEST_IMAGE);
  1109 | 
  1110 |     const medianBtn = page.locator('[data-denoiser-mode="median"]');
  1111 |     const gaussianBtn = page.locator('[data-denoiser-mode="gaussian"]');
  1112 | 
  1113 |     await expect(medianBtn).toBeVisible({ timeout: 10000 });
  1114 |     await expect(gaussianBtn).toBeVisible();
  1115 | 
  1116 |     // Median should be active by default
  1117 |     await expect(medianBtn).toHaveAttribute('data-active', 'true');
  1118 | 
  1119 |     // Switch to Gaussian
  1120 |     await gaussianBtn.click();
  1121 |     await expect(gaussianBtn).toHaveAttribute('data-active', 'true');
  1122 |     await expect(medianBtn).toHaveAttribute('data-active', 'false');
  1123 |   });
  1124 | 
  1125 |   test('strength slider is functional', async ({ page }) => {
  1126 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1127 |     await uploadViaInput(page, TEST_IMAGE);
  1128 | 
  1129 |     const slider = page.locator('[data-denoiser-strength]');
  1130 |     await expect(slider).toBeVisible({ timeout: 10000 });
  1131 |     await expect(slider).toHaveValue('50');
  1132 | 
  1133 |     const valDisplay = page.locator('[data-denoiser-strength-val]');
  1134 |     await expect(valDisplay).toHaveText('50%');
  1135 | 
  1136 |     // Change slider value
  1137 |     await slider.fill('75');
  1138 |     await expect(valDisplay).toHaveText('75%');
  1139 |   });
  1140 | 
  1141 |   test('downloads denoised image', async ({ page }) => {
  1142 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1143 |     await uploadViaInput(page, TEST_IMAGE);
  1144 | 
  1145 |     const downloadSection = page.locator('[data-denoiser-download]');
  1146 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  1147 | 
  1148 |     const { suggestedName, buffer } = await captureDownload(
  1149 |       page,
  1150 |       page.locator('[data-denoiser-download-btn]')
  1151 |     );
  1152 |     expect(suggestedName).toMatch(/demo-before_denoised\..+$/i);
  1153 |     expect(buffer.length).toBeGreaterThan(500);
  1154 |   });
  1155 | 
  1156 |   test('denoising actually changes pixel data', async ({ page }) => {
  1157 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1158 |     await uploadViaInput(page, TEST_IMAGE);
  1159 | 
  1160 |     // Wait for both images to load
  1161 |     await waitForImgLoaded(page, '[data-denoiser-original]');
  1162 |     await waitForImgLoaded(page, '[data-denoiser-result]');
  1163 | 
  1164 |     const pixelsChanged = await page.evaluate(() => {
  1165 |       const orig = document.querySelector<HTMLImageElement>('[data-denoiser-original]');
  1166 |       const result = document.querySelector<HTMLImageElement>('[data-denoiser-result]');
  1167 |       if (!orig || !result) return -1;
  1168 | 
  1169 |       const c1 = document.createElement('canvas');
  1170 |       c1.width = orig.naturalWidth;
  1171 |       c1.height = orig.naturalHeight;
  1172 |       const ctx1 = c1.getContext('2d')!;
  1173 |       ctx1.drawImage(orig, 0, 0);
  1174 |       const d1 = ctx1.getImageData(0, 0, c1.width, c1.height);
  1175 | 
  1176 |       const c2 = document.createElement('canvas');
  1177 |       c2.width = result.naturalWidth;
  1178 |       c2.height = result.naturalHeight;
  1179 |       const ctx2 = c2.getContext('2d')!;
  1180 |       ctx2.drawImage(result, 0, 0);
  1181 |       const d2 = ctx2.getImageData(0, 0, c2.width, c2.height);
  1182 | 
  1183 |       let changed = 0;
  1184 |       const len = d1.data.length;
  1185 |       for (let i = 0; i < len; i += 4) {
  1186 |         if (d1.data[i] !== d2.data[i] || d1.data[i+1] !== d2.data[i+1] || d1.data[i+2] !== d2.data[i+2]) {
  1187 |           changed++;
  1188 |         }
  1189 |       }
  1190 |       return changed;
  1191 |     });
  1192 | 
  1193 |     // At least some pixels should be different after denoising
  1194 |     expect(pixelsChanged).toBeGreaterThan(0);
  1195 |   });
```