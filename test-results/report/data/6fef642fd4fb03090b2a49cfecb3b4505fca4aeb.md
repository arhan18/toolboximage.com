# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Flipper tool >> downloads flipped image
- Location: e2e/tools.spec.ts:1459:3

# Error details

```
Error: expect(locator).not.toBeHidden() failed

Locator:  locator('[data-flip-download]')
Expected: not hidden
Received: hidden
Timeout:  10000ms

Call log:
  - Expect "not toBeHidden" with timeout 10000ms
  - waiting for locator('[data-flip-download]')
    23 × locator resolved to <section hidden="" class="flip-download" data-flip-download="" data-astro-cid-yrlrgigr="">…</section>
       - unexpected value "hidden"

```

```yaml
- link "Skip to content":
  - /url: "#main"
- banner:
  - navigation "Main navigation":
    - link "ToolBox Image — Home":
      - /url: /
      - text: ToolBox Image
    - button "Tools"
    - link "Blog":
      - /url: /blog/
    - link "FAQ":
      - /url: /faq/
    - link "About":
      - /url: /about/
    - button "Select language": EN
    - link "Contact":
      - /url: /contact/
    - button "Switch to light mode": Light Dark
- main:
  - article:
    - navigation "Breadcrumb":
      - list:
        - listitem:
          - link "Tools":
            - /url: /
        - listitem:
          - link "All Image Tools":
            - /url: /image-tools
        - listitem: Image Flipper
    - text: Live Live
    - heading "Image Flipper" [level=1]
    - paragraph: Mirror images horizontally, vertically, or both axes at once. Useful for correcting selfie mirrors or creating symmetrical compositions.
    - main:
      - article:
        - region "Drop images anywhere on this page, or click to browse":
          - button "Drop images anywhere on this page, or click to browse":
            - paragraph: Drop images anywhere on this page, or click to browse
            - paragraph:
              - button "Browse Files"
              - text: ·
              - button "Paste from Clipboard"
            - paragraph: JPEG, PNG, WEBP, AVIF, GIF
        - figure "Original":
          - text: Original
          - img "Original"
          - paragraph: 1200 × 800 · 124.8 KB
        - figure "Preview":
          - text: Preview
          - img "Preview"
          - paragraph: 1200 × 800 · 124.8 KB
        - region "Settings":
          - heading "Settings" [level=2]
          - group "Flip Controls":
            - text: Flip Controls
            - button "Flip Horizontal":
              - img
              - text: Flip Horizontal
            - button "Flip Vertical":
              - img
              - text: Flip Vertical
          - paragraph
        - navigation "Breadcrumb":
          - list:
            - listitem:
              - link "Home":
                - /url: /
            - listitem:
              - text: /
              - link "Image Tools":
                - /url: /image-tools/
            - listitem: / Image Flipper
        - heading "Image Flipper — Flip Images Horizontally or Vertically Online Free" [level=2]
        - paragraph:
          - text: ToolBox Image
          - strong: Image Flipper
          - text: is a free online tool that lets you
          - strong: flip images horizontally or vertically
          - text: directly in your browser. Mirror selfies left-to-right, turn photos upside down, or apply both flips for a 180° rotation effect. No uploads, no sign-up, no watermarks — all processing happens locally on your device using the Canvas API.
        - paragraph: Unlike desktop software like Photoshop or GIMP that require installation and have a steep learning curve, ToolBox Image Flipper provides one-click horizontal and vertical flip controls with instant preview. Use it to fix mirrored front-camera selfies, create reflection effects for creative projects, correct upside-down scans, or prepare images for iron-on transfers. The tool preserves 100% of the original image quality since flipping is a lossless pixel operation.
        - heading "Why Use This Free Online Image Flipper?" [level=3]
        - list:
          - listitem:
            - strong: "No installation:"
            - text: Works in any modern browser — Chrome, Firefox, Safari, and Edge. No downloads, no setup.
          - listitem:
            - strong: "100% private:"
            - text: All flipping happens locally on your device. Your images are never uploaded to a server.
          - listitem:
            - strong: "Lossless quality:"
            - text: Flipping is a lossless operation — the flipped image retains full sharpness, color, and detail.
          - listitem:
            - strong: "Instant preview:"
            - text: See the result immediately as you toggle between horizontal, vertical, or both flip directions.
          - listitem:
            - strong: "Export as PNG:"
            - text: Download as high-quality PNG with transparency preserved for logos and graphics.
        - heading "How to Flip an Image Online" [level=3]
        - list:
          - listitem:
            - strong: Upload your image
            - text: — Drag and drop or click to select a JPEG, PNG, WebP, AVIF, GIF, or BMP file.
          - listitem:
            - strong: Click Flip Horizontal
            - text: — Mirror the image left-to-right to correct selfies or create a reflection effect.
          - listitem:
            - strong: Click Flip Vertical
            - text: — Turn the image upside down for creative compositions or water reflection effects.
          - listitem:
            - strong: Toggle both
            - text: — Apply horizontal and vertical flips together for a combined 180° mirror effect.
          - listitem:
            - strong: Download your result
            - text: — Preview the flipped image and download as PNG with full quality preservation.
        - heading "Common Use Cases for Image Flipping" [level=3]
        - list:
          - listitem:
            - strong: "Fix mirrored selfies:"
            - text: Front-facing cameras often save the mirrored preview. A horizontal flip corrects the image to how others see you.
          - listitem:
            - strong: "Create reflection effects:"
            - text: Flip an image vertically and combine with the original in a photo editor to create realistic water reflections.
          - listitem:
            - strong: "Correct upside-down scans:"
            - text: Scanned documents and photos sometimes load in the wrong orientation — a vertical flip fixes them instantly.
          - listitem:
            - strong: "Iron-on transfers:"
            - text: Heat transfer designs need to be horizontally flipped before printing so the text reads correctly when applied.
          - listitem:
            - strong: "Design symmetry:"
            - text: Create symmetrical compositions by flipping and aligning mirrored versions of the same image.
          - listitem:
            - strong: "Adjust photo direction:"
            - text: Make a person or object face the opposite direction in a layout for better visual flow.
        - heading "Related Tools" [level=3]
        - navigation:
          - link "Rotate Image":
            - /url: /tools/rotator/
          - link "Image Cropper":
            - /url: /tools/cropper/
          - link "Image Resizer":
            - /url: /tools/resizer/
          - link "Image Converter":
            - /url: /tools/converter/
          - link "How to Flip Images Online — Full Guide":
            - /url: /blog/how-to-flip-images-online/
        - paragraph: Image Flipper
        - heading "Frequently Asked Questions" [level=2]
        - list:
          - listitem:
            - group: How do I flip an image online for free?
          - listitem:
            - group: What is the difference between horizontal and vertical flip?
          - listitem:
            - group: Does flipping an image reduce quality?
          - listitem:
            - group: What image formats are supported for flipping?
          - listitem:
            - group: Is my image uploaded to a server during flipping?
          - listitem:
            - group: Why would I need to flip an image?
        - complementary:
          - paragraph: Related Tools
          - heading "More Image Tools" [level=2]
          - link "Rotate Image Rotate and flip images":
            - /url: /tools/rotator/
            - strong: Rotate Image
            - text: Rotate and flip images
          - link "Image Cropper Crop images with preset ratios":
            - /url: /tools/cropper/
            - strong: Image Cropper
            - text: Crop images with preset ratios
          - link "Image Resizer Resize images for any platform":
            - /url: /tools/resizer/
            - strong: Image Resizer
            - text: Resize images for any platform
          - link "Image Converter Convert between image formats":
            - /url: /tools/converter/
            - strong: Image Converter
            - text: Convert between image formats
- contentinfo:
  - link "ToolBox Image — Home":
    - /url: /
    - text: ToolBox Image
  - paragraph: Fast, private image tools that run entirely in your browser. No uploads. No tracking. No compromises.
  - heading "Tools" [level=4]
  - list:
    - listitem:
      - link "Compressor":
        - /url: /compressor/
    - listitem:
      - link "Rotate Image":
        - /url: /rotator/
    - listitem:
      - link "Format Converter":
        - /url: /converter/
    - listitem:
      - link "Image Resizer":
        - /url: /resizer/
    - listitem:
      - link "Image Cropper":
        - /url: /cropper/
    - listitem:
      - link "All Image Tools":
        - /url: /image-tools/
  - heading "Resources" [level=4]
  - list:
    - listitem:
      - link "Blog":
        - /url: /blog/
    - listitem:
      - link "FAQ":
        - /url: /faq/
  - heading "Company" [level=4]
  - list:
    - listitem:
      - link "About":
        - /url: /about/
    - listitem:
      - link "Support":
        - /url: /support/
    - listitem:
      - link "Contact":
        - /url: /contact/
    - listitem:
      - link "Privacy":
        - /url: /legal/privacy/
    - listitem:
      - link "Terms":
        - /url: /legal/terms/
  - paragraph: © 2026 ToolBox Image. All rights reserved.
  - button "Select language": EN
  - paragraph: All systems operational
- region "Notifications"
```

