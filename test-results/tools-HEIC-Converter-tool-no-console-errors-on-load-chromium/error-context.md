# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> HEIC Converter tool >> no console errors on load
- Location: e2e/tools.spec.ts:536:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/10/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/10/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/10/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: HEIC Converter
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "HEIC Converter" [level=1] [ref=e63]
          - paragraph [ref=e64]: Convert Apple HEIC/HEIF photos to universally compatible JPG, PNG, or WebP. Essential for Windows, Android, and web upload workflows.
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
                  - paragraph [ref=e79]: HEIC, HEIF
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
                - generic [ref=e84]:
                  - group "Target Format" [ref=e85]:
                    - generic [ref=e86]: Target Format
                    - generic [ref=e87]:
                      - button "JPEG" [ref=e88] [cursor=pointer]
                      - button "PNG" [ref=e89] [cursor=pointer]
                      - button "WebP" [ref=e90] [cursor=pointer]
                  - generic [ref=e91]:
                    - generic [ref=e92]: Quality
                    - generic [ref=e93]:
                      - slider "Quality" [ref=e94] [cursor=pointer]: "92"
                      - generic [ref=e95]: 92%
            - generic [ref=e97]:
              - navigation "Breadcrumb" [ref=e98]:
                - list [ref=e99]:
                  - listitem [ref=e100]:
                    - link "Home" [ref=e101] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e102]:
                    - text: /
                    - link "Image Tools" [ref=e103] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e104]: / HEIC Converter
              - generic [ref=e105]:
                - heading "Open Apple HEIC Photos on Windows or Android — Convert HEIC to JPG Without Uploading" [level=2] [ref=e106]
                - paragraph [ref=e107]:
                  - text: ToolBox Image
                  - strong [ref=e108]: HEIC Converter
                  - text: is a fast browser-based tool for converting
                  - strong [ref=e109]: Apple HEIC/HEIF photos to JPEG, PNG, or WebP
                  - text: . If you have an iPhone or iPad, your photos are automatically saved in HEIC format — which is great for saving storage space but causes compatibility issues when you try to share or upload them on Windows, Android, or the web. This free online HEIC converter solves that problem instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e110]:
                  - text: Unlike online HEIC to JPG converters that send your photos to a remote server, ToolBox Image HEIC Converter processes everything locally using
                  - strong [ref=e111]: libheif
                  - text: ", an open-source HEIC decoder compiled to WebAssembly. Your photos never leave your device, making it one of the most secure"
                  - strong [ref=e112]: HEIC conversion tools
                  - text: available online. The tool supports batch conversion, a quality slider for fine-grained control, and instant side-by-side previews so you can compare before and after.
                - heading "Why Convert HEIC to JPG, PNG, or WebP?" [level=3] [ref=e113]
                - paragraph [ref=e114]:
                  - text: Apple introduced
                  - strong [ref=e115]: HEIC
                  - text: "(High Efficiency Image Container) as the default photo format starting with iOS 11 in 2017. While HEIC offers excellent compression — photos are about half the size of JPEGs at the same visual quality — the format has significant compatibility limitations:"
                - list [ref=e116]:
                  - listitem [ref=e117]:
                    - strong [ref=e118]: "Windows:"
                    - text: Cannot open HEIC photos without a paid ($0.99) HEVC codec extension from the Microsoft Store.
                  - listitem [ref=e119]:
                    - strong [ref=e120]: "Android:"
                    - text: Most Android devices cannot open HEIC files natively. Some newer Samsung and Google Pixel devices support it, but compatibility is inconsistent.
                  - listitem [ref=e121]:
                    - strong [ref=e122]: "Web browsers:"
                    - text: Only Safari supports HEIC in the browser. Chrome has limited support on macOS and Android. Firefox does not support HEIC at all.
                  - listitem [ref=e123]:
                    - strong [ref=e124]: "Email and messaging:"
                    - text: Most email clients and messaging apps (Gmail, Outlook, WhatsApp, Telegram) cannot display HEIC images inline. They either fail to load or appear as unopenable attachments.
                  - listitem [ref=e125]:
                    - strong [ref=e126]: "Social media:"
                    - text: Facebook, Twitter/X, Instagram, LinkedIn, and most other platforms require JPEG or PNG uploads. HEIC files will be rejected or automatically converted (often with quality loss).
                - heading "Supported HEIC Conversion Options" [level=3] [ref=e127]
                - paragraph [ref=e128]: "ToolBox Image HEIC Converter supports three output formats to match your specific needs:"
                - list [ref=e129]:
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "HEIC to JPG:"
                    - text: The most compatible option. JPEG is supported everywhere — every device, every operating system, every website, every app. Best for sharing photos, email attachments, and social media uploads. The quality slider lets you balance file size and image quality.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: "HEIC to PNG:"
                    - text: Lossless format that preserves full image quality. PNG files are larger than JPEGs but maintain every pixel of detail. Best for screenshots, graphics, and images that require transparency or further editing.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: "HEIC to WebP:"
                    - text: Google's modern image format that offers superior compression. WebP files are typically 25-35% smaller than JPEGs at equivalent quality. Best for web use where you want the smallest possible file size with good quality.
                - heading "Why Use ToolBox Image HEIC Converter?" [level=3] [ref=e136]
                - paragraph [ref=e137]: "Most online HEIC converters upload your photos to a server, exposing your private images. ToolBox Image HEIC Converter is different:"
                - list [ref=e138]:
                  - listitem [ref=e139]:
                    - strong [ref=e140]: "100% Private:"
                    - text: No uploads, no servers. All HEIC decoding happens in your browser using a WebAssembly build of libheif.
                  - listitem [ref=e141]:
                    - strong [ref=e142]: "No File Size Limits:"
                    - text: Convert HEIC photos of any size — the only limit is your device's available memory.
                  - listitem [ref=e143]:
                    - strong [ref=e144]: "No Sign-Up:"
                    - text: Start converting immediately. No account creation, no email, no credit card required.
                  - listitem [ref=e145]:
                    - strong [ref=e146]: "Quality Control:"
                    - text: Fine-tune output quality with a precise slider (1-100%) to balance file size and image clarity.
                  - listitem [ref=e147]:
                    - strong [ref=e148]: "Instant Preview:"
                    - text: See your original HEIC photo and converted output side by side with exact file size information.
                  - listitem [ref=e149]:
                    - strong [ref=e150]: "Free Forever:"
                    - text: Unlimited conversions, no watermarks, no paywalls, no hidden charges.
                - heading "How to Convert HEIC to JPG Online" [level=3] [ref=e151]
                - paragraph [ref=e152]: "Converting HEIC photos with ToolBox Image is simple and takes just a few seconds:"
                - list [ref=e153]:
                  - listitem [ref=e154]:
                    - strong [ref=e155]: Upload your HEIC photo
                    - text: — Click the upload area or drag and drop an HEIC/HEIF file from your iPhone, iPad, or any device using Apple's HEIC format.
                  - listitem [ref=e156]:
                    - strong [ref=e157]: Choose output format
                    - text: — Select JPEG for maximum compatibility, PNG for lossless quality, or WebP for the smallest file size.
                  - listitem [ref=e158]:
                    - strong [ref=e159]: Adjust quality
                    - text: — Move the quality slider to control the output file size. Higher values (92-100%) produce better quality images. Lower values (60-80%) create smaller files ideal for the web.
                  - listitem [ref=e160]:
                    - strong [ref=e161]: Preview the result
                    - text: — See your original HEIC photo and the converted image side by side with file size details. The HEIC decoder processes everything in your browser using WebAssembly.
                  - listitem [ref=e162]:
                    - strong [ref=e163]: Download
                    - text: — Click the download button to save your converted image. Your original HEIC file is never uploaded or modified — all processing stays on your device.
                - heading "Common Use Cases" [level=3] [ref=e164]
                - list [ref=e165]:
                  - listitem [ref=e166]:
                    - strong [ref=e167]: "Convert HEIC to JPG for Windows:"
                    - text: Transfer photos from your iPhone to a Windows PC and convert them to JPEG so you can view, edit, and share them without installing additional codecs.
                  - listitem [ref=e168]:
                    - strong [ref=e169]: "Convert HEIC to JPG for email:"
                    - text: Most email clients cannot display HEIC photos. Convert them to JPEG before attaching to ensure your recipients can view them regardless of their device or operating system.
                  - listitem [ref=e170]:
                    - strong [ref=e171]: "Convert HEIC to JPG for social media:"
                    - text: Upload HEIC photos to Facebook, Instagram, Twitter/X, and LinkedIn by converting them to JPEG first. Most platforms strip or reject HEIC files.
                  - listitem [ref=e172]:
                    - strong [ref=e173]: "Convert HEIC to JPG for web uploads:"
                    - text: Many websites, forms, and applications only accept JPEG or PNG uploads. Convert HEIC files to compatible formats before submitting.
                  - listitem [ref=e174]:
                    - strong [ref=e175]: "Convert HEIC to PNG for editing:"
                    - text: If you need to edit an iPhone photo in software that doesn't support HEIC, convert to lossless PNG first to preserve full image quality during the editing process.
                  - listitem [ref=e176]:
                    - strong [ref=e177]: "Batch convert HEIC photos:"
                    - text: After a trip or event, batch-convert all your iPhone HEIC photos to JPEG to create a universally compatible photo album for sharing with family and friends.
              - generic [ref=e178]:
                - generic [ref=e179]:
                  - paragraph [ref=e180]: HEIC Converter
                  - heading "Frequently Asked Questions" [level=2] [ref=e181]
                - list [ref=e182]:
                  - listitem [ref=e183]:
                    - group [ref=e184]:
                      - generic "What is HEIC format and why do I need to convert it?" [ref=e185] [cursor=pointer]:
                        - generic [ref=e186]:
                          - generic [ref=e187]: "01"
                          - generic [ref=e188]: What is HEIC format and why do I need to convert it?
                        - img [ref=e190]
                  - listitem [ref=e191]:
                    - group [ref=e192]:
                      - generic "Is it free to convert HEIC to JPG online?" [ref=e193] [cursor=pointer]:
                        - generic [ref=e194]:
                          - generic [ref=e195]: "02"
                          - generic [ref=e196]: Is it free to convert HEIC to JPG online?
                        - img [ref=e198]
                  - listitem [ref=e199]:
                    - group [ref=e200]:
                      - generic "Are my HEIC photos uploaded to a server during conversion?" [ref=e201] [cursor=pointer]:
                        - generic [ref=e202]:
                          - generic [ref=e203]: "03"
                          - generic [ref=e204]: Are my HEIC photos uploaded to a server during conversion?
                        - img [ref=e206]
                  - listitem [ref=e207]:
                    - group [ref=e208]:
                      - generic "What output formats does the HEIC converter support?" [ref=e209] [cursor=pointer]:
                        - generic [ref=e210]:
                          - generic [ref=e211]: "04"
                          - generic [ref=e212]: What output formats does the HEIC converter support?
                        - img [ref=e214]
                  - listitem [ref=e215]:
                    - group [ref=e216]:
                      - generic "Can I convert multiple HEIC photos at once?" [ref=e217] [cursor=pointer]:
                        - generic [ref=e218]:
                          - generic [ref=e219]: "05"
                          - generic [ref=e220]: Can I convert multiple HEIC photos at once?
                        - img [ref=e222]
                  - listitem [ref=e223]:
                    - group [ref=e224]:
                      - generic "What is the difference between HEIC and HEIF?" [ref=e225] [cursor=pointer]:
                        - generic [ref=e226]:
                          - generic [ref=e227]: "06"
                          - generic [ref=e228]: What is the difference between HEIC and HEIF?
                        - img [ref=e230]
                  - listitem [ref=e231]:
                    - group [ref=e232]:
                      - generic "Why can't I open HEIC photos on my Windows or Android device?" [ref=e233] [cursor=pointer]:
                        - generic [ref=e234]:
                          - generic [ref=e235]: "07"
                          - generic [ref=e236]: Why can't I open HEIC photos on my Windows or Android device?
                        - img [ref=e238]
                  - listitem [ref=e239]:
                    - group [ref=e240]:
                      - generic "Does converting HEIC to JPEG lose quality?" [ref=e241] [cursor=pointer]:
                        - generic [ref=e242]:
                          - generic [ref=e243]: "08"
                          - generic [ref=e244]: Does converting HEIC to JPEG lose quality?
                        - img [ref=e246]
              - complementary [ref=e247]:
                - generic [ref=e248]:
                  - paragraph [ref=e249]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e250]
                - generic [ref=e251]:
                  - link "Image Compressor Compress images without losing quality" [ref=e252] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e253]: Image Compressor
                    - generic [ref=e254]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e255] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e256]: Image Converter
                    - generic [ref=e257]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e258] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e259]: Image Resizer
                    - generic [ref=e260]: Resize images for any platform
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e261] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e262]: Passport Photo Maker
                    - generic [ref=e263]: Create passport and ID photos
  - contentinfo [ref=e264]:
    - generic [ref=e265]:
      - generic [ref=e266]:
        - link "ToolBox Image — Home" [ref=e267] [cursor=pointer]:
          - /url: /
          - img [ref=e268]
          - generic [ref=e271]: ToolBox Image
        - paragraph [ref=e272]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e273]:
        - generic [ref=e274]:
          - heading "Tools" [level=4] [ref=e275]
          - list [ref=e276]:
            - listitem [ref=e277]:
              - link "Compressor" [ref=e278] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e279]:
              - link "Rotate Image" [ref=e280] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e281]:
              - link "Format Converter" [ref=e282] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e283]:
              - link "Image Resizer" [ref=e284] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e285]:
              - link "Image Cropper" [ref=e286] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e287]:
              - link "All Image Tools" [ref=e288] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e289]:
          - heading "Resources" [level=4] [ref=e290]
          - list [ref=e291]:
            - listitem [ref=e292]:
              - link "Blog" [ref=e293] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e294]:
              - link "FAQ" [ref=e295] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e296]:
          - heading "Company" [level=4] [ref=e297]
          - list [ref=e298]:
            - listitem [ref=e299]:
              - link "About" [ref=e300] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e301]:
              - link "Support" [ref=e302] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e303]:
              - link "Contact" [ref=e304] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e305]:
              - link "Privacy" [ref=e306] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e307]:
              - link "Terms" [ref=e308] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e309]:
      - paragraph [ref=e310]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e311]:
        - button "Select language" [ref=e313] [cursor=pointer]:
          - img [ref=e314]
          - generic [ref=e317]: EN
          - img [ref=e318]
        - paragraph [ref=e320]: All systems operational
  - generic [ref=e323]:
    - generic [ref=e325]:
      - link [ref=e326] [cursor=pointer]:
        - /url: //
      - generic [ref=e329]: 30+ Women looking for men
    - generic [ref=e331]:
      - link [ref=e332] [cursor=pointer]:
        - /url: //
      - generic [ref=e335]: "Ghostbusters: Frozen Empire"
    - generic [ref=e337]:
      - link [ref=e338] [cursor=pointer]:
        - /url: //
      - generic [ref=e341]: Mortal Kombat - Stream online
    - generic [ref=e343]:
      - link [ref=e344] [cursor=pointer]:
        - /url: //
      - generic [ref=e347]: Chat with her now 😉
  - region "Notifications"
