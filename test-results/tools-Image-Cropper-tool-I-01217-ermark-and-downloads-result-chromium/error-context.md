# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Cropper tool >> Image Watermark tool >> uploads image, applies watermark, and downloads result
- Location: e2e/tools.spec.ts:400:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/watermark/
Call log:
  - navigating to "http://localhost:4321/tools/watermark/", waiting until "load"

```

# Test source

```ts
  301 |     expect(Math.abs(dims.w - 400)).toBeLessThanOrEqual(2);
  302 |   });
  303 | 
  304 |   test('fill mode changes preview', async ({ page }) => {
  305 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  306 |     await uploadViaInput(page, TEST_IMAGE);
  307 |     await waitForImgLoaded(page, '[data-resizer-result]');
  308 | 
  309 |     const resultImg = page.locator('[data-resizer-result]');
  310 |     const fitSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
  311 | 
  312 |     await page.locator('[data-resizer-mode="fill"]').click();
  313 |     await page.waitForFunction(
  314 |       ({ sel, oldSrc }: { sel: string; oldSrc: string }) => {
  315 |         const img = document.querySelector(sel) as HTMLImageElement | null;
  316 |         return img && img.src && img.src !== oldSrc && img.naturalWidth > 0;
  317 |       },
  318 |       { sel: '[data-resizer-result]', oldSrc: fitSrc },
  319 |       { timeout: 15000 }
  320 |     );
  321 | 
  322 |     const fillSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
  323 |     expect(fillSrc).not.toBe(fitSrc);
  324 |   });
  325 | });
  326 | 
  327 | test.describe('Tools directory page', () => {
  328 |   test('tabs switch panels', async ({ page }) => {
  329 |     await page.goto('/image-tools/', { waitUntil: 'load' });
  330 | 
  331 |     const allPanel = page.locator('[data-panel="all"]');
  332 |     const compressPanel = page.locator('[data-panel="compress"]');
  333 | 
  334 |     await expect(allPanel).toBeVisible({ timeout: 10000 });
  335 |     await expect(compressPanel).toBeHidden();
  336 | 
  337 |     const compressTab = page.locator('[data-tab="compress"]');
  338 |     await compressTab.click();
  339 | 
  340 |     await expect(allPanel).toBeHidden();
  341 |     await expect(compressPanel).toBeVisible();
  342 |   });
  343 | });
  344 | 
  345 | test.describe('Image Cropper tool', () => {
  346 |   test('upload zone is visible', async ({ page }) => {
  347 |     await page.goto('/tools/cropper/', { waitUntil: 'load' });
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
> 401 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
      |                  ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/watermark/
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
  474 |     await page.goto('/tools/metadata/', { waitUntil: 'load' });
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
```