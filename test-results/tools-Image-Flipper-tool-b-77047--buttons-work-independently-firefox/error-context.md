# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Flipper tool >> both flip buttons work independently
- Location: e2e/tools.spec.ts:1446:3

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator:  locator('[data-flip-h]')
Expected: "true"
Received: "false"
Timeout:  5000ms

Call log:
  - Expect "toHaveAttribute" with timeout 5000ms
  - waiting for locator('[data-flip-h]')
    13 × locator resolved to <button type="button" data-flip-h="" class="flip-btn" data-active="false" data-astro-cid-yrlrgigr="">…</button>
       - unexpected value "false"

```

```yaml
- button "Flip Horizontal":
  - img
  - text: Flip Horizontal
```

# Test source

```ts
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
> 1452 |     await expect(flipHBtn).toHaveAttribute('data-active', 'true');
       |                            ^ Error: expect(locator).toHaveAttribute(expected) failed
  1453 |     await expect(flipVBtn).toHaveAttribute('data-active', 'false');
  1454 |     await flipVBtn.click();
  1455 |     await expect(flipHBtn).toHaveAttribute('data-active', 'true');
  1456 |     await expect(flipVBtn).toHaveAttribute('data-active', 'true');
  1457 |   });
  1458 | 
  1459 |   test('downloads flipped image', async ({ page }) => {
  1460 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1461 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1462 |     await expect(page.locator('[data-flip-download]')).not.toBeHidden({ timeout: 10000 });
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
```