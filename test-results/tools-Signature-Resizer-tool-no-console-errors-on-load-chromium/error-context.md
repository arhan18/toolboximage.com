# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Signature Resizer tool >> no console errors on load
- Location: e2e/tools.spec.ts:506:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/cams/default/global/ios-adalt/1/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/cams/default/global/ios-adalt/1/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/cams/default/global/ios-adalt/1/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: Signature Resizer
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Signature Resizer" [level=1] [ref=e63]
          - paragraph [ref=e64]: Resize your signature image for Gmail, Outlook, and other email clients. Preset email signature dimensions, white or transparent background, PNG output.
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
                  - group "Preset Sizes" [ref=e85]:
                    - generic [ref=e86]: Preset Sizes
                    - generic [ref=e87]:
                      - button "Email Signature 300×80" [ref=e88] [cursor=pointer]:
                        - generic [ref=e89]: Email Signature
                        - generic [ref=e90]: 300×80
                      - button "Document 400×150" [ref=e91] [cursor=pointer]:
                        - generic [ref=e92]: Document
                        - generic [ref=e93]: 400×150
                      - button "Small 200×60" [ref=e94] [cursor=pointer]:
                        - generic [ref=e95]: Small
                        - generic [ref=e96]: 200×60
                      - button "Standard 350×110" [ref=e97] [cursor=pointer]:
                        - generic [ref=e98]: Standard
                        - generic [ref=e99]: 350×110
                      - button "Large 500×180" [ref=e100] [cursor=pointer]:
                        - generic [ref=e101]: Large
                        - generic [ref=e102]: 500×180
                      - button "Custom" [ref=e103] [cursor=pointer]:
                        - generic [ref=e104]: Custom
                  - group "Background" [ref=e105]:
                    - generic [ref=e106]: Background
                    - generic [ref=e107]:
                      - button "White" [ref=e108] [cursor=pointer]
                      - button "Transparent" [ref=e109] [cursor=pointer]
            - generic [ref=e111]:
              - navigation "Breadcrumb" [ref=e112]:
                - list [ref=e113]:
                  - listitem [ref=e114]:
                    - link "Home" [ref=e115] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e116]:
                    - text: /
                    - link "Image Tools" [ref=e117] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e118]: / Signature Resizer
              - generic [ref=e119]:
                - heading "Resize Email Signature Without Uploading — Browser-Based Signature Resizer for Gmail & Outlook" [level=2] [ref=e120]
                - paragraph [ref=e121]: Your signature is one of your most personal and frequently used digital assets. Whether you need a professional email signature, a clean document signature for PDF contracts, or a small signature for online forms, getting the dimensions right is essential. ToolBox Image Signature Resizer is a free online tool that resizes your signature image to any size — with no uploads, no sign-up, and no quality loss.
                - paragraph [ref=e122]: Unlike photo resizing where you can approximate dimensions, signatures often need exact pixel dimensions to fit properly in email clients, document templates, and digital signature platforms. Too large and your signature overwhelms the message; too small and it looks unprofessional or illegible. The Signature Resizer gives you precise control with preset sizes optimized for real-world use cases, plus a custom mode for any other requirement.
                - heading "Signature Size Presets" [level=3] [ref=e123]
                - paragraph [ref=e124]: "ToolBox Image Signature Resizer includes five carefully chosen preset sizes, each optimized for a specific use case:"
                - list [ref=e125]:
                  - listitem [ref=e126]:
                    - strong [ref=e127]: "Email Signature (300×80):"
                    - text: The ideal width for most email clients. Fits neatly below your email body without stretching the message width. Works with Gmail, Outlook, Apple Mail, Yahoo Mail, and ProtonMail.
                  - listitem [ref=e128]:
                    - strong [ref=e129]: "Document (400×150):"
                    - text: Perfect for formal documents, PDF contracts, cover letters, and official correspondence. Large enough to be clearly legible while fitting within standard document margins.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "Small (200×60):"
                    - text: For compact spaces — online forms, comment sections, forum profiles, and mobile-optimized layouts where space is limited.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: "Standard (350×110):"
                    - text: A versatile all-purpose size suitable for most digital signature needs. Works well in professional correspondence, proposals, and business documents.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: "Large (500×180):"
                    - text: For full-width signature blocks that include additional details like your job title, company name, phone number, and website alongside the signature image.
                - heading "White vs Transparent Background" [level=3] [ref=e136]
                - paragraph [ref=e137]: "The Signature Resizer offers two background options that serve different purposes:"
                - list [ref=e138]:
                  - listitem [ref=e139]:
                    - strong [ref=e140]: "White Background:"
                    - text: Best for email signatures, documents, and PDFs that expect a clean white backing. Ensures your signature is clearly visible against any email or document background.
                  - listitem [ref=e141]:
                    - strong [ref=e142]: "Transparent Background:"
                    - text: Ideal for overlaying your signature on colored documents, letterheads, or forms where the background should show through. The signature edges remain crisp while the background disappears.
                - heading "Why Use ToolBox Image Signature Resizer?" [level=3] [ref=e143]
                - paragraph [ref=e144]: "Most online image resizing tools are designed for photos, not signatures. ToolBox Image Signature Resizer is purpose-built for signature images:"
                - list [ref=e145]:
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "100% Private:"
                    - text: No uploads, no servers. All resizing happens locally in your browser using the HTML5 Canvas API.
                  - listitem [ref=e148]:
                    - strong [ref=e149]: "Signature-Specific Presets:"
                    - text: Preset sizes optimized for email, documents, and digital forms — not generic photo dimensions.
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "PNG Output:"
                    - text: Downloaded as PNG to preserve transparency and sharp edges. Perfect for signatures that need to look professional.
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "Background Control:"
                    - text: Choose between white and transparent backgrounds depending on where you plan to use the signature.
                  - listitem [ref=e154]:
                    - strong [ref=e155]: "Aspect Ratio Lock:"
                    - text: Keep your signature proportions intact while adjusting dimensions. Toggle lock off for freeform resizing.
                  - listitem [ref=e156]:
                    - strong [ref=e157]: "Free Forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited signature resizing.
                - heading "How to Resize a Signature Image Online" [level=3] [ref=e158]
                - paragraph [ref=e159]: "Resizing your signature with ToolBox Image is quick and straightforward:"
                - list [ref=e160]:
                  - listitem [ref=e161]:
                    - strong [ref=e162]: Upload your signature
                    - text: — Click the upload area or drag and drop a scanned signature, a photo of your signed name, or a digital signature file. JPG, PNG, WebP, AVIF, and GIF formats are supported.
                  - listitem [ref=e163]:
                    - strong [ref=e164]: Select a preset size
                    - text: — Choose from Email Signature, Document, Small, Standard, or Large presets. Each preset shows its pixel dimensions so you can pick the right one for your use case.
                  - listitem [ref=e165]:
                    - strong [ref=e166]: Or set custom dimensions
                    - text: — If none of the presets match your needs, select Custom and enter any width and height. The aspect ratio lock keeps your signature proportions correct.
                  - listitem [ref=e167]:
                    - strong [ref=e168]: Choose background
                    - text: — Select White for clean visibility or Transparent for overlay use. The preview updates instantly so you can see the result before downloading.
                  - listitem [ref=e169]:
                    - strong [ref=e170]: Download
                    - text: — Click the download button to save your resized signature as a PNG file. Your original signature image is never uploaded — all processing stays on your device.
                - heading "Common Use Cases" [level=3] [ref=e171]
                - list [ref=e172]:
                  - listitem [ref=e173]:
                    - strong [ref=e174]: "Professional email signatures:"
                    - text: Create a properly sized signature image for your company email. The Email Signature preset (300×80) fits perfectly in Gmail, Outlook, and Apple Mail footers.
                  - listitem [ref=e175]:
                    - strong [ref=e176]: "Digital document signing:"
                    - text: Resize your scanned signature to fit PDF contracts, lease agreements, employment forms, and other official documents without distorting the proportions.
                  - listitem [ref=e177]:
                    - strong [ref=e178]: "Online form signatures:"
                    - text: Most web forms that accept signature uploads have limited space. Use the Small (200×60) or Standard (350×110) preset for a clean fit.
                  - listitem [ref=e179]:
                    - strong [ref=e180]: "Email signatures for small businesses:"
                    - text: Combine your resized signature with contact details, logo, and social links in a professional email signature block using the Large preset (500×180).
                  - listitem [ref=e181]:
                    - strong [ref=e182]: "Signature for letterheads and invoices:"
                    - text: Add your signature to company letterheads, invoices, proposals, and quotations using the Document preset (400×150) with a transparent background.
              - generic [ref=e183]:
                - generic [ref=e184]:
                  - paragraph [ref=e185]: Signature Resizer
                  - heading "Frequently Asked Questions" [level=2] [ref=e186]
                - list [ref=e187]:
                  - listitem [ref=e188]:
                    - group [ref=e189]:
                      - generic "What is the best signature size for email signatures?" [ref=e190] [cursor=pointer]:
                        - generic [ref=e191]:
                          - generic [ref=e192]: "01"
                          - generic [ref=e193]: What is the best signature size for email signatures?
                        - img [ref=e195]
                  - listitem [ref=e196]:
                    - group [ref=e197]:
                      - generic "Can I resize a signature image without losing quality?" [ref=e198] [cursor=pointer]:
                        - generic [ref=e199]:
                          - generic [ref=e200]: "02"
                          - generic [ref=e201]: Can I resize a signature image without losing quality?
                        - img [ref=e203]
                  - listitem [ref=e204]:
                    - group [ref=e205]:
                      - generic "What file format should I use for my digital signature?" [ref=e206] [cursor=pointer]:
                        - generic [ref=e207]:
                          - generic [ref=e208]: "03"
                          - generic [ref=e209]: What file format should I use for my digital signature?
                        - img [ref=e211]
                  - listitem [ref=e212]:
                    - group [ref=e213]:
                      - generic "Is it safe to upload my signature image online?" [ref=e214] [cursor=pointer]:
                        - generic [ref=e215]:
                          - generic [ref=e216]: "04"
                          - generic [ref=e217]: Is it safe to upload my signature image online?
                        - img [ref=e219]
              - complementary [ref=e220]:
                - generic [ref=e221]:
                  - paragraph [ref=e222]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e223]
                - generic [ref=e224]:
                  - link "Image Compressor Compress images without losing quality" [ref=e225] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e226]: Image Compressor
                    - generic [ref=e227]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e228] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e229]: Image Converter
                    - generic [ref=e230]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e231] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e232]: Image Resizer
                    - generic [ref=e233]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e234] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e235]: Image Cropper
                    - generic [ref=e236]: Crop images with preset ratios
  - contentinfo [ref=e237]:
    - generic [ref=e238]:
      - generic [ref=e239]:
        - link "ToolBox Image — Home" [ref=e240] [cursor=pointer]:
          - /url: /
          - img [ref=e241]
          - generic [ref=e244]: ToolBox Image
        - paragraph [ref=e245]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e246]:
        - generic [ref=e247]:
          - heading "Tools" [level=4] [ref=e248]
          - list [ref=e249]:
            - listitem [ref=e250]:
              - link "Compressor" [ref=e251] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e252]:
              - link "Rotate Image" [ref=e253] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e254]:
              - link "Format Converter" [ref=e255] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e256]:
              - link "Image Resizer" [ref=e257] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e258]:
              - link "Image Cropper" [ref=e259] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e260]:
              - link "All Image Tools" [ref=e261] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e262]:
          - heading "Resources" [level=4] [ref=e263]
          - list [ref=e264]:
            - listitem [ref=e265]:
              - link "Blog" [ref=e266] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e267]:
              - link "FAQ" [ref=e268] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e269]:
          - heading "Company" [level=4] [ref=e270]
          - list [ref=e271]:
            - listitem [ref=e272]:
              - link "About" [ref=e273] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e274]:
              - link "Support" [ref=e275] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e276]:
              - link "Contact" [ref=e277] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e278]:
              - link "Privacy" [ref=e279] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e280]:
              - link "Terms" [ref=e281] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e282]:
      - paragraph [ref=e283]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e284]:
        - button "Select language" [ref=e286] [cursor=pointer]:
          - img [ref=e287]
          - generic [ref=e290]: EN
          - img [ref=e291]
        - paragraph [ref=e293]: All systems operational
  - generic [ref=e296]:
    - generic [ref=e298]:
      - link [ref=e299] [cursor=pointer]:
        - /url: //
      - generic [ref=e302]: Free spins → $870 cash. Claim now
    - generic [ref=e304]:
      - link [ref=e305] [cursor=pointer]:
        - /url: //
      - generic [ref=e308]: "Bad Boys 4: Watch Now"
    - generic [ref=e310]:
      - link [ref=e311] [cursor=pointer]:
        - /url: //
      - generic [ref=e314]: She’s tired of being ignored
    - generic [ref=e316]:
      - link [ref=e317] [cursor=pointer]:
        - /url: //
      - generic [ref=e320]: 500% Bouns on your deposit!
  - region "Notifications"
