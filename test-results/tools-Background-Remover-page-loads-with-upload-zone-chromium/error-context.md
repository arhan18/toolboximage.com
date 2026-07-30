# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Background Remover >> page loads with upload zone
- Location: e2e/tools.spec.ts:1591:3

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
              - generic [ref=e57]: Private AI Background Remover
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Private AI Background Remover" [level=1] [ref=e63]
          - paragraph [ref=e64]: Private AI background remover — remove backgrounds from images without uploading to any server. Powered by the U²-Netp model (BritishWerewolf/U-2-Netp) running 100% client-side via ONNX Runtime Web. No uploads, no servers.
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
                - paragraph [ref=e79]: JPEG, PNG, WEBP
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
                  - listitem [ref=e88]: / Private AI Background Remover — No Upload, Browser-Based
              - generic [ref=e89]:
                - heading "Private AI Background Remover — Remove Image Backgrounds Without Uploading to Any Server" [level=2] [ref=e90]
                - paragraph [ref=e91]:
                  - text: ToolBox Image
                  - strong [ref=e92]: Private AI Background Remover
                  - text: is a free
                  - strong [ref=e93]: no upload background remover
                  - text: that lets you
                  - strong [ref=e94]: remove backgrounds from images without uploading
                  - text: to any server. Powered by a client-side U²-Netp AI model (BritishWerewolf/U-2-Netp) running via ONNX Runtime Web, this on-device background removal tool detects the foreground subject and removes the background entirely on your device. No uploads, no sign-up, no limits — the most private browser-based background remover online.
                - paragraph [ref=e95]:
                  - text: Unlike cloud-based background removers such as Remove.bg or Adobe Express that send your images to remote servers for processing, ToolBox Image is a true
                  - strong [ref=e96]: browser based background remover
                  - text: — it runs everything locally on your device using ONNX Runtime WebAssembly. The AI model downloads once (~4.4MB on first use, cached by your browser) and processes entirely in your browser thereafter. Your images never leave your computer, making this the most
                  - strong [ref=e97]: private AI background remover
                  - text: available online.
                - heading "Why Use a No Upload Background Remover with On-Device AI?" [level=3] [ref=e98]
                - list [ref=e99]:
                  - listitem [ref=e100]:
                    - strong [ref=e101]: "E-commerce product photos:"
                    - text: Remove backgrounds from product images to create clean, professional listings on Amazon, eBay, Shopify, and Etsy.
                  - listitem [ref=e102]:
                    - strong [ref=e103]: "Portrait and profile pictures:"
                    - text: Replace distracting backgrounds with solid colors for LinkedIn, resume photos, or social media profiles.
                  - listitem [ref=e104]:
                    - strong [ref=e105]: "Graphic design:"
                    - text: Extract subjects from photos to use in banners, posters, presentations, and marketing materials.
                  - listitem [ref=e106]:
                    - strong [ref=e107]: "Passport and ID photos:"
                    - text: Remove backgrounds and replace with white or blue for official documents.
                  - listitem [ref=e108]:
                    - strong [ref=e109]: "Creative projects:"
                    - text: Isolate people, pets, or objects for photo compositing, collages, and digital art.
                - heading "How to Remove Background from Image Without Uploading to Server" [level=3] [ref=e110]
                - list [ref=e111]:
                  - listitem [ref=e112]:
                    - strong [ref=e113]: Upload your image
                    - text: — Click the upload area or drag and drop a JPEG, PNG, or WebP image onto the page. Your file stays on your device — no server uploads needed.
                  - listitem [ref=e114]:
                    - strong [ref=e115]: AI processes locally
                    - text: — The AI model analyzes your image and detects the foreground subject entirely on your device. A loading bar shows model download progress on first use of this private AI background remover.
                  - listitem [ref=e116]:
                    - strong [ref=e117]: Choose background color
                    - text: — Select from preset colors (Transparent, White, Black, Blue, Green) or enter a custom hex color code for the replacement background.
                  - listitem [ref=e118]:
                    - strong [ref=e119]: Preview the result
                    - text: — See the original and result side by side. The background updates instantly when you change colors — all local AI processing.
                  - listitem [ref=e120]:
                    - strong [ref=e121]: Download
                    - text: — Click download to save your image with the background removed as PNG. All processing is done locally with zero server uploads — the most private browser-based background removal.
                - heading "Supported Image Formats for Browser Background Removal" [level=3] [ref=e122]
                - paragraph [ref=e123]: This browser based background remover supports JPEG, PNG, and WebP input formats. The output is always saved as PNG to preserve transparency or the selected background color. PNG ensures lossless quality so your subject remains sharp and detailed.
                - heading "How the Local AI Background Removal Works" [level=3] [ref=e124]
                - paragraph [ref=e125]: The tool uses the U²-Netp model (BritishWerewolf/U-2-Netp), a lightweight salient object detection network designed for efficient subject-background separation. U²-Netp is a distilled version of the popular U²-Net architecture, producing high-quality alpha mattes that handle edges around hair, fur, and detailed outlines smoothly. When you upload an image, the model generates an alpha matte that separates the subject from the background with natural edges. The matte is then applied to the original image, compositing the subject onto your chosen background color or transparency.
                - paragraph [ref=e126]: All of this happens in your browser using ONNX Runtime Web, which runs the ONNX-exported model through WebAssembly. No GPU required — the model works on any modern device including laptops, tablets, and phones.
                - heading "Tips for Best Results with On-Device Background Removal" [level=3] [ref=e127]
                - list [ref=e128]:
                  - listitem [ref=e129]:
                    - strong [ref=e130]: "Use high-contrast backgrounds:"
                    - text: Images with clear subject-background separation produce the most accurate results.
                  - listitem [ref=e131]:
                    - strong [ref=e132]: "Good lighting:"
                    - text: Well-lit subjects with even lighting are easier for the AI to segment accurately.
                  - listitem [ref=e133]:
                    - strong [ref=e134]: "Avoid busy backgrounds:"
                    - text: Cluttered backgrounds with similar colors to the subject may cause edge artifacts.
                  - listitem [ref=e135]:
                    - strong [ref=e136]: "Solid color backgrounds work best:"
                    - text: Green screen, white studio, or any solid contrasting background yields the cleanest removal.
                  - listitem [ref=e137]:
                    - strong [ref=e138]: "High resolution helps:"
                    - text: Higher resolution images give the AI more pixels to work with for precise edge detection.
                - heading "Privacy & Security" [level=3] [ref=e139]
                - paragraph [ref=e140]:
                  - text: Your images are processed entirely in your browser using this
                  - strong [ref=e141]: on-device background remover
                  - text: . The AI model runs locally using ONNX Runtime Web — no image data is ever sent to any server. This means your images are never stored, analyzed, or accessible to anyone but you. For sensitive or confidential images, this zero-server approach provides complete privacy protection — the most secure local background removal available online.
                - paragraph [ref=e142]:
                  - emphasis [ref=e143]: ToolBox Image runs Google AdSense ads to keep the service free. Your image processing stays 100% on your device — no uploads, no servers. Ads appear on the page only, never touch your images. This is a true private AI background remover with zero data leakage.
                - navigation [ref=e144]:
                  - link "ToolBox Image vs Remove.bg — Comparison" [ref=e145] [cursor=pointer]:
                    - /url: /toolbox-vs-removebg/
                - heading "Related Tools" [level=3] [ref=e146]
                - navigation [ref=e147]:
                  - link "Image Sharpen" [ref=e148] [cursor=pointer]:
                    - /url: /tools/sharpen/
                  - link "Image Cropper" [ref=e149] [cursor=pointer]:
                    - /url: /tools/cropper/
                  - link "Image Resizer" [ref=e150] [cursor=pointer]:
                    - /url: /tools/resizer/
                  - link "Circle Crop" [ref=e151] [cursor=pointer]:
                    - /url: /tools/circle-crop/
                  - link "All Image Tools" [ref=e152] [cursor=pointer]:
                    - /url: /image-tools/
              - generic [ref=e153]:
                - generic [ref=e154]:
                  - paragraph [ref=e155]: Private AI Background Remover — No Upload, Browser-Based
                  - heading "Frequently Asked Questions" [level=2] [ref=e156]
                - list [ref=e157]:
                  - listitem [ref=e158]:
                    - group [ref=e159]:
                      - generic "How to remove background from image without uploading to server?" [ref=e160] [cursor=pointer]:
                        - generic [ref=e161]:
                          - generic [ref=e162]: "01"
                          - generic [ref=e163]: How to remove background from image without uploading to server?
                        - img [ref=e165]
                  - listitem [ref=e166]:
                    - group [ref=e167]:
                      - generic "Is there a private AI background remover that does not upload images?" [ref=e168] [cursor=pointer]:
                        - generic [ref=e169]:
                          - generic [ref=e170]: "02"
                          - generic [ref=e171]: Is there a private AI background remover that does not upload images?
                        - img [ref=e173]
                  - listitem [ref=e174]:
                    - group [ref=e175]:
                      - generic "How accurate is a browser based background remover compared to cloud services?" [ref=e176] [cursor=pointer]:
                        - generic [ref=e177]:
                          - generic [ref=e178]: "03"
                          - generic [ref=e179]: How accurate is a browser based background remover compared to cloud services?
                        - img [ref=e181]
                  - listitem [ref=e182]:
                    - group [ref=e183]:
                      - generic "What image formats are supported for background removal?" [ref=e184] [cursor=pointer]:
                        - generic [ref=e185]:
                          - generic [ref=e186]: "04"
                          - generic [ref=e187]: What image formats are supported for background removal?
                        - img [ref=e189]
                  - listitem [ref=e190]:
                    - group [ref=e191]:
                      - generic "Why does the browser based background remover show a loading bar on first use?" [ref=e192] [cursor=pointer]:
                        - generic [ref=e193]:
                          - generic [ref=e194]: "05"
                          - generic [ref=e195]: Why does the browser based background remover show a loading bar on first use?
                        - img [ref=e197]
                  - listitem [ref=e198]:
                    - group [ref=e199]:
                      - generic "Can I set a custom background color?" [ref=e200] [cursor=pointer]:
                        - generic [ref=e201]:
                          - generic [ref=e202]: "06"
                          - generic [ref=e203]: Can I set a custom background color?
                        - img [ref=e205]
                  - listitem [ref=e206]:
                    - group [ref=e207]:
                      - generic "What is the best image for background removal without uploading?" [ref=e208] [cursor=pointer]:
                        - generic [ref=e209]:
                          - generic [ref=e210]: "07"
                          - generic [ref=e211]: What is the best image for background removal without uploading?
                        - img [ref=e213]
              - complementary [ref=e214]:
                - generic [ref=e215]:
                  - paragraph [ref=e216]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e217]
                - generic [ref=e218]:
                  - link "Image Compressor Compress images without losing quality" [ref=e219] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e220]: Image Compressor
                    - generic [ref=e221]: Compress images without losing quality
                  - link "Image Cropper Crop images with preset ratios" [ref=e222] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e223]: Image Cropper
                    - generic [ref=e224]: Crop images with preset ratios
                  - link "Circle Crop Crop images into circles" [ref=e225] [cursor=pointer]:
                    - /url: /tools/circle-crop/
                    - strong [ref=e226]: Circle Crop
                    - generic [ref=e227]: Crop images into circles
                  - link "Image Sharpen Sharpen blurry images" [ref=e228] [cursor=pointer]:
                    - /url: /tools/sharpen/
                    - strong [ref=e229]: Image Sharpen
                    - generic [ref=e230]: Sharpen blurry images
                  - link "Image Converter Convert between image formats" [ref=e231] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e232]: Image Converter
                    - generic [ref=e233]: Convert between image formats
  - contentinfo [ref=e234]:
    - generic [ref=e235]:
      - generic [ref=e236]:
        - link "ToolBox Image — Home" [ref=e237] [cursor=pointer]:
          - /url: /
          - img [ref=e238]
          - generic [ref=e241]: ToolBox Image
        - paragraph [ref=e242]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e243]:
        - generic [ref=e244]:
          - heading "Tools" [level=4] [ref=e245]
          - list [ref=e246]:
            - listitem [ref=e247]:
              - link "Compressor" [ref=e248] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e249]:
              - link "Rotate Image" [ref=e250] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e251]:
              - link "Format Converter" [ref=e252] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e253]:
              - link "Image Resizer" [ref=e254] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e255]:
              - link "Image Cropper" [ref=e256] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e257]:
              - link "All Image Tools" [ref=e258] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e259]:
          - heading "Resources" [level=4] [ref=e260]
          - list [ref=e261]:
            - listitem [ref=e262]:
              - link "Blog" [ref=e263] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e264]:
              - link "FAQ" [ref=e265] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e266]:
          - heading "Company" [level=4] [ref=e267]
          - list [ref=e268]:
            - listitem [ref=e269]:
              - link "About" [ref=e270] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e271]:
              - link "Support" [ref=e272] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e273]:
              - link "Contact" [ref=e274] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e275]:
              - link "Privacy" [ref=e276] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e277]:
              - link "Terms" [ref=e278] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e279]:
      - paragraph [ref=e280]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e281]:
        - button "Select language" [ref=e283] [cursor=pointer]:
          - img [ref=e284]
          - generic [ref=e287]: EN
          - img [ref=e288]
        - paragraph [ref=e290]: All systems operational
  - generic [ref=e293]:
    - generic [ref=e295]:
      - link [ref=e296] [cursor=pointer]:
        - /url: //
      - generic [ref=e299]: Chat with Instagram models
    - generic [ref=e301]:
      - link [ref=e302] [cursor=pointer]:
        - /url: //
      - generic [ref=e305]: Free football streaming!
    - generic [ref=e307]:
      - link [ref=e308] [cursor=pointer]:
        - /url: //
      - generic [ref=e311]: Find a girl! 100% Free website!
    - generic [ref=e313]:
      - link [ref=e314] [cursor=pointer]:
        - /url: //
      - generic [ref=e317]: "Kung Fu Panda 4: Watch Now"
  - region "Notifications"
