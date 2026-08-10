# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Blur Image Tool >> no console errors on load
- Location: e2e/tools.spec.ts:1533:3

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
              - generic [ref=e57]: Blur Image
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Blur Image" [level=1] [ref=e63]
          - paragraph [ref=e64]: Blur any image with a simple strength slider. Uses real-time canvas Gaussian blur to soften details, hide sensitive information, or create artistic effects. Perfect for blurring faces, license plates, backgrounds, and private data. All processing happens locally — no uploads.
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
                - generic [ref=e85]:
                  - generic [ref=e86]: Blur
                  - generic [ref=e87]:
                    - slider "Blur 30px" [ref=e88]: "30"
                    - generic [ref=e89]: 30px
            - generic [ref=e91]:
              - navigation "Breadcrumb" [ref=e92]:
                - list [ref=e93]:
                  - listitem [ref=e94]:
                    - link "Home" [ref=e95] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e96]:
                    - text: /
                    - link "Image Tools" [ref=e97] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e98]: / Blur Image
              - generic [ref=e99]:
                - heading "Blur Faces and Private Info in Photos Without Uploading — Browser-Based Privacy Blur Tool" [level=2] [ref=e100]
                - paragraph [ref=e101]:
                  - text: ToolBox Image
                  - strong [ref=e102]: Blur Image
                  - text: is a free online tool to
                  - strong [ref=e103]: blur photos with adjustable strength
                  - text: directly in your browser. Protect privacy by blurring faces, license plates, phone numbers, email addresses, and other sensitive information before sharing images online. All processing runs locally on your device — your photos never leave your computer.
                - paragraph [ref=e104]: Unlike desktop editing software that requires installation or online tools that upload your images to servers, ToolBox Image Blur uses a three-pass box blur algorithm processed entirely in your browser via the Canvas API. Adjust the blur radius from subtle softening to heavy privacy-grade blur with a single slider and see results update in real time. Before and after preview lets you compare the original with the blurred version side by side before downloading.
                - heading "Why Use This Free Online Image Blur Tool?" [level=3] [ref=e105]
                - list [ref=e106]:
                  - listitem [ref=e107]:
                    - strong [ref=e108]: "Private processing:"
                    - text: Blur faces, license plates, names, addresses, and sensitive information before posting screenshots or photos online. No server uploads — your images stay on your device.
                  - listitem [ref=e109]:
                    - strong [ref=e110]: "Adjustable strength:"
                    - text: Single slider from 0 to 100 controls the blur radius. Light blur for subtle background softening, heavy blur for complete privacy protection.
                  - listitem [ref=e111]:
                    - strong [ref=e112]: "Real-time preview:"
                    - text: See the blur effect update instantly as you move the slider. Compare original vs blurred side by side.
                  - listitem [ref=e113]:
                    - strong [ref=e114]: "100% free:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image blurring.
                  - listitem [ref=e115]:
                    - strong [ref=e116]: "Export as PNG:"
                    - text: Download your blurred image as high-quality PNG preserving dimensions and color.
                - heading "How to Blur an Image Online" [level=3] [ref=e117]
                - list [ref=e118]:
                  - listitem [ref=e119]:
                    - strong [ref=e120]: Upload
                    - text: — Click the upload area or drag and drop your image. Supports JPG, PNG, WebP, AVIF, and GIF.
                  - listitem [ref=e121]:
                    - strong [ref=e122]: Adjust blur strength
                    - text: — Move the blur slider (0-100) to control the blur radius. Higher values produce a stronger blur effect.
                  - listitem [ref=e123]:
                    - strong [ref=e124]: Preview
                    - text: — See the result update in real time. The left side shows the original, the right side shows the blurred version.
                  - listitem [ref=e125]:
                    - strong [ref=e126]: Download
                    - text: — Download the blurred image as PNG with full quality preservation.
                - heading "Common Use Cases for Image Blur" [level=3] [ref=e127]
                - list [ref=e128]:
                  - listitem [ref=e129]:
                    - strong [ref=e130]: "Privacy protection:"
                    - text: Blur faces of bystanders in group photos before sharing on social media. Hide license plates when posting car photos.
                  - listitem [ref=e131]:
                    - strong [ref=e132]: "Screenshot redaction:"
                    - text: Blur email addresses, phone numbers, credit card numbers, and other personal information in screenshots before sharing with support teams or posting in public forums.
                  - listitem [ref=e133]:
                    - strong [ref=e134]: "Document censoring:"
                    - text: Redact sensitive fields in scanned documents, invoices, or contracts — blur specific sections to hide confidential data while keeping the rest legible.
                  - listitem [ref=e135]:
                    - strong [ref=e136]: "Background blur:"
                    - text: Apply a light blur to backgrounds in product photos or portraits to simulate depth-of-field and make the subject stand out.
                  - listitem [ref=e137]:
                    - strong [ref=e138]: "Artistic effects:"
                    - text: Create soft-focus or dreamy effects for creative photography projects, social media posts, and digital art.
                  - listitem [ref=e139]:
                    - strong [ref=e140]: "Social media safety:"
                    - text: Blur identifiable information in screenshots before posting on Twitter, Reddit, or Facebook to protect your privacy and comply with community guidelines.
                - heading "Related Tools" [level=3] [ref=e141]
                - navigation [ref=e142]:
                  - link "Image Sharpen" [ref=e143] [cursor=pointer]:
                    - /url: /tools/sharpen/
                  - link "Image Denoiser" [ref=e144] [cursor=pointer]:
                    - /url: /tools/denoiser/
                  - link "Image Converter" [ref=e145] [cursor=pointer]:
                    - /url: /tools/converter/
                  - link "Image Resizer" [ref=e146] [cursor=pointer]:
                    - /url: /tools/resizer/
                  - link "Color Correction" [ref=e147] [cursor=pointer]:
                    - /url: /tools/color-correction/
                  - link "How to Blur Image Online Free — Privacy Guide" [ref=e148] [cursor=pointer]:
                    - /url: /blog/how-to-blur-image-online-free/
              - generic [ref=e149]:
                - generic [ref=e150]:
                  - paragraph [ref=e151]: Blur Image
                  - heading "Frequently Asked Questions" [level=2] [ref=e152]
                - list [ref=e153]:
                  - listitem [ref=e154]:
                    - group [ref=e155]:
                      - generic "How do I blur an image online for free?" [ref=e156] [cursor=pointer]:
                        - generic [ref=e157]:
                          - generic [ref=e158]: "01"
                          - generic [ref=e159]: How do I blur an image online for free?
                        - img [ref=e161]
                  - listitem [ref=e162]:
                    - group [ref=e163]:
                      - generic "What is the difference between blur and pixelation?" [ref=e164] [cursor=pointer]:
                        - generic [ref=e165]:
                          - generic [ref=e166]: "02"
                          - generic [ref=e167]: What is the difference between blur and pixelation?
                        - img [ref=e169]
                  - listitem [ref=e170]:
                    - group [ref=e171]:
                      - generic "Can I blur just part of an image, like a face or license plate?" [ref=e172] [cursor=pointer]:
                        - generic [ref=e173]:
                          - generic [ref=e174]: "03"
                          - generic [ref=e175]: Can I blur just part of an image, like a face or license plate?
                        - img [ref=e177]
                  - listitem [ref=e178]:
                    - group [ref=e179]:
                      - generic "What image formats are supported for blurring?" [ref=e180] [cursor=pointer]:
                        - generic [ref=e181]:
                          - generic [ref=e182]: "04"
                          - generic [ref=e183]: What image formats are supported for blurring?
                        - img [ref=e185]
                  - listitem [ref=e186]:
                    - group [ref=e187]:
                      - generic "Does blurring reduce image quality?" [ref=e188] [cursor=pointer]:
                        - generic [ref=e189]:
                          - generic [ref=e190]: "05"
                          - generic [ref=e191]: Does blurring reduce image quality?
                        - img [ref=e193]
                  - listitem [ref=e194]:
                    - group [ref=e195]:
                      - generic "Is my image uploaded to a server during blurring?" [ref=e196] [cursor=pointer]:
                        - generic [ref=e197]:
                          - generic [ref=e198]: "06"
                          - generic [ref=e199]: Is my image uploaded to a server during blurring?
                        - img [ref=e201]
                  - listitem [ref=e202]:
                    - group [ref=e203]:
                      - generic "How strong should I set the blur for privacy protection?" [ref=e204] [cursor=pointer]:
                        - generic [ref=e205]:
                          - generic [ref=e206]: "07"
                          - generic [ref=e207]: How strong should I set the blur for privacy protection?
                        - img [ref=e209]
                  - listitem [ref=e210]:
                    - group [ref=e211]:
                      - generic "Can I use this tool to blur screenshots for social media?" [ref=e212] [cursor=pointer]:
                        - generic [ref=e213]:
                          - generic [ref=e214]: "08"
                          - generic [ref=e215]: Can I use this tool to blur screenshots for social media?
                        - img [ref=e217]
              - complementary [ref=e218]:
                - generic [ref=e219]:
                  - paragraph [ref=e220]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e221]
                - generic [ref=e222]:
                  - link "Image Compressor Compress images without losing quality" [ref=e223] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e224]: Image Compressor
                    - generic [ref=e225]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e226] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e227]: Image Converter
                    - generic [ref=e228]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e229] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e230]: Image Resizer
                    - generic [ref=e231]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e232] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e233]: Image Cropper
                    - generic [ref=e234]: Crop images with preset ratios
  - contentinfo [ref=e235]:
    - generic [ref=e236]:
      - generic [ref=e237]:
        - link "ToolBox Image — Home" [ref=e238] [cursor=pointer]:
          - /url: /
          - img [ref=e239]
          - generic [ref=e242]: ToolBox Image
        - paragraph [ref=e243]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e244]:
        - generic [ref=e245]:
          - heading "Tools" [level=4] [ref=e246]
          - list [ref=e247]:
            - listitem [ref=e248]:
              - link "Compressor" [ref=e249] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e250]:
              - link "Rotate Image" [ref=e251] [cursor=pointer]:
                - /url: /tools/rotator/
            - listitem [ref=e252]:
              - link "Format Converter" [ref=e253] [cursor=pointer]:
                - /url: /tools/converter/
            - listitem [ref=e254]:
              - link "Image Resizer" [ref=e255] [cursor=pointer]:
                - /url: /tools/resizer/
            - listitem [ref=e256]:
              - link "Image Cropper" [ref=e257] [cursor=pointer]:
                - /url: /tools/cropper/
            - listitem [ref=e258]:
              - link "All Image Tools" [ref=e259] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e260]:
          - heading "Resources" [level=4] [ref=e261]
          - list [ref=e262]:
            - listitem [ref=e263]:
              - link "Blog" [ref=e264] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e265]:
              - link "FAQ" [ref=e266] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e267]:
          - heading "Company" [level=4] [ref=e268]
          - list [ref=e269]:
            - listitem [ref=e270]:
              - link "About" [ref=e271] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e272]:
              - link "Support" [ref=e273] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e274]:
              - link "Contact" [ref=e275] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e276]:
              - link "Privacy" [ref=e277] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e278]:
              - link "Terms" [ref=e279] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e280]:
      - paragraph [ref=e281]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e282]:
        - button "Select language" [ref=e284] [cursor=pointer]:
          - img [ref=e285]
          - generic [ref=e288]: EN
          - img [ref=e289]
        - paragraph [ref=e291]: All systems operational
  - region "Notifications"
