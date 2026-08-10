# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Dominant Color Extractor tool >> SVG Optimizer >> no console errors on load
- Location: e2e/tools.spec.ts:1065:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 6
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
              - generic [ref=e57]: SVG Optimizer
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "SVG Optimizer" [level=1] [ref=e63]
          - paragraph [ref=e64]: Optimize SVG files using SVGO engine entirely in your browser. Remove metadata, comments, editor data, empty attributes, unused defs, and redundant code. Configure precision, collapse groups, merge paths, and minify styles. Side-by-side preview with file size comparison — all processing stays on your device.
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
                  - paragraph [ref=e79]: SVG+XML
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
            - generic [ref=e85]:
              - navigation "Breadcrumb" [ref=e86]:
                - list [ref=e87]:
                  - listitem [ref=e88]:
                    - link "Home" [ref=e89] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e90]:
                    - text: /
                    - link "Image Tools" [ref=e91] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e92]: / SVG Optimizer
              - generic [ref=e93]:
                - heading "Reduce SVG File Size Without Uploading — Browser-Based Privacy-First SVG Optimizer & Minifier" [level=2] [ref=e94]
                - paragraph [ref=e95]:
                  - text: Our free
                  - strong [ref=e96]: SVG optimizer
                  - text: is a browser-based tool that
                  - strong [ref=e97]: optimizes SVG
                  - text: files by removing metadata, comments, editor data, and redundant code. Whether you need to
                  - strong [ref=e98]: compress SVG
                  - text: files for faster page loads or
                  - strong [ref=e99]: minify SVG
                  - text: code before deployment, this tool handles it all. Powered by
                  - strong [ref=e100]: SVGO
                  - text: (the industry-standard SVG compression tool), it processes everything locally — your files never leave your device. This
                  - strong [ref=e101]: free SVG optimizer
                  - text: is perfect for developers and designers who want to
                  - strong [ref=e102]: optimize SVG for web
                  - text: performance without losing visual quality.
                  - strong [ref=e103]: How to optimize SVG files?
                  - text: Just upload, configure, optimize, and download — it's that simple.
                - heading "Why Optimize SVG Files?" [level=3] [ref=e104]
                - paragraph [ref=e105]:
                  - text: SVG files exported from design tools like
                  - strong [ref=e106]: Adobe Illustrator, Figma, Sketch, and Inkscape
                  - text: "contain a lot of bloat: editor metadata, hidden layers, comments, default attributes, and excessive coordinate precision. Optimizing your SVGs can reduce file size by"
                  - strong [ref=e107]: 40–80%
                  - text: without any visual change, leading to faster page loads and better Core Web Vitals scores.
                - heading "Features" [level=3] [ref=e108]
                - list [ref=e109]:
                  - listitem [ref=e110]:
                    - strong [ref=e111]: Lossless optimization
                    - text: — removes only unnecessary data, preserving visual fidelity
                  - listitem [ref=e112]:
                    - strong [ref=e113]: Configurable plugins
                    - text: — toggle 20+ optimization options (remove metadata, collapse groups, merge paths, minify styles, etc.)
                  - listitem [ref=e114]:
                    - strong [ref=e115]: Precision control
                    - text: — adjust numeric precision from 1–5 decimal places
                  - listitem [ref=e116]:
                    - strong [ref=e117]: Side-by-side preview
                    - text: — compare original and optimized SVGs with file size and gzip size
                  - listitem [ref=e118]:
                    - strong [ref=e119]: Multipass mode
                    - text: — run optimization multiple times for maximum compression
                  - listitem [ref=e120]:
                    - strong [ref=e121]: Copy code or download
                    - text: — get optimized SVG code directly or download as a file
                  - listitem [ref=e122]:
                    - strong [ref=e123]: 100% local
                    - text: — all processing in your browser, no uploads, no servers
                - heading "How to Optimize SVG Files" [level=3] [ref=e124]
                - list [ref=e125]:
                  - listitem [ref=e126]:
                    - strong [ref=e127]: Upload
                    - text: — drag & drop or click to select an SVG file (up to 100 MB)
                  - listitem [ref=e128]:
                    - strong [ref=e129]: Configure
                    - text: — toggle optimization options like removing comments, metadata, empty attributes, or collapsing groups
                  - listitem [ref=e130]:
                    - strong [ref=e131]: Optimize
                    - text: — click the Optimize button to process your SVG with SVGO
                  - listitem [ref=e132]:
                    - strong [ref=e133]: Compare
                    - text: — review the side-by-side preview with file size and gzip size comparison
                  - listitem [ref=e134]:
                    - strong [ref=e135]: Download
                    - text: — save the optimized SVG or copy the code to your clipboard
                - heading "What Gets Removed During SVG Optimization?" [level=3] [ref=e136]
                - table [ref=e137]:
                  - rowgroup [ref=e138]:
                    - row "Item Typical Savings" [ref=e139]:
                      - columnheader "Item" [ref=e140]
                      - columnheader "Typical Savings" [ref=e141]
                  - rowgroup [ref=e142]:
                    - row "Editor metadata (Illustrator, Inkscape, Figma) 20–40%" [ref=e143]:
                      - cell "Editor metadata (Illustrator, Inkscape, Figma)" [ref=e144]
                      - cell "20–40%" [ref=e145]
                    - row "Comments, hidden elements, empty containers 10–20%" [ref=e146]:
                      - cell "Comments, hidden elements, empty containers" [ref=e147]
                      - cell "10–20%" [ref=e148]
                    - row "Excessive decimal precision 15–30%" [ref=e149]:
                      - cell "Excessive decimal precision" [ref=e150]
                      - cell "15–30%" [ref=e151]
                    - row "Redundant attributes, unused defs, empty attributes 5–15%" [ref=e152]:
                      - cell "Redundant attributes, unused defs, empty attributes" [ref=e153]
                      - cell "5–15%" [ref=e154]
                    - row "Unnecessary XML declarations, DOCTYPE, metadata 2–5%" [ref=e155]:
                      - cell "Unnecessary XML declarations, DOCTYPE, metadata" [ref=e156]
                      - cell "2–5%" [ref=e157]
                - heading "When to Use SVG Optimization" [level=3] [ref=e158]
                - paragraph [ref=e159]: "Optimize SVGs when:"
                - list [ref=e160]:
                  - listitem [ref=e161]:
                    - strong [ref=e162]: Before deploying to production
                    - text: — every kilobyte matters for page speed
                  - listitem [ref=e163]:
                    - strong [ref=e164]: After exporting from design tools
                    - text: — Illustrator and Figma add significant bloat
                  - listitem [ref=e165]:
                    - strong [ref=e166]: For icon libraries and SVG sprites
                    - text: — batch optimization saves bandwidth
                  - listitem [ref=e167]:
                    - strong [ref=e168]: For email signatures
                    - text: — smaller SVGs render faster in email clients
                  - listitem [ref=e169]:
                    - strong [ref=e170]: For WordPress and CMS sites
                    - text: — optimized SVGs improve Core Web Vitals scores
                - heading "Supported Formats" [level=3] [ref=e171]
                - paragraph [ref=e172]:
                  - text: "Input:"
                  - strong [ref=e173]: SVG
                  - text: "(.svg). Output:"
                  - strong [ref=e174]: Optimized SVG
                  - text: (.svg). All optimization is lossless — the visual output is identical.
                - heading "Privacy & Security" [level=3] [ref=e175]
                - paragraph [ref=e176]:
                  - text: Your files never leave your device. The SVG Optimizer uses
                  - strong [ref=e177]: SVGO
                  - text: loaded from CDN and runs entirely in your browser. No uploads, no servers. Your SVGs remain completely on your device.
                - heading "Related Tools" [level=3] [ref=e178]
                - navigation [ref=e179]:
                  - link "Color Picker from Image" [ref=e180] [cursor=pointer]:
                    - /url: /tools/color-picker/
                  - link "Dominant Color Extractor" [ref=e181] [cursor=pointer]:
                    - /url: /tools/dominant-color-extractor/
                  - link "Image Converter" [ref=e182] [cursor=pointer]:
                    - /url: /tools/converter/
                  - link "SVG Optimization Guide" [ref=e183] [cursor=pointer]:
                    - /url: /blog/how-to-optimize-svg-files-online/
              - generic [ref=e184]:
                - generic [ref=e185]:
                  - paragraph [ref=e186]: SVG Optimizer
                  - heading "Frequently Asked Questions" [level=2] [ref=e187]
                - list [ref=e188]:
                  - listitem [ref=e189]:
                    - group [ref=e190]:
                      - generic "What is SVG optimization?" [ref=e191] [cursor=pointer]:
                        - generic [ref=e192]:
                          - generic [ref=e193]: "01"
                          - generic [ref=e194]: What is SVG optimization?
                        - img [ref=e196]
                  - listitem [ref=e197]:
                    - group [ref=e198]:
                      - generic "Is SVG optimization lossless?" [ref=e199] [cursor=pointer]:
                        - generic [ref=e200]:
                          - generic [ref=e201]: "02"
                          - generic [ref=e202]: Is SVG optimization lossless?
                        - img [ref=e204]
                  - listitem [ref=e205]:
                    - group [ref=e206]:
                      - generic "How much can SVGO reduce file size?" [ref=e207] [cursor=pointer]:
                        - generic [ref=e208]:
                          - generic [ref=e209]: "03"
                          - generic [ref=e210]: How much can SVGO reduce file size?
                        - img [ref=e212]
                  - listitem [ref=e213]:
                    - group [ref=e214]:
                      - generic "Will optimization break my SVG?" [ref=e215] [cursor=pointer]:
                        - generic [ref=e216]:
                          - generic [ref=e217]: "04"
                          - generic [ref=e218]: Will optimization break my SVG?
                        - img [ref=e220]
                  - listitem [ref=e221]:
                    - group [ref=e222]:
                      - generic "Can I optimize SVGs from Figma?" [ref=e223] [cursor=pointer]:
                        - generic [ref=e224]:
                          - generic [ref=e225]: "05"
                          - generic [ref=e226]: Can I optimize SVGs from Figma?
                        - img [ref=e228]
                  - listitem [ref=e229]:
                    - group [ref=e230]:
                      - generic "Do you support batch SVG optimization?" [ref=e231] [cursor=pointer]:
                        - generic [ref=e232]:
                          - generic [ref=e233]: "06"
                          - generic [ref=e234]: Do you support batch SVG optimization?
                        - img [ref=e236]
                  - listitem [ref=e237]:
                    - group [ref=e238]:
                      - generic "Is my SVG data private?" [ref=e239] [cursor=pointer]:
                        - generic [ref=e240]:
                          - generic [ref=e241]: "07"
                          - generic [ref=e242]: Is my SVG data private?
                        - img [ref=e244]
                  - listitem [ref=e245]:
                    - group [ref=e246]:
                      - generic "What is gzip comparison?" [ref=e247] [cursor=pointer]:
                        - generic [ref=e248]:
                          - generic [ref=e249]: "08"
                          - generic [ref=e250]: What is gzip comparison?
                        - img [ref=e252]
              - complementary [ref=e253]:
                - generic [ref=e254]:
                  - paragraph [ref=e255]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e256]
                - generic [ref=e257]:
                  - link "Image Compressor Compress images without losing quality" [ref=e258] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e259]: Image Compressor
                    - generic [ref=e260]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e261] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e262]: Image Converter
                    - generic [ref=e263]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e264] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e265]: Image Resizer
                    - generic [ref=e266]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e267] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e268]: Image Cropper
                    - generic [ref=e269]: Crop images with preset ratios
  - contentinfo [ref=e270]:
    - generic [ref=e271]:
      - generic [ref=e272]:
        - link "ToolBox Image — Home" [ref=e273] [cursor=pointer]:
          - /url: /
          - img [ref=e274]
          - generic [ref=e277]: ToolBox Image
        - paragraph [ref=e278]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e279]:
        - generic [ref=e280]:
          - heading "Tools" [level=4] [ref=e281]
          - list [ref=e282]:
            - listitem [ref=e283]:
              - link "Compressor" [ref=e284] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e285]:
              - link "Rotate Image" [ref=e286] [cursor=pointer]:
                - /url: /tools/rotator/
            - listitem [ref=e287]:
              - link "Format Converter" [ref=e288] [cursor=pointer]:
                - /url: /tools/converter/
            - listitem [ref=e289]:
              - link "Image Resizer" [ref=e290] [cursor=pointer]:
                - /url: /tools/resizer/
            - listitem [ref=e291]:
              - link "Image Cropper" [ref=e292] [cursor=pointer]:
                - /url: /tools/cropper/
            - listitem [ref=e293]:
              - link "All Image Tools" [ref=e294] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e295]:
          - heading "Resources" [level=4] [ref=e296]
          - list [ref=e297]:
            - listitem [ref=e298]:
              - link "Blog" [ref=e299] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e300]:
              - link "FAQ" [ref=e301] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e302]:
          - heading "Company" [level=4] [ref=e303]
          - list [ref=e304]:
            - listitem [ref=e305]:
              - link "About" [ref=e306] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e307]:
              - link "Support" [ref=e308] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e309]:
              - link "Contact" [ref=e310] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e311]:
              - link "Privacy" [ref=e312] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e313]:
              - link "Terms" [ref=e314] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e315]:
      - paragraph [ref=e316]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e317]:
        - button "Select language" [ref=e319] [cursor=pointer]:
          - img [ref=e320]
          - generic [ref=e323]: EN
          - img [ref=e324]
        - paragraph [ref=e326]: All systems operational
  - generic [ref=e329]:
    - generic [ref=e331]:
      - link [ref=e332] [cursor=pointer]:
        - /url: //
      - generic [ref=e335]: "Beverly Hills Cop: Axel Foley"
    - generic [ref=e337]:
      - link [ref=e338] [cursor=pointer]:
        - /url: //
      - generic [ref=e341]: Free chat & hot dates!
    - generic [ref=e343]:
      - link [ref=e344] [cursor=pointer]:
        - /url: //
      - generic [ref=e347]: This is better than Chat Roulette!
    - generic [ref=e349]:
      - link [ref=e350] [cursor=pointer]:
        - /url: //
      - generic [ref=e353]: Real girls. No fake pics. Promise 😉
  - region "Notifications"
```

# Test source

```ts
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
  1069 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1070 |       await page.waitForTimeout(1000);
> 1071 |       expect(errors.filter(e => !e.includes('favicon') && !e.includes('504') && !e.includes('Failed to load resource: the server responded with a status of 404') && !e.includes('net::ERR_FILE_NOT_FOUND')).length).toBe(0);
       |                                                                                                                                                                                                                      ^ Error: expect(received).toBe(expected) // Object.is equality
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
  1095 |     expect(errors).toEqual([]);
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
```