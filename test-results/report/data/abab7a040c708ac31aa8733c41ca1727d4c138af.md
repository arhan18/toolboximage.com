# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Metadata Viewer tool >> no console errors on load
- Location: e2e/tools.spec.ts:445:3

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
            - generic [ref=e81]:
              - navigation "Breadcrumb" [ref=e82]:
                - list [ref=e83]:
                  - listitem [ref=e84]:
                    - link "Home" [ref=e85] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e86]:
                    - text: /
                    - link "Image Tools" [ref=e87] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e88]: / Image Metadata Viewer
              - generic [ref=e89]:
                - heading "View and Remove EXIF Data Without Uploading — Strip GPS and Camera Metadata in Browser for Privacy" [level=2] [ref=e90]
                - paragraph [ref=e91]:
                  - text: ToolBox Image Metadata Viewer is a fast browser-based tool for viewing and removing
                  - strong [ref=e92]: EXIF metadata
                  - text: from your images. Whether you need to inspect camera settings, check GPS coordinates, or strip private data before sharing online, this free online metadata viewer handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e93]:
                  - text: Unlike online EXIF viewers that send your images to a remote server, ToolBox Image Metadata Viewer processes everything locally using the
                  - strong [ref=e94]: exifr
                  - text: library. Your images never leave your device, making it one of the most secure metadata inspection tools available online.
                - heading "What Metadata Can You View?" [level=3] [ref=e95]
                - paragraph [ref=e96]: "ToolBox Image Metadata Viewer extracts comprehensive metadata from JPEG and TIFF images. The tool organizes data into four easy-to-read sections:"
                - list [ref=e97]:
                  - listitem [ref=e98]:
                    - strong [ref=e99]: "Camera Info:"
                    - text: Camera make and model, focal length, aperture (f-stop), shutter speed, ISO sensitivity, date and time the photo was taken, and flash settings.
                  - listitem [ref=e100]:
                    - strong [ref=e101]: "GPS Location:"
                    - text: Latitude, longitude, and altitude coordinates embedded by GPS-enabled cameras and smartphones.
                  - listitem [ref=e102]:
                    - strong [ref=e103]: "File Info:"
                    - text: Image format (JPEG, TIFF, PNG, etc.) and exact file size.
                  - listitem [ref=e104]:
                    - strong [ref=e105]: "Image Details:"
                    - text: Image dimensions (width × height) and color space information.
                - heading "Why Use ToolBox Image Metadata Viewer?" [level=3] [ref=e106]
                - paragraph [ref=e107]: "Most online metadata viewers upload your files to a server, potentially exposing your private data. ToolBox Image Metadata Viewer is different:"
                - list [ref=e108]:
                  - listitem [ref=e109]:
                    - strong [ref=e110]: "100% local:"
                    - text: No uploads, no servers. All metadata processing happens in your browser using the exifr library.
                  - listitem [ref=e111]:
                    - strong [ref=e112]: "No File Size Limits:"
                    - text: Inspect images of any size — the only limit is your device's available memory.
                  - listitem [ref=e113]:
                    - strong [ref=e114]: "Strip Private Data:"
                    - text: Remove all EXIF metadata with one click. Perfect for privacy-conscious users who share photos online.
                  - listitem [ref=e115]:
                    - strong [ref=e116]: "Clean Downloads:"
                    - text: Download a metadata-free copy of your image in JPEG or PNG format.
                  - listitem [ref=e117]:
                    - strong [ref=e118]: "Free Forever:"
                    - text: No sign-up, no paywall, no credit card. Unlimited metadata viewing and stripping.
                - heading "How to View and Strip Image Metadata Online" [level=3] [ref=e119]
                - paragraph [ref=e120]: "Viewing and removing image metadata with ToolBox Image is quick and easy:"
                - list [ref=e121]:
                  - listitem [ref=e122]:
                    - strong [ref=e123]: Upload
                    - text: — Click the upload area or drag and drop an image file onto the page. JPEG and TIFF images contain the most comprehensive metadata.
                  - listitem [ref=e124]:
                    - strong [ref=e125]: View Automatically
                    - text: "— The tool instantly extracts and displays all available metadata in organized sections: Camera Info, GPS Location, File Info, and Image Details."
                  - listitem [ref=e126]:
                    - strong [ref=e127]: Review Camera Settings
                    - text: — Check the camera make, model, lens information, exposure settings, and other technical details captured by your camera.
                  - listitem [ref=e128]:
                    - strong [ref=e129]: Check GPS Coordinates
                    - text: — If your camera or smartphone embedded GPS data, view the exact latitude, longitude, and altitude where the photo was taken.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: Strip Metadata (Optional)
                    - text: — Click "Strip Metadata" to remove all EXIF data. This is recommended before sharing photos on social media or with clients.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: Download Clean Image
                    - text: — Download your metadata-free image. Your original file is never modified.
                - heading "Common Use Cases" [level=3] [ref=e134]
                - list [ref=e135]:
                  - listitem [ref=e136]:
                    - strong [ref=e137]: "Check camera settings after a shoot:"
                    - text: Review aperture, shutter speed, ISO, and focal length to understand how each photo was captured and improve your photography technique.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "Remove GPS data before sharing:"
                    - text: Many smartphones automatically embed GPS coordinates in photos. Strip this data before posting online to protect your privacy and location.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Verify image authenticity:"
                    - text: Check metadata to confirm when and with which device a photo was taken. Useful for verifying original content.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Prepare images for clients:"
                    - text: Strip all metadata from client deliverables to ensure clean, professional files without embedded camera or location information.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Reduce image file size:"
                    - text: Removing metadata can slightly reduce file size, especially for images with extensive embedded thumbnail and GPS data.
              - generic [ref=e146]:
                - generic [ref=e147]:
                  - paragraph [ref=e148]: Image Metadata Viewer
                  - heading "Frequently Asked Questions" [level=2] [ref=e149]
                - list [ref=e150]:
                  - listitem [ref=e151]:
                    - group [ref=e152]:
                      - generic "What is image metadata (EXIF)?" [ref=e153] [cursor=pointer]:
                        - generic [ref=e154]:
                          - generic [ref=e155]: "01"
                          - generic [ref=e156]: What is image metadata (EXIF)?
                        - img [ref=e158]
                  - listitem [ref=e159]:
                    - group [ref=e160]:
                      - generic "Why should I remove metadata from my photos?" [ref=e161] [cursor=pointer]:
                        - generic [ref=e162]:
                          - generic [ref=e163]: "02"
                          - generic [ref=e164]: Why should I remove metadata from my photos?
                        - img [ref=e166]
                  - listitem [ref=e167]:
                    - group [ref=e168]:
                      - generic "Does ToolBox Image Metadata Viewer upload my images to a server?" [ref=e169] [cursor=pointer]:
                        - generic [ref=e170]:
                          - generic [ref=e171]: "03"
                          - generic [ref=e172]: Does ToolBox Image Metadata Viewer upload my images to a server?
                        - img [ref=e174]
                  - listitem [ref=e175]:
                    - group [ref=e176]:
                      - generic "What image formats support metadata?" [ref=e177] [cursor=pointer]:
                        - generic [ref=e178]:
                          - generic [ref=e179]: "04"
                          - generic [ref=e180]: What image formats support metadata?
                        - img [ref=e182]
                  - listitem [ref=e183]:
                    - group [ref=e184]:
                      - generic "Can I edit metadata values?" [ref=e185] [cursor=pointer]:
                        - generic [ref=e186]:
                          - generic [ref=e187]: "05"
                          - generic [ref=e188]: Can I edit metadata values?
                        - img [ref=e190]
              - complementary [ref=e191]:
                - generic [ref=e192]:
                  - paragraph [ref=e193]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e194]
                - generic [ref=e195]:
                  - link "Image Compressor Compress images without losing quality" [ref=e196] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e197]: Image Compressor
                    - generic [ref=e198]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e199] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e200]: Image Converter
                    - generic [ref=e201]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e202] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e203]: Image Resizer
                    - generic [ref=e204]: Resize images for any platform
                  - link "Passport Photo Maker Create passport and ID photos" [ref=e205] [cursor=pointer]:
                    - /url: /tools/passport/
                    - strong [ref=e206]: Passport Photo Maker
                    - generic [ref=e207]: Create passport and ID photos
  - contentinfo [ref=e208]:
    - generic [ref=e209]:
      - generic [ref=e210]:
        - link "ToolBox Image — Home" [ref=e211] [cursor=pointer]:
          - /url: /
          - img [ref=e212]
          - generic [ref=e215]: ToolBox Image
        - paragraph [ref=e216]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e217]:
        - generic [ref=e218]:
          - heading "Tools" [level=4] [ref=e219]
          - list [ref=e220]:
            - listitem [ref=e221]:
              - link "Compressor" [ref=e222] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e223]:
              - link "Rotate Image" [ref=e224] [cursor=pointer]:
                - /url: /tools/rotator/
            - listitem [ref=e225]:
              - link "Format Converter" [ref=e226] [cursor=pointer]:
                - /url: /tools/converter/
            - listitem [ref=e227]:
              - link "Image Resizer" [ref=e228] [cursor=pointer]:
                - /url: /tools/resizer/
            - listitem [ref=e229]:
              - link "Image Cropper" [ref=e230] [cursor=pointer]:
                - /url: /tools/cropper/
            - listitem [ref=e231]:
              - link "All Image Tools" [ref=e232] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e233]:
          - heading "Resources" [level=4] [ref=e234]
          - list [ref=e235]:
            - listitem [ref=e236]:
              - link "Blog" [ref=e237] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e238]:
              - link "FAQ" [ref=e239] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e240]:
          - heading "Company" [level=4] [ref=e241]
          - list [ref=e242]:
            - listitem [ref=e243]:
              - link "About" [ref=e244] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e245]:
              - link "Support" [ref=e246] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e247]:
              - link "Contact" [ref=e248] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e249]:
              - link "Privacy" [ref=e250] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e251]:
              - link "Terms" [ref=e252] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e253]:
      - paragraph [ref=e254]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e255]:
        - button "Select language" [ref=e257] [cursor=pointer]:
          - img [ref=e258]
          - generic [ref=e261]: EN
          - img [ref=e262]
        - paragraph [ref=e264]: All systems operational
  - region "Notifications"
