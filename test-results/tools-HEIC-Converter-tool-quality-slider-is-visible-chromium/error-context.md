# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> HEIC Converter tool >> quality slider is visible
- Location: e2e/tools.spec.ts:548:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/heic-converter/
Call log:
  - navigating to "http://localhost:4321/tools/heic-converter/", waiting until "load"

```

# Test source

```ts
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
> 549 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/heic-converter/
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
```