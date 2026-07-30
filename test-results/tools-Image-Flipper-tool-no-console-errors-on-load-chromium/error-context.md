# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Flipper tool >> no console errors on load
- Location: e2e/tools.spec.ts:1410:3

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
              - generic [ref=e57]: Image Flipper
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Flipper" [level=1] [ref=e63]
          - paragraph [ref=e64]: Mirror images horizontally, vertically, or both axes at once. Useful for correcting selfie mirrors or creating symmetrical compositions.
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
                  - group "Flip Controls" [ref=e85]:
                    - generic [ref=e86]: Flip Controls
                    - generic [ref=e87]:
                      - button "Flip Horizontal" [ref=e88] [cursor=pointer]:
                        - img [ref=e89]
                        - generic [ref=e91]: Flip Horizontal
                      - button "Flip Vertical" [ref=e92] [cursor=pointer]:
                        - img [ref=e93]
                        - generic [ref=e95]: Flip Vertical
                  - paragraph [ref=e96]
            - generic [ref=e98]:
              - navigation "Breadcrumb" [ref=e99]:
                - list [ref=e100]:
                  - listitem [ref=e101]:
                    - link "Home" [ref=e102] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e103]:
                    - text: /
                    - link "Image Tools" [ref=e104] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e105]: / Image Flipper
              - generic [ref=e106]:
                - heading "Mirror Selfies and Flip Photos Without Uploading — Browser-Based Privacy-First Image Flipper" [level=2] [ref=e107]
                - paragraph [ref=e108]:
                  - text: ToolBox Image
                  - strong [ref=e109]: Image Flipper
                  - text: is a free online tool that lets you
                  - strong [ref=e110]: flip images horizontally or vertically
                  - text: directly in your browser. Mirror selfies left-to-right, turn photos upside down, or apply both flips for a 180° rotation effect. No uploads, no sign-up, no watermarks — all processing happens locally on your device using the Canvas API.
                - paragraph [ref=e111]: Unlike desktop software like Photoshop or GIMP that require installation and have a steep learning curve, ToolBox Image Flipper provides one-click horizontal and vertical flip controls with instant preview. Use it to fix mirrored front-camera selfies, create reflection effects for creative projects, correct upside-down scans, or prepare images for iron-on transfers. The tool preserves 100% of the original image quality since flipping is a lossless pixel operation.
                - heading "Why Use This Free Online Image Flipper?" [level=3] [ref=e112]
                - list [ref=e113]:
                  - listitem [ref=e114]:
                    - strong [ref=e115]: "No installation:"
                    - text: Works in any modern browser — Chrome, Firefox, Safari, and Edge. No downloads, no setup.
                  - listitem [ref=e116]:
                    - strong [ref=e117]: "100% local:"
                    - text: All flipping happens locally on your device. Your images are never uploaded to a server.
                  - listitem [ref=e118]:
                    - strong [ref=e119]: "Lossless quality:"
                    - text: Flipping is a lossless operation — the flipped image retains full sharpness, color, and detail.
                  - listitem [ref=e120]:
                    - strong [ref=e121]: "Instant preview:"
                    - text: See the result immediately as you toggle between horizontal, vertical, or both flip directions.
                  - listitem [ref=e122]:
                    - strong [ref=e123]: "Export as PNG:"
                    - text: Download as high-quality PNG with transparency preserved for logos and graphics.
                - heading "How to Flip an Image Online" [level=3] [ref=e124]
                - list [ref=e125]:
                  - listitem [ref=e126]:
                    - strong [ref=e127]: Upload your image
                    - text: — Drag and drop or click to select a JPEG, PNG, WebP, AVIF, GIF, or BMP file.
                  - listitem [ref=e128]:
                    - strong [ref=e129]: Click Flip Horizontal
                    - text: — Mirror the image left-to-right to correct selfies or create a reflection effect.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: Click Flip Vertical
                    - text: — Turn the image upside down for creative compositions or water reflection effects.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: Toggle both
                    - text: — Apply horizontal and vertical flips together for a combined 180° mirror effect.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: Download your result
                    - text: — Preview the flipped image and download as PNG with full quality preservation.
                - heading "Common Use Cases for Image Flipping" [level=3] [ref=e136]
                - list [ref=e137]:
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "Fix mirrored selfies:"
                    - text: Front-facing cameras often save the mirrored preview. A horizontal flip corrects the image to how others see you.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Create reflection effects:"
                    - text: Flip an image vertically and combine with the original in a photo editor to create realistic water reflections.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Correct upside-down scans:"
                    - text: Scanned documents and photos sometimes load in the wrong orientation — a vertical flip fixes them instantly.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Iron-on transfers:"
                    - text: Heat transfer designs need to be horizontally flipped before printing so the text reads correctly when applied.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Design symmetry:"
                    - text: Create symmetrical compositions by flipping and aligning mirrored versions of the same image.
                  - listitem [ref=e148]:
                    - strong [ref=e149]: "Adjust photo direction:"
                    - text: Make a person or object face the opposite direction in a layout for better visual flow.
                - heading "Related Tools" [level=3] [ref=e150]
                - navigation [ref=e151]:
                  - link "Rotate Image" [ref=e152] [cursor=pointer]:
                    - /url: /tools/rotator/
                  - link "Image Cropper" [ref=e153] [cursor=pointer]:
                    - /url: /tools/cropper/
                  - link "Image Resizer" [ref=e154] [cursor=pointer]:
                    - /url: /tools/resizer/
                  - link "Image Converter" [ref=e155] [cursor=pointer]:
                    - /url: /tools/converter/
                  - link "How to Flip Images Online — Full Guide" [ref=e156] [cursor=pointer]:
                    - /url: /blog/how-to-flip-images-online/
              - generic [ref=e157]:
                - generic [ref=e158]:
                  - paragraph [ref=e159]: Image Flipper
                  - heading "Frequently Asked Questions" [level=2] [ref=e160]
                - list [ref=e161]:
                  - listitem [ref=e162]:
                    - group [ref=e163]:
                      - generic "How do I flip an image online for free?" [ref=e164] [cursor=pointer]:
                        - generic [ref=e165]:
                          - generic [ref=e166]: "01"
                          - generic [ref=e167]: How do I flip an image online for free?
                        - img [ref=e169]
                  - listitem [ref=e170]:
                    - group [ref=e171]:
                      - generic "What is the difference between horizontal and vertical flip?" [ref=e172] [cursor=pointer]:
                        - generic [ref=e173]:
                          - generic [ref=e174]: "02"
                          - generic [ref=e175]: What is the difference between horizontal and vertical flip?
                        - img [ref=e177]
                  - listitem [ref=e178]:
                    - group [ref=e179]:
                      - generic "Does flipping an image reduce quality?" [ref=e180] [cursor=pointer]:
                        - generic [ref=e181]:
                          - generic [ref=e182]: "03"
                          - generic [ref=e183]: Does flipping an image reduce quality?
                        - img [ref=e185]
                  - listitem [ref=e186]:
                    - group [ref=e187]:
                      - generic "What image formats are supported for flipping?" [ref=e188] [cursor=pointer]:
                        - generic [ref=e189]:
                          - generic [ref=e190]: "04"
                          - generic [ref=e191]: What image formats are supported for flipping?
                        - img [ref=e193]
                  - listitem [ref=e194]:
                    - group [ref=e195]:
                      - generic "Is my image uploaded to a server during flipping?" [ref=e196] [cursor=pointer]:
                        - generic [ref=e197]:
                          - generic [ref=e198]: "05"
                          - generic [ref=e199]: Is my image uploaded to a server during flipping?
                        - img [ref=e201]
                  - listitem [ref=e202]:
                    - group [ref=e203]:
                      - generic "Why would I need to flip an image?" [ref=e204] [cursor=pointer]:
                        - generic [ref=e205]:
                          - generic [ref=e206]: "06"
                          - generic [ref=e207]: Why would I need to flip an image?
                        - img [ref=e209]
              - complementary [ref=e210]:
                - generic [ref=e211]:
                  - paragraph [ref=e212]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e213]
                - generic [ref=e214]:
                  - link "Rotate Image Rotate and flip images" [ref=e215] [cursor=pointer]:
                    - /url: /tools/rotator/
                    - strong [ref=e216]: Rotate Image
                    - generic [ref=e217]: Rotate and flip images
                  - link "Image Cropper Crop images with preset ratios" [ref=e218] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e219]: Image Cropper
                    - generic [ref=e220]: Crop images with preset ratios
                  - link "Image Resizer Resize images for any platform" [ref=e221] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e222]: Image Resizer
                    - generic [ref=e223]: Resize images for any platform
                  - link "Image Converter Convert between image formats" [ref=e224] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e225]: Image Converter
                    - generic [ref=e226]: Convert between image formats
  - contentinfo [ref=e227]:
    - generic [ref=e228]:
      - generic [ref=e229]:
        - link "ToolBox Image — Home" [ref=e230] [cursor=pointer]:
          - /url: /
          - img [ref=e231]
          - generic [ref=e234]: ToolBox Image
        - paragraph [ref=e235]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e236]:
        - generic [ref=e237]:
          - heading "Tools" [level=4] [ref=e238]
          - list [ref=e239]:
            - listitem [ref=e240]:
              - link "Compressor" [ref=e241] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e242]:
              - link "Rotate Image" [ref=e243] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e244]:
              - link "Format Converter" [ref=e245] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e246]:
              - link "Image Resizer" [ref=e247] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e248]:
              - link "Image Cropper" [ref=e249] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e250]:
              - link "All Image Tools" [ref=e251] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e252]:
          - heading "Resources" [level=4] [ref=e253]
          - list [ref=e254]:
            - listitem [ref=e255]:
              - link "Blog" [ref=e256] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e257]:
              - link "FAQ" [ref=e258] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e259]:
          - heading "Company" [level=4] [ref=e260]
          - list [ref=e261]:
            - listitem [ref=e262]:
              - link "About" [ref=e263] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e264]:
              - link "Support" [ref=e265] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e266]:
              - link "Contact" [ref=e267] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e268]:
              - link "Privacy" [ref=e269] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e270]:
              - link "Terms" [ref=e271] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e272]:
      - paragraph [ref=e273]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e274]:
        - button "Select language" [ref=e276] [cursor=pointer]:
          - img [ref=e277]
          - generic [ref=e280]: EN
          - img [ref=e281]
        - paragraph [ref=e283]: All systems operational
  - generic [ref=e286]:
    - generic [ref=e288]:
      - link [ref=e289] [cursor=pointer]:
        - /url: //
      - generic [ref=e292]: "Crypto Casino: Check Out Now!"
    - generic [ref=e294]:
      - link [ref=e295] [cursor=pointer]:
        - /url: //
      - generic [ref=e298]: She saw your profile… now what?
    - generic [ref=e300]:
      - link [ref=e301] [cursor=pointer]:
        - /url: //
      - generic [ref=e304]: "Mortal Kombat II: Full HD"
    - generic [ref=e306]:
      - link [ref=e307] [cursor=pointer]:
        - /url: //
      - generic [ref=e310]: "Toy Story 5: Streaming Now"
  - region "Notifications"
