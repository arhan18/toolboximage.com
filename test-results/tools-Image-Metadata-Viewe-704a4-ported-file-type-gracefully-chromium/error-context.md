# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Metadata Viewer tool >> handles unsupported file type gracefully
- Location: e2e/tools.spec.ts:472:3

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
+   "Access to XMLHttpRequest at 'https://exemplarfederallithe.com/ntv.json?key=32e336f96886686d8c84ad87a0cd3ce4&vstc=4&rb=e' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'https://zoologyfibre.com/sbar.json?key=cf14de22518e01ef4f21d6c24420dcf1&uuid=549e5109-5cfd-4699-9834-6672d8f342cd%3A2%3A1&hev={%22architecture%22:%22x86%22,%22bitness%22:%2264%22,%22brands%22:[{%22brand%22:%22HeadlessChrome%22,%22version%22:%22149%22},{%22brand%22:%22Chromium%22,%22version%22:%22149%22},{%22brand%22:%22Not)A;Brand%22,%22version%22:%2224%22}],%22fullVersionList%22:[{%22brand%22:%22HeadlessChrome%22,%22version%22:%22149.0.7827.55%22},{%22brand%22:%22Chromium%22,%22version%22:%22149.0.7827.55%22},{%22brand%22:%22Not)A;Brand%22,%22version%22:%2224.0.0.0%22}],%22mobile%22:false,%22model%22:%22%22,%22platform%22:%22Windows%22,%22platformVersion%22:%2210.0%22,%22wow64%22:false}' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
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
              - generic [ref=e57]: Metadata Viewer
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Metadata Viewer" [level=1] [ref=e63]
          - paragraph [ref=e64]: "Inspect and edit photo metadata: GPS location, camera settings, dates, copyright. Strip all metadata for privacy-sensitive exports."
        - main [ref=e65]:
          - article [ref=e66]:
            - region "Drop images anywhere on this page, or click to browse" [ref=e68]:
              - button "Drop images anywhere on this page, or click to browse" [ref=e69] [cursor=pointer]:
                - img [ref=e71]
                - paragraph [ref=e74]: Drop images anywhere on this page, or click to browse
                - paragraph [ref=e75]:
                  - button "Browse Files" [ref=e76]
                  - generic [ref=e77]: ·
                  - button "Paste from Clipboard" [ref=e78]
                - paragraph [ref=e79]: JPEG, PNG, WEBP, GIF, SVG+XML, TIFF
              - alert [ref=e80]:
                - paragraph [ref=e81]: Skipped
                - list [ref=e82]:
                  - listitem [ref=e83]: not-an-image.txt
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
                  - listitem [ref=e92]: / Image Metadata Viewer
              - generic [ref=e93]:
                - heading "View and Remove EXIF Data Without Uploading — Strip GPS and Camera Metadata in Browser for Privacy" [level=2] [ref=e94]
                - paragraph [ref=e95]:
                  - text: ToolBox Image Metadata Viewer is a fast browser-based tool for viewing and removing
                  - strong [ref=e96]: EXIF metadata
                  - text: from your images. Whether you need to inspect camera settings, check GPS coordinates, or strip private data before sharing online, this free online metadata viewer handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e97]:
                  - text: Unlike online EXIF viewers that send your images to a remote server, ToolBox Image Metadata Viewer processes everything locally using the
                  - strong [ref=e98]: exifr
                  - text: library. Your images never leave your device, making it one of the most secure metadata inspection tools available online.
                - heading "What Metadata Can You View?" [level=3] [ref=e99]
                - paragraph [ref=e100]: "ToolBox Image Metadata Viewer extracts comprehensive metadata from JPEG and TIFF images. The tool organizes data into four easy-to-read sections:"
                - list [ref=e101]:
                  - listitem [ref=e102]:
                    - strong [ref=e103]: "Camera Info:"
                    - text: Camera make and model, focal length, aperture (f-stop), shutter speed, ISO sensitivity, date and time the photo was taken, and flash settings.
                  - listitem [ref=e104]:
                    - strong [ref=e105]: "GPS Location:"
                    - text: Latitude, longitude, and altitude coordinates embedded by GPS-enabled cameras and smartphones.
                  - listitem [ref=e106]:
                    - strong [ref=e107]: "File Info:"
                    - text: Image format (JPEG, TIFF, PNG, etc.) and exact file size.
                  - listitem [ref=e108]:
                    - strong [ref=e109]: "Image Details:"
                    - text: Image dimensions (width × height) and color space information.
                - heading "Why Use ToolBox Image Metadata Viewer?" [level=3] [ref=e110]
                - paragraph [ref=e111]: "Most online metadata viewers upload your files to a server, potentially exposing your private data. ToolBox Image Metadata Viewer is different:"
                - list [ref=e112]:
                  - listitem [ref=e113]:
                    - strong [ref=e114]: "100% local:"
                    - text: No uploads, no servers. All metadata processing happens in your browser using the exifr library.
                  - listitem [ref=e115]:
                    - strong [ref=e116]: "No File Size Limits:"
                    - text: Inspect images of any size — the only limit is your device's available memory.
                  - listitem [ref=e117]:
                    - strong [ref=e118]: "Strip Private Data:"
                    - text: Remove all EXIF metadata with one click. Perfect for privacy-conscious users who share photos online.
                  - listitem [ref=e119]:
                    - strong [ref=e120]: "Clean Downloads:"
                    - text: Download a metadata-free copy of your image in JPEG or PNG format.
                  - listitem [ref=e121]:
                    - strong [ref=e122]: "Free Forever:"
                    - text: No sign-up, no paywall, no credit card. Unlimited metadata viewing and stripping.
                - heading "How to View and Strip Image Metadata Online" [level=3] [ref=e123]
                - paragraph [ref=e124]: "Viewing and removing image metadata with ToolBox Image is quick and easy:"
                - list [ref=e125]:
                  - listitem [ref=e126]:
                    - strong [ref=e127]: Upload
                    - text: — Click the upload area or drag and drop an image file onto the page. JPEG and TIFF images contain the most comprehensive metadata.
                  - listitem [ref=e128]:
                    - strong [ref=e129]: View Automatically
                    - text: "— The tool instantly extracts and displays all available metadata in organized sections: Camera Info, GPS Location, File Info, and Image Details."
                  - listitem [ref=e130]:
                    - strong [ref=e131]: Review Camera Settings
                    - text: — Check the camera make, model, lens information, exposure settings, and other technical details captured by your camera.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: Check GPS Coordinates
                    - text: — If your camera or smartphone embedded GPS data, view the exact latitude, longitude, and altitude where the photo was taken.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: Strip Metadata (Optional)
                    - text: — Click "Strip Metadata" to remove all EXIF data. This is recommended before sharing photos on social media or with clients.
                  - listitem [ref=e136]:
                    - strong [ref=e137]: Download Clean Image
                    - text: — Download your metadata-free image. Your original file is never modified.
                - heading "Common Use Cases" [level=3] [ref=e138]
                - list [ref=e139]:
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Check camera settings after a shoot:"
                    - text: Review aperture, shutter speed, ISO, and focal length to understand how each photo was captured and improve your photography technique.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Remove GPS data before sharing:"
                    - text: Many smartphones automatically embed GPS coordinates in photos. Strip this data before posting online to protect your privacy and location.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Verify image authenticity:"
                    - text: Check metadata to confirm when and with which device a photo was taken. Useful for verifying original content.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Prepare images for clients:"
                    - text: Strip all metadata from client deliverables to ensure clean, professional files without embedded camera or location information.
                  - listitem [ref=e148]:
                    - strong [ref=e149]: "Reduce image file size:"
                    - text: Removing metadata can slightly reduce file size, especially for images with extensive embedded thumbnail and GPS data.
              - generic [ref=e150]:
                - generic [ref=e151]:
                  - paragraph [ref=e152]: Image Metadata Viewer
                  - heading "Frequently Asked Questions" [level=2] [ref=e153]
                - list [ref=e154]:
                  - listitem [ref=e155]:
                    - group [ref=e156]:
                      - generic "What is image metadata (EXIF)?" [ref=e157] [cursor=pointer]:
                        - generic [ref=e158]:
                          - generic [ref=e159]: "01"
                          - generic [ref=e160]: What is image metadata (EXIF)?
                        - img [ref=e162]
                  - listitem [ref=e163]:
                    - group [ref=e164]:
                      - generic "Why should I remove metadata from my photos?" [ref=e165] [cursor=pointer]:
                        - generic [ref=e166]:
                          - generic [ref=e167]: "02"
                          - generic [ref=e168]: Why should I remove metadata from my photos?
                        - img [ref=e170]
                  - listitem [ref=e171]:
                    - group [ref=e172]:
                      - generic "Does ToolBox Image Metadata Viewer upload my images to a server?" [ref=e173] [cursor=pointer]:
                        - generic [ref=e174]:
                          - generic [ref=e175]: "03"
                          - generic [ref=e176]: Does ToolBox Image Metadata Viewer upload my images to a server?
                        - img [ref=e178]
                  - listitem [ref=e179]:
                    - group [ref=e180]:
                      - generic "What image formats support metadata?" [ref=e181] [cursor=pointer]:
                        - generic [ref=e182]:
                          - generic [ref=e183]: "04"
                          - generic [ref=e184]: What image formats support metadata?
                        - img [ref=e186]
                  - listitem [ref=e187]:
                    - group [ref=e188]:
                      - generic "Can I edit metadata values?" [ref=e189] [cursor=pointer]:
                        - generic [ref=e190]:
                          - generic [ref=e191]: "05"
                          - generic [ref=e192]: Can I edit metadata values?
                        - img [ref=e194]
              - complementary [ref=e195]:
                - generic [ref=e196]:
                  - paragraph [ref=e197]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e198]
                - generic [ref=e199]:
                  - link "Image Compressor Compress images without losing quality" [ref=e200] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e201]: Image Compressor
                    - generic [ref=e202]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e203] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e204]: Image Converter
                    - generic [ref=e205]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e206] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e207]: Image Resizer
                    - generic [ref=e208]: Resize images for any platform
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e209] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e210]: Passport Photo Maker
                    - generic [ref=e211]: Create passport and ID photos
  - contentinfo [ref=e212]:
    - generic [ref=e213]:
      - generic [ref=e214]:
        - link "ToolBox Image — Home" [ref=e215] [cursor=pointer]:
          - /url: /
          - img [ref=e216]
          - generic [ref=e219]: ToolBox Image
        - paragraph [ref=e220]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e221]:
        - generic [ref=e222]:
          - heading "Tools" [level=4] [ref=e223]
          - list [ref=e224]:
            - listitem [ref=e225]:
              - link "Compressor" [ref=e226] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e227]:
              - link "Rotate Image" [ref=e228] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e229]:
              - link "Format Converter" [ref=e230] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e231]:
              - link "Image Resizer" [ref=e232] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e233]:
              - link "Image Cropper" [ref=e234] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e235]:
              - link "All Image Tools" [ref=e236] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e237]:
          - heading "Resources" [level=4] [ref=e238]
          - list [ref=e239]:
            - listitem [ref=e240]:
              - link "Blog" [ref=e241] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e242]:
              - link "FAQ" [ref=e243] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e244]:
          - heading "Company" [level=4] [ref=e245]
          - list [ref=e246]:
            - listitem [ref=e247]:
              - link "About" [ref=e248] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e249]:
              - link "Support" [ref=e250] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e251]:
              - link "Contact" [ref=e252] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e253]:
              - link "Privacy" [ref=e254] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e255]:
              - link "Terms" [ref=e256] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e257]:
      - paragraph [ref=e258]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e259]:
        - button "Select language" [ref=e261] [cursor=pointer]:
          - img [ref=e262]
          - generic [ref=e265]: EN
          - img [ref=e266]
        - paragraph [ref=e268]: All systems operational
  - region "Notifications"
