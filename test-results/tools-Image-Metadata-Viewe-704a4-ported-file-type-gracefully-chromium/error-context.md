# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Metadata Viewer tool >> handles unsupported file type gracefully
- Location: e2e/tools.spec.ts:472:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/metadata/
Call log:
  - navigating to "http://localhost:4321/tools/metadata/", waiting until "load"

```

# Test source

```ts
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
> 474 |     await page.goto('/tools/metadata/', { waitUntil: 'load' });
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/metadata/
  475 |     await uploadViaInput(page, INVALID_FILE);
  476 |     const resultsSection = page.locator('[data-md-results]');
  477 |     await expect(resultsSection).toBeHidden({ timeout: 5000 });
  478 |     expect(errors).toEqual([]);
  479 |   });
  480 | });
  481 | 
  482 | test.describe('Signature Resizer tool', () => {
  483 |   test('upload zone is visible', async ({ page }) => {
  484 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  485 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  486 |   });
  487 | 
  488 |   test('no console errors on load', async ({ page }) => {
  489 |     const errors = await collectErrors(page);
  490 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  491 |     expect(errors).toEqual([]);
  492 |   });
  493 | 
  494 |   test('preset buttons are visible', async ({ page }) => {
  495 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  496 |     const presets = page.locator('[data-sig-preset]');
  497 |     await expect(presets).toHaveCount(6);
  498 |   });
  499 | 
  500 |   test('background buttons are visible', async ({ page }) => {
  501 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  502 |     await expect(page.locator('[data-sig-bg]')).toHaveCount(2);
  503 |   });
  504 | });
  505 | 
  506 | test.describe('HEIC Converter tool', () => {
  507 |   test('upload zone is visible', async ({ page }) => {
  508 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  509 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  510 |   });
  511 | 
  512 |   test('no console errors on load', async ({ page }) => {
  513 |     const errors = await collectErrors(page);
  514 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  515 |     expect(errors).toEqual([]);
  516 |   });
  517 | 
  518 |   test('format buttons are visible', async ({ page }) => {
  519 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  520 |     const formatBtns = page.locator('[data-heic-format]');
  521 |     await expect(formatBtns).toHaveCount(3);
  522 |   });
  523 | 
  524 |   test('quality slider is visible', async ({ page }) => {
  525 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  526 |     await expect(page.locator('[data-heic-quality]')).toBeVisible({ timeout: 5000 });
  527 |   });
  528 | });
  529 | 
  530 | test.describe('Image to PDF tool', () => {
  531 |   test('upload zone is visible', async ({ page }) => {
  532 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  533 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  534 |   });
  535 | 
  536 |   test('no console errors on load', async ({ page }) => {
  537 |     const errors = await collectErrors(page);
  538 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  539 |     expect(errors).toEqual([]);
  540 |   });
  541 | 
  542 |   test('page size options are visible', async ({ page }) => {
  543 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  544 |     const opts = page.locator('[data-pdf-page-size] [data-pdf-opt]');
  545 |     await expect(opts).toHaveCount(3);
  546 |   });
  547 | 
  548 |   test('uploads image and shows thumbnail', async ({ page }) => {
  549 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  550 |     await uploadViaInput(page, TEST_IMAGE);
  551 | 
  552 |     const thumbGrid = page.locator('[data-pdf-thumb-grid]');
  553 |     await expect(thumbGrid).not.toBeHidden({ timeout: 10000 });
  554 | 
  555 |     const thumbImg = thumbGrid.locator('img');
  556 |     await expect(thumbImg).toHaveCount(1);
  557 | 
  558 |     const downloadSection = page.locator('[data-pdf-download]');
  559 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  560 |   });
  561 | 
  562 |   test('uploads image, generates PDF, and downloads', async ({ page }) => {
  563 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  564 |     await uploadViaInput(page, TEST_IMAGE);
  565 | 
  566 |     await page.locator('[data-pdf-thumb-grid]').waitFor({ state: 'visible', timeout: 10000 });
  567 |     await page.locator('[data-pdf-download]').waitFor({ state: 'visible', timeout: 15000 });
  568 | 
  569 |     const { suggestedName, buffer } = await captureDownload(
  570 |       page,
  571 |       page.locator('[data-pdf-download-btn]')
  572 |     );
  573 |     expect(suggestedName).toMatch(/\.pdf$/i);
  574 |     // PDF magic bytes: %PDF
```