```

# Test source

```ts
  1313 |     let off = cdOff;
  1314 |     for (let i = 0; i < cdCount; i++) {
  1315 |       const sig = readU32(buf, off);
  1316 |       if (sig !== 0x02014b50) throw new Error(`Bad central dir sig at ${off}`);
  1317 |       const nameLen = readU16(buf, off + 28);
  1318 |       const name = buf.toString('utf-8', off + 46, off + 46 + nameLen);
  1319 |       names.push(name);
  1320 |       const extraLen = readU16(buf, off + 30);
  1321 |       const commentLen = readU16(buf, off + 32);
  1322 |       off += 46 + nameLen + extraLen + commentLen;
  1323 |     }
  1324 |     return names;
  1325 |   }
  1326 | 
  1327 |   test('downloads ZIP with renamed images', async ({ page }) => {
  1328 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1329 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE, SECOND_IMAGE]);
  1330 | 
  1331 |     const downloadSection = page.locator('[data-br-download]');
  1332 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  1333 | 
  1334 |     const downloadBtn = page.locator('[data-br-download-all]');
  1335 |     const { suggestedName, buffer } = await captureDownload(page, downloadBtn);
  1336 |     expect(suggestedName).toMatch(/renamed-images\.zip$/i);
  1337 |     expect(buffer.length).toBeGreaterThan(200);
  1338 | 
  1339 |     // Validate ZIP structure
  1340 |     expect(readU32(buffer, 0)).toBe(0x04034b50); // local file header sig
  1341 |     expect(readU32(buffer, buffer.length - 22)).toBe(0x06054b50); // EOCD sig
  1342 | 
  1343 |     const names = parseZipEntries(buffer);
  1344 |     expect(names).toHaveLength(2);
  1345 |     expect(names[0]).toMatch(/\.jpg$/i);
  1346 |     expect(names[1]).toMatch(/\.jpg$/i);
  1347 |     expect(names[0]).not.toBe(names[1]); // different names (sequential numbering)
  1348 |   });
  1349 | 
  1350 |   test('clear button resets tool state', async ({ page }) => {
  1351 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1352 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);
  1353 |     await expect(page.locator('[data-br-preview]')).not.toBeHidden({ timeout: 10000 });
  1354 | 
  1355 |     await page.locator('[data-br-clear]').click();
  1356 |     const uploadInfo = page.locator('[data-br-upload-info]');
  1357 |     await expect(uploadInfo).toBeHidden({ timeout: 5000 });
  1358 |   });
  1359 | });
  1360 | 
  1361 | test.describe('Image Sharpen tool', () => {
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
> 1413 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```