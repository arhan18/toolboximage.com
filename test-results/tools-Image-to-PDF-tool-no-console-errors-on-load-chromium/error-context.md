# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image to PDF tool >> no console errors on load
- Location: e2e/tools.spec.ts:560:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 13

- Array []
+ Array [
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "Unexpected end of JSON input",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/cams/default/global/ios-adalt/1/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/cams/default/global/ios-adalt/1/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: Image to PDF
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image to PDF" [level=1] [ref=e63]
          - paragraph [ref=e64]: Combine multiple images into a single PDF file. Drag to reorder, choose page size (A4, Letter, or Fit to Image), orientation, margins, and image fit. All processing happens in your browser — no uploads.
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
                  - paragraph [ref=e79]: JPEG, PNG, WEBP, AVIF, GIF, BMP, TIFF
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
                - generic [ref=e84]:
                  - group "Page Size" [ref=e85]:
                    - generic [ref=e86]: Page Size
                    - generic [ref=e87]:
                      - button "Fit to Image" [ref=e88] [cursor=pointer]
                      - button "A4" [ref=e89] [cursor=pointer]
                      - button "Letter" [ref=e90] [cursor=pointer]
                  - group "Orientation" [ref=e91]:
                    - generic [ref=e92]: Orientation
                    - generic [ref=e93]:
                      - button "Auto" [ref=e94] [cursor=pointer]
                      - button "Portrait" [ref=e95] [cursor=pointer]
                      - button "Landscape" [ref=e96] [cursor=pointer]
                  - group "Margins" [ref=e97]:
                    - generic [ref=e98]: Margins
                    - generic [ref=e99]:
                      - button "None" [ref=e100] [cursor=pointer]
                      - button "Small" [ref=e101] [cursor=pointer]
                      - button "Normal" [ref=e102] [cursor=pointer]
                  - group "Image Fit" [ref=e103]:
                    - generic [ref=e104]: Image Fit
                    - generic [ref=e105]:
                      - button "Contain" [ref=e106] [cursor=pointer]
                      - button "Cover" [ref=e107] [cursor=pointer]
                  - group "Image Encoding" [ref=e108]:
                    - generic [ref=e109]: Image Encoding
                    - generic [ref=e110]:
                      - button "JPEG — Smaller file, slightly lower quality" [ref=e111] [cursor=pointer]
                      - button "PNG — Maximum quality, much larger file" [ref=e112] [cursor=pointer]
                    - paragraph [ref=e113]: JPEG reduces quality slightly but makes the PDF file 5–10× smaller
                  - generic [ref=e114]:
                    - generic [ref=e115]: pdfPage.quality
                    - generic [ref=e116]:
                      - slider "pdfPage.quality" [ref=e117] [cursor=pointer]: "85"
                      - generic [ref=e118]: 85%
            - generic [ref=e120]:
              - navigation "Breadcrumb" [ref=e121]:
                - list [ref=e122]:
                  - listitem [ref=e123]:
                    - link "Home" [ref=e124] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e125]:
                    - text: /
                    - link "Image Tools" [ref=e126] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e127]: / Image to PDF
              - generic [ref=e128]:
                - heading "Convert Images to PDF Without Uploading — Merge JPG, PNG & WebP into a Single PDF in Browser" [level=2] [ref=e129]
                - paragraph [ref=e130]:
                  - text: ToolBox Image
                  - strong [ref=e131]: to PDF
                  - text: is a fast browser-based tool for
                  - strong [ref=e132]: converting images to PDF
                  - text: and
                  - strong [ref=e133]: combining multiple images into a single PDF document
                  - text: . Whether you need to
                  - strong [ref=e134]: convert JPG to PDF
                  - text: ","
                  - strong [ref=e135]: PNG to PDF
                  - text: ","
                  - strong [ref=e136]: WebP to PDF
                  - text: ", or mix different image formats in one document, this free online image to PDF converter handles it instantly — with no uploads, no sign-up, and no file size limits."
                - paragraph [ref=e137]:
                  - text: Unlike online image to PDF converters that send your images to a remote server, ToolBox Image to PDF processes everything locally using
                  - strong [ref=e138]: pdf-lib
                  - text: ", a powerful PDF generation library that runs entirely in your browser. Your images never leave your device, making this one of the most secure"
                  - strong [ref=e139]: image to PDF converters
                  - text: available online. Upload multiple images, rearrange them in any order, customize page settings, and download a professional PDF — all from your browser.
                - heading "Why Use ToolBox Image to PDF Converter?" [level=3] [ref=e140]
                - paragraph [ref=e141]: "Most online image to PDF tools upload your files to a server, exposing your private images. ToolBox Image to PDF is different:"
                - list [ref=e142]:
                  - listitem [ref=e143]:
                    - strong [ref=e144]: "100% Private:"
                    - text: No uploads, no servers. All PDF generation happens in your browser using pdf-lib.
                  - listitem [ref=e145]:
                    - strong [ref=e146]: "No File Size Limits:"
                    - text: Convert images of any size — the only limit is your device's available memory.
                  - listitem [ref=e147]:
                    - strong [ref=e148]: "Batch Convert:"
                    - text: Combine up to 50 images into a single PDF document. Perfect for scanning batches of documents, receipts, or photos.
                  - listitem [ref=e149]:
                    - strong [ref=e150]: "Customizable Page Settings:"
                    - text: Choose page size (A4, Letter, or Fit to Image), orientation, margins, and image fit mode.
                  - listitem [ref=e151]:
                    - strong [ref=e152]: "Drag-to-Reorder:"
                    - text: Use the up/down arrow buttons to arrange your images in any order before generating the PDF.
                  - listitem [ref=e153]:
                    - strong [ref=e154]: "Free Forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited PDF generation.
                - heading "Page Size Options" [level=3] [ref=e155]
                - paragraph [ref=e156]: "ToolBox Image to PDF gives you three page size options to match your needs:"
                - list [ref=e157]:
                  - listitem [ref=e158]:
                    - strong [ref=e159]: "Fit to Image:"
                    - text: Each PDF page matches the exact dimensions of its image. Great for photos and graphics where preserving the original aspect ratio is critical.
                  - listitem [ref=e160]:
                    - strong [ref=e161]: "A4 (210×297 mm):"
                    - text: The standard international document size. Ideal for business documents, contracts, and professional reports.
                  - listitem [ref=e162]:
                    - strong [ref=e163]: "Letter (215.9×279.4 mm):"
                    - text: The standard North American document size. Best for US and Canadian business correspondence.
                - heading "Orientation and Layout Controls" [level=3] [ref=e164]
                - list [ref=e165]:
                  - listitem [ref=e166]:
                    - strong [ref=e167]: "Auto:"
                    - text: Automatically matches each page's orientation to its image. Landscape images get landscape pages; portrait images get portrait pages.
                  - listitem [ref=e168]:
                    - strong [ref=e169]: "Portrait:"
                    - text: Forces all pages to portrait orientation, regardless of the image aspect ratio.
                  - listitem [ref=e170]:
                    - strong [ref=e171]: "Landscape:"
                    - text: Forces all pages to landscape orientation for a consistent layout throughout the document.
                  - listitem [ref=e172]:
                    - strong [ref=e173]: "Margins:"
                    - text: Choose None for edge-to-edge images, Small (10mm) for a clean border, or Normal (20mm) for comfortable white space around each image.
                - heading "Image Fit Modes" [level=3] [ref=e174]
                - list [ref=e175]:
                  - listitem [ref=e176]:
                    - strong [ref=e177]: "Contain:"
                    - text: Scales each image to fit within the page bounds while preserving its aspect ratio. Adds white space around the image if the aspect ratio doesn't match the page.
                  - listitem [ref=e178]:
                    - strong [ref=e179]: "Cover:"
                    - text: Scales each image to fill the entire page, cropping any overflow that doesn't fit the page's aspect ratio. Best for full-bleed photo albums and presentations.
                - heading "How to Convert Images to PDF Online" [level=3] [ref=e180]
                - paragraph [ref=e181]: "Converting images to PDF with ToolBox Image is quick and straightforward:"
                - list [ref=e182]:
                  - listitem [ref=e183]:
                    - strong [ref=e184]: Upload your images
                    - text: — Click the upload area or drag and drop image files. You can select multiple files at once. JPG, PNG, WebP, AVIF, GIF, BMP, and TIFF are all supported.
                  - listitem [ref=e185]:
                    - strong [ref=e186]: Arrange the order
                    - text: — Each image appears as a thumbnail with up and down arrow buttons. Click these to reorder the images — the PDF pages will match this order.
                  - listitem [ref=e187]:
                    - strong [ref=e188]: Choose page settings
                    - text: — Select your preferred page size (Fit to Image, A4, or Letter), orientation (Auto, Portrait, or Landscape), margins (None, Small, or Normal), and image fit (Contain or Cover).
                  - listitem [ref=e189]:
                    - strong [ref=e190]: Review and download
                    - text: — The PDF is generated automatically as you make changes. When you're satisfied, click the download button to save your PDF document.
                - heading "Common Use Cases" [level=3] [ref=e191]
                - list [ref=e192]:
                  - listitem [ref=e193]:
                    - strong [ref=e194]: "Combine scanned documents:"
                    - text: Scan multiple pages of a contract, receipt, or form and combine the images into a single PDF for easy sharing and archiving.
                  - listitem [ref=e195]:
                    - strong [ref=e196]: "Create photo albums:"
                    - text: Compile a collection of vacation photos, event pictures, or portfolio images into a PDF photo album that anyone can view without special software.
                  - listitem [ref=e197]:
                    - strong [ref=e198]: "Convert JPG to PDF for email:"
                    - text: Instead of attaching multiple JPG files to an email, combine them into a single PDF attachment that's easier to download and navigate.
                  - listitem [ref=e199]:
                    - strong [ref=e200]: "Convert PNG to PDF for business:"
                    - text: Combine PNG screenshots, charts, or graphics into a professional PDF report or presentation.
                  - listitem [ref=e201]:
                    - strong [ref=e202]: "WebP to PDF for archiving:"
                    - text: WebP images are great for the web but less common in offline contexts. Convert them to PDF for universal archiving and sharing.
              - generic [ref=e203]:
                - generic [ref=e204]:
                  - paragraph [ref=e205]: Image to PDF
                  - heading "Frequently Asked Questions" [level=2] [ref=e206]
                - list [ref=e207]:
                  - listitem [ref=e208]:
                    - group [ref=e209]:
                      - generic "Can I combine multiple images into one PDF?" [ref=e210] [cursor=pointer]:
                        - generic [ref=e211]:
                          - generic [ref=e212]: "01"
                          - generic [ref=e213]: Can I combine multiple images into one PDF?
                        - img [ref=e215]
                  - listitem [ref=e216]:
                    - group [ref=e217]:
                      - generic "What image formats can I convert to PDF?" [ref=e218] [cursor=pointer]:
                        - generic [ref=e219]:
                          - generic [ref=e220]: "02"
                          - generic [ref=e221]: What image formats can I convert to PDF?
                        - img [ref=e223]
                  - listitem [ref=e224]:
                    - group [ref=e225]:
                      - generic "Is it free to convert images to PDF online?" [ref=e226] [cursor=pointer]:
                        - generic [ref=e227]:
                          - generic [ref=e228]: "03"
                          - generic [ref=e229]: Is it free to convert images to PDF online?
                        - img [ref=e231]
                  - listitem [ref=e232]:
                    - group [ref=e233]:
                      - generic "Are my images uploaded to a server during PDF conversion?" [ref=e234] [cursor=pointer]:
                        - generic [ref=e235]:
                          - generic [ref=e236]: "04"
                          - generic [ref=e237]: Are my images uploaded to a server during PDF conversion?
                        - img [ref=e239]
              - complementary [ref=e240]:
                - generic [ref=e241]:
                  - paragraph [ref=e242]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e243]
                - generic [ref=e244]:
                  - link "Image Compressor Compress images without losing quality" [ref=e245] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e246]: Image Compressor
                    - generic [ref=e247]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e248] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e249]: Image Converter
                    - generic [ref=e250]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e251] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e252]: Image Resizer
                    - generic [ref=e253]: Resize images for any platform
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e254] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e255]: Passport Photo Maker
                    - generic [ref=e256]: Create passport and ID photos
  - contentinfo [ref=e257]:
    - generic [ref=e258]:
      - generic [ref=e259]:
        - link "ToolBox Image — Home" [ref=e260] [cursor=pointer]:
          - /url: /
          - img [ref=e261]
          - generic [ref=e264]: ToolBox Image
        - paragraph [ref=e265]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e266]:
        - generic [ref=e267]:
          - heading "Tools" [level=4] [ref=e268]
          - list [ref=e269]:
            - listitem [ref=e270]:
              - link "Compressor" [ref=e271] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e272]:
              - link "Rotate Image" [ref=e273] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e274]:
              - link "Format Converter" [ref=e275] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e276]:
              - link "Image Resizer" [ref=e277] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e278]:
              - link "Image Cropper" [ref=e279] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e280]:
              - link "All Image Tools" [ref=e281] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e282]:
          - heading "Resources" [level=4] [ref=e283]
          - list [ref=e284]:
            - listitem [ref=e285]:
              - link "Blog" [ref=e286] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e287]:
              - link "FAQ" [ref=e288] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e289]:
          - heading "Company" [level=4] [ref=e290]
          - list [ref=e291]:
            - listitem [ref=e292]:
              - link "About" [ref=e293] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e294]:
              - link "Support" [ref=e295] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e296]:
              - link "Contact" [ref=e297] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e298]:
              - link "Privacy" [ref=e299] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e300]:
              - link "Terms" [ref=e301] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e302]:
      - paragraph [ref=e303]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e304]:
        - button "Select language" [ref=e306] [cursor=pointer]:
          - img [ref=e307]
          - generic [ref=e310]: EN
          - img [ref=e311]
        - paragraph [ref=e313]: All systems operational
  - generic [ref=e316]:
    - generic [ref=e318]:
      - link [ref=e319] [cursor=pointer]:
        - /url: //
      - generic [ref=e322]: "Crypto Casino: HUGE Jackpots!"
    - generic [ref=e324]:
      - link [ref=e325] [cursor=pointer]:
        - /url: //
      - generic [ref=e328]: Hey Darling! Click here to date me!
    - generic [ref=e330]:
      - link [ref=e331] [cursor=pointer]:
        - /url: //
      - generic [ref=e334]: Trending right now — see what everyone's playing →
    - generic [ref=e336]:
      - link [ref=e337] [cursor=pointer]:
        - /url: //
      - generic [ref=e340]: Someone is watching what you do. Hide it now
  - region "Notifications"
```

# Test source

```ts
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
> 563 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  640 |     const applyBtn = page.locator('[data-cc-apply]');
  641 |     await expect(applyBtn).toBeVisible({ timeout: 5000 });
  642 |   });
  643 | 
  644 |   test('can apply circle crop and download result', async ({ page }) => {
  645 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  646 |     await uploadViaInput(page, TEST_IMAGE);
  647 | 
  648 |     const applyBtn = page.locator('[data-cc-apply]');
  649 |     await expect(applyBtn).toBeVisible({ timeout: 10000 });
  650 | 
  651 |     await applyBtn.click();
  652 | 
  653 |     const resultArea = page.locator('section[data-cc-result]');
  654 |     await expect(resultArea).not.toBeHidden({ timeout: 10000 });
  655 | 
  656 |     await page.waitForFunction(
  657 |       () => {
  658 |         const img = document.querySelector('img[data-cc-result]') as HTMLImageElement | null;
  659 |         return img && img.naturalWidth > 0 && img.naturalHeight > 0;
  660 |       },
  661 |       { timeout: 15000 }
  662 |     );
  663 | 
```