```

# Test source

```ts
  348 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  349 |   });
  350 | 
  351 |   test('no console errors on load', async ({ page }) => {
  352 |     const errors = await collectErrors(page);
  353 |     await page.goto('/tools/cropper/', { waitUntil: 'load' });
  354 |     expect(errors).toEqual([]);
  355 |   });
  356 | 
  357 |   test('uploads image, applies crop, and downloads valid result', async ({ page }) => {
  358 |     await page.goto('/tools/cropper/', { waitUntil: 'load' });
  359 |     await uploadViaInput(page, TEST_IMAGE);
  360 |     await waitForImgLoaded(page, '[data-cropper-image]');
  361 | 
  362 |     const cropArea = page.locator('[data-cropper-preview]');
  363 |     await expect(cropArea).not.toBeHidden({ timeout: 8000 });
  364 | 
  365 |     const cropWindow = page.locator('[data-cropper-window]');
  366 |     await expect(cropWindow).toBeVisible({ timeout: 5000 });
  367 | 
  368 |     const applyBtn = page.locator('[data-cropper-apply]');
  369 |     await expect(applyBtn).toBeVisible();
  370 | 
  371 |     await applyBtn.click();
  372 | 
  373 |     const resultArea = page.locator('section[data-cropper-result]');
  374 |     await expect(resultArea).not.toBeHidden({ timeout: 8000 });
  375 | 
  376 |     const downloadSection = page.locator('section[data-cropper-download]');
  377 |     await expect(downloadSection).not.toBeHidden({ timeout: 5000 });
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
> 448 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```