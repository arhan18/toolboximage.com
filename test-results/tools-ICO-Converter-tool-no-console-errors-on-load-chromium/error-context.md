# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> ICO Converter tool >> no console errors on load
- Location: e2e/tools.spec.ts:1204:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 8

- Array []
+ Array [
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: ICO Converter
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "ICO Converter" [level=1] [ref=e63]
          - paragraph [ref=e64]: Convert any image to ICO format for website favicons, Windows icons, and app icons. Select from 7 sizes (16×16 to 256×256), preview each size before downloading, and get a multi-resolution ICO file. Perfect for favicon.ico generation. All processing happens in your browser — no uploads.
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
                  - paragraph [ref=e79]: PNG, JPEG, WEBP, AVIF, GIF
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
                - generic [ref=e84]:
                  - group "Select Icon Sizes" [ref=e85]:
                    - generic [ref=e86]: Select Icon Sizes
                    - generic [ref=e87]:
                      - button "Select All" [ref=e88] [cursor=pointer]
                      - button "Clear All" [ref=e89] [cursor=pointer]
                    - generic [ref=e90]:
                      - generic [ref=e91] [cursor=pointer]:
                        - checkbox "16×16" [checked] [ref=e92]
                        - generic [ref=e93]: 16×16
                      - generic [ref=e94] [cursor=pointer]:
                        - checkbox "24×24" [checked] [ref=e95]
                        - generic [ref=e96]: 24×24
                      - generic [ref=e97] [cursor=pointer]:
                        - checkbox "32×32" [checked] [ref=e98]
                        - generic [ref=e99]: 32×32
                      - generic [ref=e100] [cursor=pointer]:
                        - checkbox "48×48" [checked] [ref=e101]
                        - generic [ref=e102]: 48×48
                      - generic [ref=e103] [cursor=pointer]:
                        - checkbox "64×64" [checked] [ref=e104]
                        - generic [ref=e105]: 64×64
                      - generic [ref=e106] [cursor=pointer]:
                        - checkbox "128×128" [checked] [ref=e107]
                        - generic [ref=e108]: 128×128
                      - generic [ref=e109] [cursor=pointer]:
                        - checkbox "256×256" [checked] [ref=e110]
                        - generic [ref=e111]: 256×256
                  - group "Favicon Preview" [ref=e112]:
                    - generic [ref=e113]: Favicon Preview
            - generic [ref=e115]:
              - navigation "Breadcrumb" [ref=e116]:
                - list [ref=e117]:
                  - listitem [ref=e118]:
                    - link "Home" [ref=e119] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e120]:
                    - text: /
                    - link "Image Tools" [ref=e121] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e122]: / ICO Converter
              - generic [ref=e123]:
                - heading "Create Website Favicon Without Uploading — Browser-Based ICO Converter & Multi-Size Favicon Generator" [level=2] [ref=e124]
                - paragraph [ref=e125]:
                  - text: ToolBox Image
                  - strong [ref=e126]: ICO Converter
                  - text: is a free online
                  - strong [ref=e127]: favicon generator
                  - text: that lets you convert any image to
                  - strong [ref=e128]: ICO format
                  - text: — the standard format for website favicons, Windows desktop icons, and application icons. Whether you need a
                  - strong [ref=e129]: favicon.ico for your website
                  - text: ", a"
                  - strong [ref=e130]: Windows application icon
                  - text: ", or simply want to"
                  - strong [ref=e131]: convert PNG to ICO
                  - text: ", this tool handles it instantly in your browser."
                - paragraph [ref=e132]:
                  - text: Unlike most online ICO converters (ConvertICO, Favicon.io, FreeConvert) that upload your images to remote servers, ToolBox Image
                  - strong [ref=e133]: ICO Converter
                  - text: processes everything locally using the Canvas API. Your image never leaves your device. Select from
                  - strong [ref=e134]: 7 icon sizes
                  - text: (16×16 to 256×256), preview each size before downloading, and get a
                  - strong [ref=e135]: multi-resolution ICO file
                  - text: ready for your website, app, or desktop.
                - heading "Why Use This Browser-Based ICO Converter?" [level=3] [ref=e136]
                - list [ref=e137]:
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "100% Private — No Upload:"
                    - text: All processing happens in your browser using the Canvas API. Your image stays on your device. Check the Network tab — zero outbound requests for image processing.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Multi-Resolution ICO Output:"
                    - text: Generate a single ICO file containing up to 7 icon sizes (16×16, 24×24, 32×32, 48×48, 64×64, 128×128, 256×256). Browsers and Windows automatically pick the best size for each context.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Live Size Preview:"
                    - text: See exactly how your icon looks at each selected size before downloading. Toggle sizes on and off to fine-tune which resolutions are embedded in the ICO file.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Transparency Preserved:"
                    - text: PNG images with transparent backgrounds are converted correctly — alpha channel transparency is fully preserved in the ICO output, essential for favicons on colored browser tabs.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Free Forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited favicon generation.
                - heading "How to Convert an Image to ICO (favicon.ico) Online" [level=3] [ref=e148]
                - paragraph [ref=e149]: "Creating a favicon for your website takes just a few clicks:"
                - list [ref=e150]:
                  - listitem [ref=e151]:
                    - strong [ref=e152]: Upload
                    - text: — Click the upload area or drag and drop your image. For best results, use a square PNG with a transparent background at least 256×256 pixels.
                  - listitem [ref=e153]:
                    - strong [ref=e154]: Choose Sizes
                    - text: — Select which icon sizes to include. 16×16 and 32×32 are essential for browser favicons. 48×48 and 256×256 are needed for Windows icons. All sizes are pre-selected by default.
                  - listitem [ref=e155]:
                    - strong [ref=e156]: Preview
                    - text: — Check each size preview to ensure your icon looks crisp and recognizable at small sizes. Simple logos and bold shapes work best at 16×16.
                  - listitem [ref=e157]:
                    - strong [ref=e158]: Download
                    - text: — Click Download ICO to save your multi-resolution favicon.ico file. Place it in your website root directory.
                - heading "Standard ICO Icon Sizes Explained" [level=3] [ref=e159]
                - list [ref=e160]:
                  - listitem [ref=e161]:
                    - strong [ref=e162]: "16×16:"
                    - text: Browser tab favicon — the most common favicon size. Displayed in the address bar, tab, bookmarks, and browser history. Every favicon.ico should include this size.
                  - listitem [ref=e163]:
                    - strong [ref=e164]: "24×24:"
                    - text: Windows toolbar icon — used in Windows taskbar and toolbar buttons at default DPI settings.
                  - listitem [ref=e165]:
                    - strong [ref=e166]: "32×32:"
                    - text: Standard Windows icon and common favicon size — used for desktop shortcuts, taskbar, and file explorer. Most commonly associated with favicon.ico.
                  - listitem [ref=e167]:
                    - strong [ref=e168]: "48×48:"
                    - text: Windows desktop icon — used for desktop shortcuts and folder icons in Windows at default DPI.
                  - listitem [ref=e169]:
                    - strong [ref=e170]: "64×64:"
                    - text: High-DPI taskbar icon — used in Windows at higher DPI settings for sharper taskbar and shortcut icons.
                  - listitem [ref=e171]:
                    - strong [ref=e172]: "128×128:"
                    - text: High-resolution application icon — used for Windows Store apps, folder thumbnails, and high-DPI displays.
                  - listitem [ref=e173]:
                    - strong [ref=e174]: "256×256:"
                    - text: Maximum standard ICO size — used for extreme high-DPI displays, Windows 8+ Start screen tiles, and modern application icons.
                - heading "When Do You Need an ICO File?" [level=3] [ref=e175]
                - list [ref=e176]:
                  - listitem [ref=e177]:
                    - strong [ref=e178]: "Website favicon:"
                    - text: Every website needs a favicon.ico file. Place it in your site root and browsers display it in tabs, bookmarks, and address bars. A recognizable favicon improves brand recall and helps users find your tab among many open tabs.
                  - listitem [ref=e179]:
                    - strong [ref=e180]: "Windows application icons:"
                    - text: Windows desktop applications use ICO files for their executable icons, displayed in the taskbar, file explorer, and desktop shortcuts. ICO files can include multiple sizes so Windows picks the right one for each context.
                  - listitem [ref=e181]:
                    - strong [ref=e182]: "Web application manifests:"
                    - text: Progressive Web Apps (PWAs) and modern websites use favicon.ico alongside PNG icons in various sizes for different device contexts — browser tabs, home screen shortcuts, and app switchers.
                  - listitem [ref=e183]:
                    - strong [ref=e184]: "Email and document branding:"
                    - text: Some email clients and document formats support favicon.ico for branded bookmarks and saved links. A custom favicon makes your links stand out in a recipient’s bookmarks.
                - heading "ICO Converter vs Other Favicon Tools" [level=3] [ref=e185]
                - paragraph [ref=e186]:
                  - text: Most online favicon generators and ICO converters (ConvertICO, Favicon.io, EZGIF, FreeConvert) upload your images to remote servers for processing. ToolBox Image ICO Converter is different — it uses the
                  - strong [ref=e187]: Canvas API
                  - text: to generate ICO files entirely in your browser. This means your images stay on your device, you don't need an account, and there are no file size limits imposed by server upload constraints. The ICO file is constructed with properly formatted ICONDIR headers and PNG-encoded image data for maximum browser and OS compatibility.
                - heading "Tips for Creating the Best Favicon" [level=3] [ref=e188]
                - list [ref=e189]:
                  - listitem [ref=e190]:
                    - strong [ref=e191]: "Start with a square image:"
                    - text: ICO format requires square images. If your source is not square, it will be stretched. Use a square PNG at least 256×256 pixels for best results.
                  - listitem [ref=e192]:
                    - strong [ref=e193]: "Use simple, bold designs:"
                    - text: Favicons display at 16×16 pixels — tiny. Complex logos with fine details become unrecognizable at this size. Bold shapes, single letters, or simplified logos work best.
                  - listitem [ref=e194]:
                    - strong [ref=e195]: "Preserve transparency:"
                    - text: A transparent favicon background lets the browser tab color show through. PNG images with alpha channel transparency convert correctly.
                  - listitem [ref=e196]:
                    - strong [ref=e197]: "Include multiple sizes:"
                    - text: Always include 16×16 and 32×32 at minimum for browser compatibility. Adding 48×48, 64×64, 128×128, and 256×256 ensures crisp icons across all Windows display settings.
                  - listitem [ref=e198]:
                    - strong [ref=e199]: "Test before deploying:"
                    - text: After uploading your favicon.ico to your site root, open your site in multiple browsers to verify the icon displays correctly in tabs, bookmarks, and shortcuts.
                - heading "Related Tools" [level=3] [ref=e200]
                - navigation [ref=e201]:
                  - link "Image Converter" [ref=e202] [cursor=pointer]:
                    - /url: /tools/converter/
                  - link "Image Resizer" [ref=e203] [cursor=pointer]:
                    - /url: /tools/resizer/
                  - link "Image Compressor" [ref=e204] [cursor=pointer]:
                    - /url: /compressor/
                  - link "Rotate Image" [ref=e205] [cursor=pointer]:
                    - /url: /tools/rotator/
                  - link "How to Create a Favicon — Full Guide" [ref=e206] [cursor=pointer]:
                    - /url: /blog/how-to-create-favicon-online/
              - generic [ref=e207]:
                - generic [ref=e208]:
                  - paragraph [ref=e209]: ICO Converter
                  - heading "Frequently Asked Questions" [level=2] [ref=e210]
                - list [ref=e211]:
                  - listitem [ref=e212]:
                    - group [ref=e213]:
                      - generic "How do I convert an image to ICO format online?" [ref=e214] [cursor=pointer]:
                        - generic [ref=e215]:
                          - generic [ref=e216]: "01"
                          - generic [ref=e217]: How do I convert an image to ICO format online?
                        - img [ref=e219]
                  - listitem [ref=e220]:
                    - group [ref=e221]:
                      - generic "What sizes should I include in my favicon.ico?" [ref=e222] [cursor=pointer]:
                        - generic [ref=e223]:
                          - generic [ref=e224]: "02"
                          - generic [ref=e225]: What sizes should I include in my favicon.ico?
                        - img [ref=e227]
                  - listitem [ref=e228]:
                    - group [ref=e229]:
                      - generic "Is there a difference between ICO and PNG favicons?" [ref=e230] [cursor=pointer]:
                        - generic [ref=e231]:
                          - generic [ref=e232]: "03"
                          - generic [ref=e233]: Is there a difference between ICO and PNG favicons?
                        - img [ref=e235]
                  - listitem [ref=e236]:
                    - group [ref=e237]:
                      - generic "What image format should I use as input for ICO conversion?" [ref=e238] [cursor=pointer]:
                        - generic [ref=e239]:
                          - generic [ref=e240]: "04"
                          - generic [ref=e241]: What image format should I use as input for ICO conversion?
                        - img [ref=e243]
                  - listitem [ref=e244]:
                    - group [ref=e245]:
                      - generic "Can I use this ICO converter for Windows application icons?" [ref=e246] [cursor=pointer]:
                        - generic [ref=e247]:
                          - generic [ref=e248]: "05"
                          - generic [ref=e249]: Can I use this ICO converter for Windows application icons?
                        - img [ref=e251]
                  - listitem [ref=e252]:
                    - group [ref=e253]:
                      - generic "Is my image uploaded to a server during ICO conversion?" [ref=e254] [cursor=pointer]:
                        - generic [ref=e255]:
                          - generic [ref=e256]: "06"
                          - generic [ref=e257]: Is my image uploaded to a server during ICO conversion?
                        - img [ref=e259]
              - complementary [ref=e260]:
                - generic [ref=e261]:
                  - paragraph [ref=e262]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e263]
                - generic [ref=e264]:
                  - link "Image Compressor Compress images without losing quality" [ref=e265] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e266]: Image Compressor
                    - generic [ref=e267]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e268] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e269]: Image Converter
                    - generic [ref=e270]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e271] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e272]: Image Resizer
                    - generic [ref=e273]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e274] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e275]: Image Cropper
                    - generic [ref=e276]: Crop images with preset ratios
  - contentinfo [ref=e277]:
    - generic [ref=e278]:
      - generic [ref=e279]:
        - link "ToolBox Image — Home" [ref=e280] [cursor=pointer]:
          - /url: /
          - img [ref=e281]
          - generic [ref=e284]: ToolBox Image
        - paragraph [ref=e285]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e286]:
        - generic [ref=e287]:
          - heading "Tools" [level=4] [ref=e288]
          - list [ref=e289]:
            - listitem [ref=e290]:
              - link "Compressor" [ref=e291] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e292]:
              - link "Rotate Image" [ref=e293] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e294]:
              - link "Format Converter" [ref=e295] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e296]:
              - link "Image Resizer" [ref=e297] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e298]:
              - link "Image Cropper" [ref=e299] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e300]:
              - link "All Image Tools" [ref=e301] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e302]:
          - heading "Resources" [level=4] [ref=e303]
          - list [ref=e304]:
            - listitem [ref=e305]:
              - link "Blog" [ref=e306] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e307]:
              - link "FAQ" [ref=e308] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e309]:
          - heading "Company" [level=4] [ref=e310]
          - list [ref=e311]:
            - listitem [ref=e312]:
              - link "About" [ref=e313] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e314]:
              - link "Support" [ref=e315] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e316]:
              - link "Contact" [ref=e317] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e318]:
              - link "Privacy" [ref=e319] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e320]:
              - link "Terms" [ref=e321] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e322]:
      - paragraph [ref=e323]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e324]:
        - button "Select language" [ref=e326] [cursor=pointer]:
          - img [ref=e327]
          - generic [ref=e330]: EN
          - img [ref=e331]
        - paragraph [ref=e333]: All systems operational
  - generic [ref=e336]:
    - generic [ref=e338]:
      - link [ref=e339] [cursor=pointer]:
        - /url: //
      - generic [ref=e342]: Real women here💕
    - generic [ref=e344]:
      - link [ref=e345] [cursor=pointer]:
        - /url: //
      - generic [ref=e348]: Hello! Wanna date me?
    - generic [ref=e350]:
      - link [ref=e351] [cursor=pointer]:
        - /url: //
      - generic [ref=e354]: "Madame Web: Watch For Free"
    - generic [ref=e356]:
      - link [ref=e357] [cursor=pointer]:
        - /url: //
      - generic [ref=e360]: No one should see your history. Turn on now
  - region "Notifications"