```

# Test source

```ts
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
  1462 |     await page.locator('[data-flip-h]').click();
  1463 |     await expect(page.locator('[data-flip-download]')).not.toBeHidden({ timeout: 10000 });
  1464 |     const { suggestedName, buffer } = await captureDownload(
  1465 |       page,
  1466 |       page.locator('[data-flip-download-btn]')
  1467 |     );
  1468 |     expect(suggestedName).toMatch(/demo-before_flipped\..+$/i);
  1469 |     expect(buffer.length).toBeGreaterThan(500);
  1470 |   });
  1471 | });
  1472 | 
  1473 | test.describe('Color Correction Tool', () => {
  1474 |   test('upload zone is visible', async ({ page }) => {
  1475 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1476 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1477 |   });
  1478 | 
  1479 |   test('no console errors on load', async ({ page }) => {
  1480 |     const errors = await collectErrors(page);
  1481 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1482 |     expect(errors).toEqual([]);
  1483 |   });
  1484 | 
  1485 |   test('uploads image and shows preview', async ({ page }) => {
  1486 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1487 |     await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
  1488 |     await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });
  1489 |   });
  1490 | 
  1491 |   test('sliders adjust and result updates', async ({ page }) => {
  1492 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1493 |     await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
  1494 |     await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });
  1495 | 
  1496 |     const brightnessSlider = page.locator('[data-cc-brightness]');
  1497 |     const contrastSlider = page.locator('[data-cc-contrast]');
  1498 |     const saturationSlider = page.locator('[data-cc-saturation]');
  1499 |     const exposureSlider = page.locator('[data-cc-exposure]');
  1500 | 
  1501 |     await expect(brightnessSlider).toBeVisible();
  1502 |     await expect(contrastSlider).toBeVisible();
  1503 |     await expect(saturationSlider).toBeVisible();
  1504 |     await expect(exposureSlider).toBeVisible();
  1505 | 
  1506 |     await brightnessSlider.fill('50');
  1507 |     await expect(page.locator('[data-cc-brightness-val]')).toHaveText('+50', { timeout: 5000 });
  1508 |   });
  1509 | 
  1510 |   test('downloads corrected image', async ({ page }) => {
  1511 |     await page.goto('/tools/color-correction/', { waitUntil: 'load' });
  1512 |     await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
  1513 |     await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });
  1514 |     // Adjust a slider so download section appears
  1515 |     await page.locator('[data-cc-brightness]').fill('10');
  1516 |     await page.waitForTimeout(500);
  1517 |     await expect(page.locator('[data-cc-download-btn]')).toBeVisible({ timeout: 10000 });
  1518 |     const { suggestedName, buffer } = await captureDownload(
  1519 |       page,
  1520 |       page.locator('[data-cc-download-btn]')
  1521 |     );
  1522 |     expect(suggestedName).toMatch(/demo-before_adjusted\..+$/i);
  1523 |     expect(buffer.length).toBeGreaterThan(500);
  1524 |   });
  1525 | });
  1526 | 
  1527 | test.describe('Blur Image Tool', () => {
  1528 |   test('upload zone is visible', async ({ page }) => {
  1529 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1530 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1531 |   });
  1532 | 
  1533 |   test('no console errors on load', async ({ page }) => {
  1534 |     const errors = await collectErrors(page);
  1535 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
> 1536 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
  1537 |   });
  1538 | 
  1539 |   test('uploads image and shows preview', async ({ page }) => {
  1540 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1541 |     await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
  1542 |     await expect(page.locator('[data-blur-preview]')).not.toBeHidden({ timeout: 10000 });
  1543 |   });
  1544 | 
  1545 |   test('slider adjusts and value display updates', async ({ page }) => {
  1546 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1547 |     await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
  1548 |     await expect(page.locator('[data-blur-preview]')).not.toBeHidden({ timeout: 10000 });
  1549 | 
  1550 |     const slider = page.locator('[data-blur-strength]');
  1551 |     await expect(slider).toBeVisible();
  1552 |     await slider.fill('60');
  1553 |     await expect(page.locator('[data-blur-strength-val]')).toHaveText('60px');
  1554 |   });
  1555 | 
  1556 |   test('downloads blurred image', async ({ page }) => {
  1557 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1558 |     await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
  1559 |     await page.waitForTimeout(2000);
  1560 |     await page.locator('[data-blur-strength]').fill('10');
  1561 |     await page.waitForTimeout(1000);
  1562 |     await expect(page.locator('[data-blur-download-btn]')).toBeVisible({ timeout: 15000 });
  1563 |     const { suggestedName, buffer } = await captureDownload(
  1564 |       page,
  1565 |       page.locator('[data-blur-download-btn]')
  1566 |     );
  1567 |     expect(suggestedName).toMatch(/demo-before_blurred\..+$/i);
  1568 |     expect(buffer.length).toBeGreaterThan(500);
  1569 |   });
  1570 | });
  1571 | 
  1572 | test.describe('AVIF to JPG Converter', () => {
  1573 |   test('page loads with no console errors', async ({ page }) => {
  1574 |     const errors: string[] = [];
  1575 |     page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1576 |     await page.goto('/tools/avif-to-jpg/');
  1577 |     await page.waitForLoadState('domcontentloaded');
  1578 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1579 |     expect(errors.length).toBe(0);
  1580 |   });
  1581 | 
  1582 |   test('converter format buttons are present', async ({ page }) => {
  1583 |     await page.goto('/tools/avif-to-jpg/');
  1584 |     await page.waitForLoadState('domcontentloaded');
  1585 |     await expect(page.locator('[data-converter-formats]')).toBeVisible({ timeout: 10000 });
  1586 |     await expect(page.locator('[data-converter-format="jpeg"]')).toBeVisible();
  1587 |   });
  1588 | });
  1589 | 
  1590 | test.describe('Background Remover', () => {
  1591 |   test('page loads with upload zone', async ({ page }) => {
  1592 |     const errors: string[] = [];
  1593 |     page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1594 |     await page.goto('/tools/background-remover/');
  1595 |     await page.waitForLoadState('domcontentloaded');
  1596 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1597 |     expect(errors.length).toBe(0);
  1598 |   });
  1599 | 
  1600 |   test('color buttons exist in DOM', async ({ page }) => {
  1601 |     await page.goto('/tools/background-remover/');
  1602 |     await page.waitForLoadState('domcontentloaded');
  1603 |     const colorBtns = page.locator('[data-br-color]');
  1604 |     await expect(colorBtns).toHaveCount(6);
  1605 |   });
  1606 | 
  1607 |   test('hidden file input exists and accepts images', async ({ page }) => {
  1608 |     await page.goto('/tools/background-remover/');
  1609 |     await page.waitForLoadState('domcontentloaded');
  1610 |     await expect(page.locator('[data-br-file-input]')).toBeHidden();
  1611 |     // Setting file should not throw
  1612 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);
  1613 |     // Verify file input was used (value reset after processing)
  1614 |     await page.waitForTimeout(500);
  1615 |   });
  1616 | });
  1617 | 
  1618 | test.describe('Art Filter tool', () => {
  1619 |   test('upload zone is visible', async ({ page }) => {
  1620 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1621 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1622 |   });
  1623 | 
  1624 |   test('filter buttons exist', async ({ page }) => {
  1625 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1626 |     const filterBtns = page.locator('[data-af-filter]');
  1627 |     await expect(filterBtns).toHaveCount(8);
  1628 |   });
  1629 | 
  1630 |   test('strength slider exists', async ({ page }) => {
  1631 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1632 |     const slider = page.locator('[data-af-strength]');
  1633 |     await expect(slider).toBeAttached();
  1634 |     await expect(slider).toHaveValue('50');
  1635 |   });
  1636 | 
```