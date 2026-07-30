# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Blur Image Tool >> slider adjusts and value display updates
- Location: e2e/tools.spec.ts:1545:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/blur-image/
Call log:
  - navigating to "http://localhost:4321/tools/blur-image/", waiting until "load"

```

# Test source

```ts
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
> 1546 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
       |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/blur-image/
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
```