```

# Test source

```ts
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
  1196 | });
  1197 | 
  1198 | test.describe('ICO Converter tool', () => {
  1199 |   test('upload zone is visible', async ({ page }) => {
  1200 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1201 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1202 |   });
  1203 | 
  1204 |   test('no console errors on load', async ({ page }) => {
  1205 |     const errors: string[] = [];
  1206 |     page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1207 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
> 1208 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
  1209 |   });
  1210 | 
  1211 |   test('uploads image and shows preview area', async ({ page }) => {
  1212 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1213 |     await uploadViaInput(page, TEST_IMAGE);
  1214 |     const previewArea = page.locator('[data-ico-preview]');
  1215 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  1216 |   });
  1217 | 
  1218 |   test('size selector checkboxes are present and toggle', async ({ page }) => {
  1219 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1220 |     await uploadViaInput(page, TEST_IMAGE);
  1221 |     const checkboxes = page.locator('[data-ico-size]');
  1222 |     const count = await checkboxes.count();
  1223 |     expect(count).toBe(7);
  1224 |     const firstCb = checkboxes.first();
  1225 |     await expect(firstCb).toBeChecked();
  1226 |     await firstCb.uncheck();
  1227 |     await expect(firstCb).not.toBeChecked();
  1228 |   });
  1229 | 
  1230 |   test('downloads ICO file', async ({ page }) => {
  1231 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1232 |     await uploadViaInput(page, TEST_IMAGE);
  1233 | 
  1234 |     const downloadSection = page.locator('[data-ico-download]');
  1235 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  1236 | 
  1237 |     const { suggestedName, buffer } = await captureDownload(
  1238 |       page,
  1239 |       page.locator('[data-ico-download-btn]')
  1240 |     );
  1241 |     expect(suggestedName).toMatch(/demo-before\.ico$/i);
  1242 |     expect(buffer.length).toBeGreaterThan(100);
  1243 |     // ICO header starts with 00 00 01 00 (reserved=0, type=1)
  1244 |     expect(buffer[0]).toBe(0);
  1245 |     expect(buffer[1]).toBe(0);
  1246 |     expect(buffer[2]).toBe(1);
  1247 |     expect(buffer[3]).toBe(0);
  1248 |   });
  1249 | });
  1250 | 
  1251 | test.describe('Batch Image Renamer tool', () => {
  1252 |   const SECOND_IMAGE = path.resolve('e2e/fixtures/demo-after.jpg');
  1253 | 
  1254 |   test.beforeAll(() => {
  1255 |     if (!fs.existsSync(SECOND_IMAGE)) {
  1256 |       fs.cpSync(TEST_IMAGE, SECOND_IMAGE);
  1257 |     }
  1258 |   });
  1259 | 
  1260 |   test('upload zone is visible', async ({ page }) => {
  1261 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1262 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1263 |   });
  1264 | 
  1265 |   test('no console errors on load', async ({ page }) => {
  1266 |     const errors: string[] = [];
  1267 |     page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1268 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1269 |     expect(errors).toEqual([]);
  1270 |   });
  1271 | 
  1272 |   test('uploads images and shows preview table', async ({ page }) => {
  1273 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1274 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE, SECOND_IMAGE]);
  1275 |     const previewSection = page.locator('[data-br-preview]');
  1276 |     await expect(previewSection).not.toBeHidden({ timeout: 10000 });
  1277 |     const rows = page.locator('[data-br-table-body] tr');
  1278 |     await expect(rows).toHaveCount(2);
  1279 |   });
  1280 | 
  1281 |   test('pattern chips switch active pattern', async ({ page }) => {
  1282 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1283 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);
  1284 | 
  1285 |     const baseNameChip = page.locator('[data-br-pattern="base-name-number"]');
  1286 |     await baseNameChip.click();
  1287 |     const baseNameInput = page.locator('[data-br-base-name]');
  1288 |     await expect(baseNameInput).not.toBeHidden();
  1289 | 
  1290 |     const findReplaceChip = page.locator('[data-br-pattern="find-replace"]');
  1291 |     await findReplaceChip.click();
  1292 |     const findInput = page.locator('[data-br-find]');
  1293 |     await expect(findInput).not.toBeHidden();
  1294 |     const baseNameFields = page.locator('[data-br-base-name-field]');
  1295 |     await expect(baseNameFields).toBeHidden();
  1296 |   });
  1297 | 
  1298 |   function readU16(buf: Buffer, off: number): number { return buf.readUInt16LE(off); }
  1299 |   function readU32(buf: Buffer, off: number): number { return buf.readUInt32LE(off); }
  1300 | 
  1301 |   function parseZipEntries(buf: Buffer): string[] {
  1302 |     const names: string[] = [];
  1303 |     // Find EOCD by searching backwards for PK\x05\x06
  1304 |     const eocdSig = 0x06054b50;
  1305 |     let eocdOff = -1;
  1306 |     for (let i = buf.length - 22; i >= 0; i--) {
  1307 |       if (readU32(buf, i) === eocdSig) { eocdOff = i; break; }
  1308 |     }
```