```

# Test source

```ts
  378 | 
  379 |     const { suggestedName, buffer } = await captureDownload(
  380 |       page,
  381 |       page.locator('button[data-cropper-download-btn]')
  382 |     );
  383 |     expect(suggestedName).toMatch(/demo-before_cropped\.jpe?g$/i);
  384 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  385 |     expect(buffer.length).toBeGreaterThan(500);
  386 |   });
  387 | 
  388 |   test.describe('Image Watermark tool', () => {
  389 |     test('upload zone visible on load', async ({ page }) => {
  390 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  391 |       await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  392 |     });
  393 | 
  394 |     test('no console errors on load', async ({ page }) => {
  395 |       const errors = await collectErrors(page);
  396 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  397 |       expect(errors).toEqual([]);
  398 |     });
  399 | 
  400 |     test('uploads image, applies watermark, and downloads result', async ({ page }) => {
  401 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  402 |       await uploadViaInput(page, TEST_IMAGE);
  403 |       await waitForImgLoaded(page, '[data-wm-original-img]');
  404 | 
  405 |       const previewArea = page.locator('[data-wm-preview]');
  406 |       await expect(previewArea).not.toBeHidden({ timeout: 8000 });
  407 | 
  408 |       const applyBtn = page.locator('[data-wm-apply]');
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
> 478 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```