```

# Test source

```ts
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
  1536 |     expect(errors).toEqual([]);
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
> 1597 |     expect(errors.length).toBe(0);
       |                           ^ Error: expect(received).toBe(expected) // Object.is equality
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
  1637 |   test('hidden file input exists', async ({ page }) => {
  1638 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1639 |     await expect(page.locator('[data-af-file-input]')).toBeHidden();
  1640 |   });
  1641 | 
  1642 |   test('upload triggers preview area', async ({ page }) => {
  1643 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1644 |     await page.locator('[data-af-file-input]').setInputFiles([TEST_IMAGE]);
  1645 |     await expect(page.locator('[data-af-preview]')).not.toBeHidden({ timeout: 10000 });
  1646 |   });
  1647 | });
  1648 | 
  1649 | test.describe('Text to Image Generator', () => {
  1650 |   test('prompt textarea is visible', async ({ page }) => {
  1651 |     await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
  1652 |     await expect(page.locator('[data-tti-prompt]')).toBeVisible({ timeout: 10000 });
  1653 |   });
  1654 | 
  1655 |   test('generate button is visible', async ({ page }) => {
  1656 |     await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
  1657 |     await expect(page.locator('[data-tti-generate]')).toBeVisible({ timeout: 10000 });
  1658 |   });
  1659 | 
  1660 |   test('no console errors on load', async ({ page }) => {
  1661 |     const errors = await collectErrors(page);
  1662 |     await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
  1663 |     expect(errors).toEqual([]);
  1664 |   });
  1665 | });
  1666 | 
  1667 | test.describe('Meme Generator', () => {
  1668 |   test('upload zone is visible', async ({ page }) => {
  1669 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1670 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1671 |   });
  1672 | 
  1673 |   test('top text input is visible', async ({ page }) => {
  1674 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1675 |     await expect(page.locator('[data-meme-top-text]')).toBeVisible({ timeout: 10000 });
  1676 |   });
  1677 | 
  1678 |   test('bottom text input is visible', async ({ page }) => {
  1679 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1680 |     await expect(page.locator('[data-meme-bottom-text]')).toBeVisible({ timeout: 10000 });
  1681 |   });
  1682 | 
  1683 |   test('no console errors on load', async ({ page }) => {
  1684 |     const errors = await collectErrors(page);
  1685 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1686 |     expect(errors).toEqual([]);
  1687 |   });
  1688 | 
  1689 |   test('uploads image and shows preview', async ({ page }) => {
  1690 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1691 |     await page.locator('[data-meme-file-input]').setInputFiles(['e2e/fixtures/demo-before.png']);
  1692 |     await expect(page.locator('[data-meme-preview]')).not.toBeHidden({ timeout: 10000 });
  1693 |   });
  1694 | });
  1695 | 
  1696 | test.describe('Aspect Ratio Calculator', () => {
  1697 |   test('page loads with tab buttons', async ({ page }) => {
```