```

# Test source

```ts
  409 |       await expect(applyBtn).toBeVisible();
  410 | 
  411 |       // Change watermark text
  412 |       const textInput = page.locator('[data-wm-text]');
  413 |       await textInput.fill('Test Watermark');
  414 | 
  415 |       // Click apply
  416 |       await applyBtn.click();
  417 | 
  418 |       const downloadSection = page.locator('[data-wm-download]');
  419 |       await expect(downloadSection).not.toBeHidden({ timeout: 8000 });
  420 | 
  421 |       const { suggestedName, buffer } = await captureDownload(
  422 |         page,
  423 |         page.locator('button[data-wm-download-btn]')
  424 |       );
  425 |       expect(suggestedName).toMatch(/demo-before_watermarked\.\w+$/i);
  426 |       expect(checkMagic(buffer, 'png')).toBe(true);
  427 |       expect(buffer.length).toBeGreaterThan(500);
  428 |     });
  429 | 
  430 |     test('rejects invalid file type', async ({ page }) => {
  431 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  432 |       await uploadViaInput(page, INVALID_FILE);
  433 |       const previewArea = page.locator('[data-wm-preview]');
  434 |       await expect(previewArea).toBeHidden();
  435 |     });
  436 |   });
  437 | });
  438 | 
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
> 509 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  539 |     expect(errors).toEqual([]);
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
```