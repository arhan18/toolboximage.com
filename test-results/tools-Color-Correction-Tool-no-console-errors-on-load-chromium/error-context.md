# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Color Correction Tool >> no console errors on load
- Location: e2e/tools.spec.ts:1479:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 9

- Array []
+ Array [
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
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
              - generic [ref=e57]: Color Correction
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Color Correction" [level=1] [ref=e63]
          - paragraph [ref=e64]: Fine-tune brightness, contrast, saturation, and exposure of your photos with real-time before/after preview. Perfect for fixing underexposed shots, boosting faded colors, or creating a specific look. All processing runs in your browser — no uploads.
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
                  - generic [ref=e85]:
                    - generic [ref=e86]: Brightness
                    - generic [ref=e87]:
                      - slider "Brightness 0" [ref=e88]: "0"
                      - generic [ref=e89]: "0"
                  - generic [ref=e90]:
                    - generic [ref=e91]: Contrast
                    - generic [ref=e92]:
                      - slider "Contrast 0" [ref=e93]: "0"
                      - generic [ref=e94]: "0"
                  - generic [ref=e95]:
                    - generic [ref=e96]: Saturation
                    - generic [ref=e97]:
                      - slider "Saturation 0" [ref=e98]: "0"
                      - generic [ref=e99]: "0"
                  - generic [ref=e100]:
                    - generic [ref=e101]: Exposure
                    - generic [ref=e102]:
                      - slider "Exposure 0" [ref=e103]: "0"
                      - generic [ref=e104]: "0"
            - generic [ref=e106]:
              - navigation "Breadcrumb" [ref=e107]:
                - list [ref=e108]:
                  - listitem [ref=e109]:
                    - link "Home" [ref=e110] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e111]:
                    - text: /
                    - link "Image Tools" [ref=e112] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e113]: / Color Correction
              - generic [ref=e114]:
                - heading "Fix Dark or Washed-Out Photos Without Uploading — Browser-Based Color Correction for Brightness & Contrast" [level=2] [ref=e115]
                - paragraph [ref=e116]:
                  - text: ToolBox Image
                  - strong [ref=e117]: Color Correction
                  - text: is a free online tool to
                  - strong [ref=e118]: adjust brightness, contrast, saturation, and exposure
                  - text: of your photos directly in your browser. Fix underexposed shots, boost faded colors, correct flat contrast, or create a specific look — all with real-time before/after preview, no uploads, no sign-up.
                - paragraph [ref=e119]: Unlike desktop editors like Photoshop or Lightroom that require installation, ToolBox Image Color Correction provides four powerful sliders — brightness, contrast, saturation, and exposure — with instant Canvas-based preview. Every adjustment updates in real time so you see exactly how the final result will look before you download. All processing runs locally on your device using the Canvas API — your photos never leave your computer.
                - heading "Why Use This Free Online Color Correction Tool?" [level=3] [ref=e120]
                - list [ref=e121]:
                  - listitem [ref=e122]:
                    - strong [ref=e123]: "Four essential controls:"
                    - text: Brightness, contrast, saturation, and exposure sliders give you complete control over your image's look. Adjust one or combine all four for precise results.
                  - listitem [ref=e124]:
                    - strong [ref=e125]: "Real-time preview:"
                    - text: See every adjustment update instantly as you move the sliders. Compare original vs corrected side by side.
                  - listitem [ref=e126]:
                    - strong [ref=e127]: "100% local:"
                    - text: All processing happens in your browser using the Canvas API. Your photos never leave your device.
                  - listitem [ref=e128]:
                    - strong [ref=e129]: "Free forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited color correction.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "Export as PNG:"
                    - text: Download your corrected image as high-quality PNG with full color fidelity.
                - heading "How to Adjust Brightness, Contrast, and Saturation Online" [level=3] [ref=e132]
                - list [ref=e133]:
                  - listitem [ref=e134]:
                    - strong [ref=e135]: Upload
                    - text: — Click the upload area or drag and drop your image. Supports JPG, PNG, WebP, AVIF, and GIF.
                  - listitem [ref=e136]:
                    - strong [ref=e137]: Adjust Brightness
                    - text: "— Move the brightness slider to lighten dark photos or darken overexposed ones. Range: -100 to +100."
                  - listitem [ref=e138]:
                    - strong [ref=e139]: Adjust Contrast
                    - text: — Increase contrast to make images pop and define edges, or decrease for a softer, muted look.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: Adjust Saturation
                    - text: — Boost saturation for vibrant, eye-catching colors or reduce it toward zero for a desaturated or black-and-white effect.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: Adjust Exposure
                    - text: — Fine-tune overall image brightness using an exposure compensation slider, similar to the EV adjustment on a camera.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: Download
                    - text: — Preview the corrected image and download as PNG with full quality preservation.
                - heading "Common Use Cases for Color Correction" [level=3] [ref=e146]
                - list [ref=e147]:
                  - listitem [ref=e148]:
                    - strong [ref=e149]: "Fix underexposed photos:"
                    - text: Increase brightness (+20 to +40) and contrast (+15 to +30) to recover detail from dark, shadow-heavy images taken in low light.
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "Correct overexposed shots:"
                    - text: Reduce brightness (-15 to -30) and increase contrast (+20 to +35) to restore depth to washed-out highlights.
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "Boost faded colors:"
                    - text: Increase saturation (+15 to +40) to bring dull, flat colors back to life. Great for landscape photos and product images.
                  - listitem [ref=e154]:
                    - strong [ref=e155]: "Create black and white effects:"
                    - text: Reduce saturation to -100 for a classic black-and-white look. Increase contrast (+20 to +40) for dramatic monochrome results.
                  - listitem [ref=e156]:
                    - strong [ref=e157]: "E-commerce product photos:"
                    - text: Consistent brightness and contrast across your product catalog signals professionalism. Apply small brightness (+5 to +15) and contrast (+10 to +20) boosts for polished listings.
                  - listitem [ref=e158]:
                    - strong [ref=e159]: "Social media optimization:"
                    - text: Brighten and saturate photos before uploading to Instagram, Facebook, or Pinterest to counter platform compression that dulls colors.
                - heading "Related Tools" [level=3] [ref=e160]
                - navigation [ref=e161]:
                  - link "Image Sharpen" [ref=e162] [cursor=pointer]:
                    - /url: /tools/sharpen/
                  - link "Image Denoiser" [ref=e163] [cursor=pointer]:
                    - /url: /tools/denoiser/
                  - link "Image Converter" [ref=e164] [cursor=pointer]:
                    - /url: /tools/converter/
                  - link "Image Resizer" [ref=e165] [cursor=pointer]:
                    - /url: /tools/resizer/
                  - link "How to Adjust Image Brightness & Contrast Online — Full Guide" [ref=e166] [cursor=pointer]:
                    - /url: /blog/how-to-adjust-image-brightness-contrast-online/
              - generic [ref=e167]:
                - generic [ref=e168]:
                  - paragraph [ref=e169]: Color Correction
                  - heading "Frequently Asked Questions" [level=2] [ref=e170]
                - list [ref=e171]:
                  - listitem [ref=e172]:
                    - group [ref=e173]:
                      - generic "How do I adjust brightness, contrast, and saturation of a photo online?" [ref=e174] [cursor=pointer]:
                        - generic [ref=e175]:
                          - generic [ref=e176]: "01"
                          - generic [ref=e177]: How do I adjust brightness, contrast, and saturation of a photo online?
                        - img [ref=e179]
                  - listitem [ref=e180]:
                    - group [ref=e181]:
                      - generic "What is the difference between brightness and exposure adjustment?" [ref=e182] [cursor=pointer]:
                        - generic [ref=e183]:
                          - generic [ref=e184]: "02"
                          - generic [ref=e185]: What is the difference between brightness and exposure adjustment?
                        - img [ref=e187]
                  - listitem [ref=e188]:
                    - group [ref=e189]:
                      - generic "How does contrast adjustment work?" [ref=e190] [cursor=pointer]:
                        - generic [ref=e191]:
                          - generic [ref=e192]: "03"
                          - generic [ref=e193]: How does contrast adjustment work?
                        - img [ref=e195]
                  - listitem [ref=e196]:
                    - group [ref=e197]:
                      - generic "Can I make a photo black and white with this tool?" [ref=e198] [cursor=pointer]:
                        - generic [ref=e199]:
                          - generic [ref=e200]: "04"
                          - generic [ref=e201]: Can I make a photo black and white with this tool?
                        - img [ref=e203]
                  - listitem [ref=e204]:
                    - group [ref=e205]:
                      - generic "What image formats are supported for color correction?" [ref=e206] [cursor=pointer]:
                        - generic [ref=e207]:
                          - generic [ref=e208]: "05"
                          - generic [ref=e209]: What image formats are supported for color correction?
                        - img [ref=e211]
                  - listitem [ref=e212]:
                    - group [ref=e213]:
                      - generic "Does color correction reduce image quality?" [ref=e214] [cursor=pointer]:
                        - generic [ref=e215]:
                          - generic [ref=e216]: "06"
                          - generic [ref=e217]: Does color correction reduce image quality?
                        - img [ref=e219]
                  - listitem [ref=e220]:
                    - group [ref=e221]:
                      - generic "Is my image uploaded to a server during color correction?" [ref=e222] [cursor=pointer]:
                        - generic [ref=e223]:
                          - generic [ref=e224]: "07"
                          - generic [ref=e225]: Is my image uploaded to a server during color correction?
                        - img [ref=e227]
                  - listitem [ref=e228]:
                    - group [ref=e229]:
                      - generic "Can I use this tool to fix underexposed photos from my iPhone or Android?" [ref=e230] [cursor=pointer]:
                        - generic [ref=e231]:
                          - generic [ref=e232]: "08"
                          - generic [ref=e233]: Can I use this tool to fix underexposed photos from my iPhone or Android?
                        - img [ref=e235]
              - complementary [ref=e236]:
                - generic [ref=e237]:
                  - paragraph [ref=e238]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e239]
                - generic [ref=e240]:
                  - link "Image Compressor Compress images without losing quality" [ref=e241] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e242]: Image Compressor
                    - generic [ref=e243]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e244] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e245]: Image Converter
                    - generic [ref=e246]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e247] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e248]: Image Resizer
                    - generic [ref=e249]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e250] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e251]: Image Cropper
                    - generic [ref=e252]: Crop images with preset ratios
  - contentinfo [ref=e253]:
    - generic [ref=e254]:
      - generic [ref=e255]:
        - link "ToolBox Image — Home" [ref=e256] [cursor=pointer]:
          - /url: /
          - img [ref=e257]
          - generic [ref=e260]: ToolBox Image
        - paragraph [ref=e261]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e262]:
        - generic [ref=e263]:
          - heading "Tools" [level=4] [ref=e264]
          - list [ref=e265]:
            - listitem [ref=e266]:
              - link "Compressor" [ref=e267] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e268]:
              - link "Rotate Image" [ref=e269] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e270]:
              - link "Format Converter" [ref=e271] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e272]:
              - link "Image Resizer" [ref=e273] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e274]:
              - link "Image Cropper" [ref=e275] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e276]:
              - link "All Image Tools" [ref=e277] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e278]:
          - heading "Resources" [level=4] [ref=e279]
          - list [ref=e280]:
            - listitem [ref=e281]:
              - link "Blog" [ref=e282] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e283]:
              - link "FAQ" [ref=e284] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e285]:
          - heading "Company" [level=4] [ref=e286]
          - list [ref=e287]:
            - listitem [ref=e288]:
              - link "About" [ref=e289] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e290]:
              - link "Support" [ref=e291] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e292]:
              - link "Contact" [ref=e293] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e294]:
              - link "Privacy" [ref=e295] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e296]:
              - link "Terms" [ref=e297] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e298]:
      - paragraph [ref=e299]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e300]:
        - button "Select language" [ref=e302] [cursor=pointer]:
          - img [ref=e303]
          - generic [ref=e306]: EN
          - img [ref=e307]
        - paragraph [ref=e309]: All systems operational
  - generic [ref=e312]:
    - generic [ref=e314]:
      - link [ref=e315] [cursor=pointer]:
        - /url: //
      - generic [ref=e318]: Get Free Spins Now!
    - generic [ref=e320]:
      - link [ref=e321] [cursor=pointer]:
        - /url: //
      - generic [ref=e324]: Hottest instagram selfies
    - generic [ref=e326]:
      - link [ref=e327] [cursor=pointer]:
        - /url: //
      - generic [ref=e330]: Anna is looking for someone tonight
    - generic [ref=e332]:
      - link [ref=e333] [cursor=pointer]:
        - /url: //
      - generic [ref=e336]: "Matrix 4: Resurrection"
  - region "Notifications"
```

# Test source

```ts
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
> 1482 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```