```

# Test source

```ts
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
  498 | });
  499 | 
  500 | test.describe('Signature Resizer tool', () => {
  501 |   test('upload zone is visible', async ({ page }) => {
  502 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  503 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  504 |   });
  505 | 
  506 |   test('no console errors on load', async ({ page }) => {
  507 |     const errors = await collectErrors(page);
  508 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  509 |     expect(errors).toEqual([]);
  510 |   });
  511 | 
  512 |   test('preset buttons are visible', async ({ page }) => {
  513 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  514 |     const presets = page.locator('[data-sig-preset]');
  515 |     await expect(presets).toHaveCount(6);
  516 |   });
  517 | 
  518 |   test('background buttons are visible', async ({ page }) => {
  519 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  520 |     await expect(page.locator('[data-sig-bg]')).toHaveCount(2);
  521 |   });
  522 | 
  523 |   test('uploads image and shows preset options', async ({ page }) => {
  524 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  525 |     await uploadViaInput(page, TEST_IMAGE);
  526 |     await expect(page.locator('[data-sig-preset]').first()).toBeVisible({ timeout: 10000 });
  527 |   });
  528 | });
  529 | 
  530 | test.describe('HEIC Converter tool', () => {
  531 |   test('upload zone is visible', async ({ page }) => {
  532 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  533 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  534 |   });
  535 | 
  536 |   test('no console errors on load', async ({ page }) => {
  537 |     const errors = await collectErrors(page);
  538 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
> 539 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
  540 |   });
  541 | 
  542 |   test('format buttons are visible', async ({ page }) => {
  543 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  544 |     const formatBtns = page.locator('[data-heic-format]');
  545 |     await expect(formatBtns).toHaveCount(3);
  546 |   });
  547 | 
  548 |   test('quality slider is visible', async ({ page }) => {
  549 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  550 |     await expect(page.locator('[data-heic-quality]')).toBeVisible({ timeout: 5000 });
  551 |   });
  552 | });
  553 | 
  554 | test.describe('Image to PDF tool', () => {
  555 |   test('upload zone is visible', async ({ page }) => {
  556 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  557 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  558 |   });
  559 | 
  560 |   test('no console errors on load', async ({ page }) => {
  561 |     const errors = await collectErrors(page);
  562 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  563 |     expect(errors).toEqual([]);
  564 |   });
  565 | 
  566 |   test('page size options are visible', async ({ page }) => {
  567 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  568 |     const opts = page.locator('[data-pdf-page-size] [data-pdf-opt]');
  569 |     await expect(opts).toHaveCount(3);
  570 |   });
  571 | 
  572 |   test('uploads image and shows thumbnail', async ({ page }) => {
  573 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  574 |     await uploadViaInput(page, TEST_IMAGE);
  575 | 
  576 |     const thumbGrid = page.locator('[data-pdf-thumb-grid]');
  577 |     await expect(thumbGrid).not.toBeHidden({ timeout: 10000 });
  578 | 
  579 |     const thumbImg = thumbGrid.locator('img');
  580 |     await expect(thumbImg).toHaveCount(1);
  581 | 
  582 |     const downloadSection = page.locator('[data-pdf-download]');
  583 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  584 |   });
  585 | 
  586 |   test('uploads image, generates PDF, and downloads', async ({ page }) => {
  587 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  588 |     await uploadViaInput(page, TEST_IMAGE);
  589 | 
  590 |     await page.locator('[data-pdf-thumb-grid]').waitFor({ state: 'visible', timeout: 10000 });
  591 |     await page.locator('[data-pdf-download]').waitFor({ state: 'visible', timeout: 15000 });
  592 | 
  593 |     const { suggestedName, buffer } = await captureDownload(
  594 |       page,
  595 |       page.locator('[data-pdf-download-btn]')
  596 |     );
  597 |     expect(suggestedName).toMatch(/\.pdf$/i);
  598 |     // PDF magic bytes: %PDF
  599 |     expect(buffer[0]).toBe(0x25);
  600 |     expect(buffer[1]).toBe(0x50);
  601 |     expect(buffer[2]).toBe(0x44);
  602 |     expect(buffer[3]).toBe(0x46);
  603 |     expect(buffer.length).toBeGreaterThan(500);
  604 |   });
  605 | });
  606 | 
  607 | test.describe('Circle Crop tool', () => {
  608 |   test('upload zone is visible', async ({ page }) => {
  609 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  610 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  611 |   });
  612 | 
  613 |   test('no console errors on load', async ({ page }) => {
  614 |     const errors = await collectErrors(page);
  615 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  616 |     expect(errors).toEqual([]);
  617 |   });
  618 | 
  619 |   test('uploads image and shows preview area', async ({ page }) => {
  620 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  621 |     await uploadViaInput(page, TEST_IMAGE);
  622 | 
  623 |     const previewArea = page.locator('section[data-cc-preview]');
  624 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  625 | 
  626 |     const fileName = page.locator('[data-cc-file-name]');
  627 |     await expect(fileName).not.toBeEmpty({ timeout: 5000 });
  628 |   });
  629 | 
  630 |   test('uploads image and shows file info', async ({ page }) => {
  631 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  632 |     await uploadViaInput(page, TEST_IMAGE);
  633 | 
  634 |     const fileName = page.locator('[data-cc-file-name]');
  635 |     await expect(fileName).not.toBeEmpty({ timeout: 10000 });
  636 | 
  637 |     const formatBtns = page.locator('[data-cc-format] [data-cc-opt]');
  638 |     await expect(formatBtns).toHaveCount(2);
  639 | 
```