# Test source

```ts
  1362 |   test('upload zone is visible', async ({ page }) => {
  1363 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1364 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1365 |   });
  1366 | 
  1367 |   test('no console errors on load', async ({ page }) => {
  1368 |     const errors = await collectErrors(page);
  1369 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1370 |     expect(errors).toEqual([]);
  1371 |   });
  1372 | 
  1373 |   test('uploads image and shows preview', async ({ page }) => {
  1374 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1375 |     await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
  1376 |     await expect(page.locator('[data-sharpen-preview]')).not.toBeHidden({ timeout: 10000 });
  1377 |   });
  1378 | 
  1379 |   test('strength slider is functional', async ({ page }) => {
  1380 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1381 |     await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
  1382 |     const slider = page.locator('[data-sharpen-strength]');
  1383 |     await expect(slider).toBeVisible({ timeout: 10000 });
  1384 |     await expect(slider).toHaveValue('50');
  1385 |     const valDisplay = page.locator('[data-sharpen-strength-val]');
  1386 |     await expect(valDisplay).toHaveText('50%');
  1387 |     await slider.fill('75');
  1388 |     await expect(valDisplay).toHaveText('75%');
  1389 |   });
  1390 | 
  1391 |   test('downloads sharpened image', async ({ page }) => {
  1392 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1393 |     await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
  1394 |     await expect(page.locator('[data-sharpen-download]')).not.toBeHidden({ timeout: 10000 });
  1395 |     const { suggestedName, buffer } = await captureDownload(
  1396 |       page,
  1397 |       page.locator('[data-sharpen-download-btn]')
  1398 |     );
  1399 |     expect(suggestedName).toMatch(/demo-before_sharpened\..+$/i);
  1400 |     expect(buffer.length).toBeGreaterThan(500);
  1401 |   });
  1402 | });
  1403 | 
  1404 | test.describe('Image Flipper tool', () => {
  1405 |   test('upload zone is visible', async ({ page }) => {
  1406 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1407 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1408 |   });
  1409 | 
  1410 |   test('no console errors on load', async ({ page }) => {
  1411 |     const errors = await collectErrors(page);
  1412 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1413 |     expect(errors).toEqual([]);
  1414 |   });
  1415 | 
  1416 |   test('uploads image and shows preview', async ({ page }) => {
  1417 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1418 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1419 |     await expect(page.locator('[data-flip-preview]')).not.toBeHidden({ timeout: 10000 });
  1420 |   });
  1421 | 
  1422 |   test('Flip Horizontal button toggles active state', async ({ page }) => {
  1423 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1424 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1425 |     const flipHBtn = page.locator('[data-flip-h]');
  1426 |     await expect(flipHBtn).toBeVisible({ timeout: 10000 });
  1427 |     await expect(flipHBtn).toHaveAttribute('data-active', 'false');
  1428 |     await flipHBtn.click();
  1429 |     await expect(flipHBtn).toHaveAttribute('data-active', 'true');
  1430 |     await flipHBtn.click();
  1431 |     await expect(flipHBtn).toHaveAttribute('data-active', 'false');
  1432 |   });
  1433 | 
  1434 |   test('Flip Vertical button toggles active state', async ({ page }) => {
  1435 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1436 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1437 |     const flipVBtn = page.locator('[data-flip-v]');
  1438 |     await expect(flipVBtn).toBeVisible({ timeout: 10000 });
  1439 |     await expect(flipVBtn).toHaveAttribute('data-active', 'false');
  1440 |     await flipVBtn.click();
  1441 |     await expect(flipVBtn).toHaveAttribute('data-active', 'true');
  1442 |     await flipVBtn.click();
  1443 |     await expect(flipVBtn).toHaveAttribute('data-active', 'false');
  1444 |   });
  1445 | 
  1446 |   test('both flip buttons work independently', async ({ page }) => {
  1447 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1448 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1449 |     const flipHBtn = page.locator('[data-flip-h]');
  1450 |     const flipVBtn = page.locator('[data-flip-v]');
  1451 |     await flipHBtn.click();
  1452 |     await expect(flipHBtn).toHaveAttribute('data-active', 'true');
  1453 |     await expect(flipVBtn).toHaveAttribute('data-active', 'false');
  1454 |     await flipVBtn.click();
  1455 |     await expect(flipHBtn).toHaveAttribute('data-active', 'true');
  1456 |     await expect(flipVBtn).toHaveAttribute('data-active', 'true');
  1457 |   });
  1458 | 
  1459 |   test('downloads flipped image', async ({ page }) => {
  1460 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1461 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
> 1462 |     await expect(page.locator('[data-flip-download]')).not.toBeHidden({ timeout: 10000 });
       |                                                            ^ Error: expect(locator).not.toBeHidden() failed
  1463 |     const { suggestedName, buffer } = await captureDownload(
  1464 |       page,
  1465 |       page.locator('[data-flip-download-btn]')
  1466 |     );
  1467 |     expect(suggestedName).toMatch(/demo-before_flipped\..+$/i);
  1468 |     expect(buffer.length).toBeGreaterThan(500);
  1469 |   });
  1470 | });
  1471 | 
  1472 | test.describe('Color Correction Tool', () => {
  1473 |   test('upload zone is visible', async ({ page }) => {
  1474 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1475 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1476 |   });
  1477 | 
  1478 |   test('no console errors on load', async ({ page }) => {
  1479 |     const errors = await collectErrors(page);
  1480 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1481 |     expect(errors).toEqual([]);
  1482 |   });
  1483 | 
  1484 |   test('uploads image and shows preview', async ({ page }) => {
  1485 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1486 |     await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
  1487 |     await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });
  1488 |   });
  1489 | 
  1490 |   test('sliders adjust and result updates', async ({ page }) => {
  1491 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1492 |     await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
  1493 |     await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });
  1494 | 
  1495 |     const brightnessSlider = page.locator('[data-cc-brightness]');
  1496 |     const contrastSlider = page.locator('[data-cc-contrast]');
  1497 |     const saturationSlider = page.locator('[data-cc-saturation]');
  1498 |     const exposureSlider = page.locator('[data-cc-exposure]');
  1499 | 
  1500 |     await expect(brightnessSlider).toBeVisible();
  1501 |     await expect(contrastSlider).toBeVisible();
  1502 |     await expect(saturationSlider).toBeVisible();
  1503 |     await expect(exposureSlider).toBeVisible();
  1504 | 
  1505 |     await brightnessSlider.fill('50');
  1506 |     await expect(page.locator('[data-cc-brightness-val]')).toHaveText('+50', { timeout: 5000 });
  1507 |   });
  1508 | 
  1509 |   test('downloads corrected image', async ({ page }) => {
  1510 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1511 |     await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
  1512 |     await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });
  1513 |     // Adjust a slider so download section appears
  1514 |     await page.locator('[data-cc-brightness]').fill('10');
  1515 |     await page.waitForTimeout(500);
  1516 |     await expect(page.locator('[data-cc-download-btn]')).toBeVisible({ timeout: 10000 });
  1517 |     const { suggestedName, buffer } = await captureDownload(
  1518 |       page,
  1519 |       page.locator('[data-cc-download-btn]')
  1520 |     );
  1521 |     expect(suggestedName).toMatch(/demo-before_adjusted\..+$/i);
  1522 |     expect(buffer.length).toBeGreaterThan(500);
  1523 |   });
  1524 | });
  1525 | 
  1526 | test.describe('Blur Image Tool', () => {
  1527 |   test('upload zone is visible', async ({ page }) => {
  1528 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1529 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1530 |   });
  1531 | 
  1532 |   test('no console errors on load', async ({ page }) => {
  1533 |     const errors = await collectErrors(page);
  1534 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1535 |     expect(errors).toEqual([]);
  1536 |   });
  1537 | 
  1538 |   test('uploads image and shows preview', async ({ page }) => {
  1539 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1540 |     await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
  1541 |     await expect(page.locator('[data-blur-preview]')).not.toBeHidden({ timeout: 10000 });
  1542 |   });
  1543 | 
  1544 |   test('slider adjusts and value display updates', async ({ page }) => {
  1545 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1546 |     await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
  1547 |     await expect(page.locator('[data-blur-preview]')).not.toBeHidden({ timeout: 10000 });
  1548 | 
  1549 |     const slider = page.locator('[data-blur-strength]');
  1550 |     await expect(slider).toBeVisible();
  1551 |     await slider.fill('60');
  1552 |     await expect(page.locator('[data-blur-strength-val]')).toHaveText('60px');
  1553 |   });
  1554 | 
  1555 |   test('downloads blurred image', async ({ page }) => {
  1556 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1557 |     await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
  1558 |     await page.waitForTimeout(2000);
  1559 |     await page.locator('[data-blur-strength]').fill('10');
  1560 |     await page.waitForTimeout(1000);
  1561 |     await expect(page.locator('[data-blur-download-btn]')).toBeVisible({ timeout: 15000 });
  1562 |     const { suggestedName, buffer } = await captureDownload(
```