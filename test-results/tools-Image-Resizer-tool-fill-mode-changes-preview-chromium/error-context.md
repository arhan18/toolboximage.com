# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Resizer tool >> fill mode changes preview
- Location: e2e/tools.spec.ts:304:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/resizer/
Call log:
  - navigating to "http://localhost:4321/tools/resizer/", waiting until "load"

```

# Test source

```ts
  205 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  206 |     await uploadViaInput(page, TEST_IMAGE);
  207 |     await waitForImgLoaded(page, '[data-resizer-original]');
  208 | 
  209 |     const origDims = await page.evaluate(() => {
  210 |       const img = document.querySelector('[data-resizer-original]') as HTMLImageElement;
  211 |       return { w: img.naturalWidth, h: img.naturalHeight };
  212 |     });
  213 | 
  214 |     const targetWidth = 200;
  215 |     const expectedHeight = Math.round(targetWidth * (origDims.h / origDims.w));
  216 | 
  217 |     const widthInput = page.locator('[data-resizer-width]');
  218 |     await widthInput.fill(String(targetWidth));
  219 |     await page.waitForFunction(
  220 |       ({ sel, tgtW }: { sel: string; tgtW: number }) => {
  221 |         const img = document.querySelector(sel) as HTMLImageElement | null;
  222 |         return img && img.naturalWidth > 0 && Math.abs(img.naturalWidth - tgtW) <= 2;
  223 |       },
  224 |       { sel: '[data-resizer-result]', tgtW: targetWidth },
  225 |       { timeout: 15000 }
  226 |     );
  227 | 
  228 |     const resultDims = await page.evaluate(() => {
  229 |       const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
  230 |       return { w: img.naturalWidth, h: img.naturalHeight };
  231 |     });
  232 |     expect(Math.abs(resultDims.w - targetWidth)).toBeLessThanOrEqual(2);
  233 |     expect(Math.abs(resultDims.h - expectedHeight)).toBeLessThanOrEqual(2);
  234 | 
  235 |     const { suggestedName, buffer } = await captureDownload(
  236 |       page,
  237 |       page.locator('[data-resizer-download-btn]')
  238 |     );
  239 |     expect(suggestedName).toMatch(/\.jpe?g$/i);
  240 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  241 |   });
  242 | 
  243 |   test('rejects invalid file upload', async ({ page }) => {
  244 |     const errors = await collectErrors(page);
  245 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  246 |     await uploadViaInput(page, INVALID_FILE);
  247 |     const errorEl = page.locator('[data-tool-errors]');
  248 |     await expect(errorEl).not.toBeHidden({ timeout: 5000 });
  249 |     expect(errors).toEqual([]);
  250 |   });
  251 | 
  252 |   test('preview shows actual image content (not blank)', async ({ page }) => {
  253 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  254 |     await uploadViaInput(page, TEST_IMAGE);
  255 |     await waitForImgLoaded(page, '[data-resizer-result]');
  256 | 
  257 |     const hasContent = await page.evaluate(() => {
  258 |       const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
  259 |       if (!img || !img.naturalWidth) return false;
  260 |       const c = document.createElement('canvas');
  261 |       c.width = img.naturalWidth;
  262 |       c.height = img.naturalHeight;
  263 |       const ctx = c.getContext('2d')!;
  264 |       ctx.drawImage(img, 0, 0);
  265 |       const data = ctx.getImageData(0, 0, c.width, c.height).data;
  266 |       let nonWhite = 0;
  267 |       const total = data.length / 4;
  268 |       for (let i = 0; i < data.length; i += 4) {
  269 |         if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) nonWhite++;
  270 |       }
  271 |       return nonWhite / total > 0.05;
  272 |     });
  273 |     expect(hasContent).toBe(true);
  274 |   });
  275 | 
  276 |   test('preview updates when dimensions change', async ({ page }) => {
  277 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
  278 |     await uploadViaInput(page, TEST_IMAGE);
  279 |     await waitForImgLoaded(page, '[data-resizer-result]');
  280 | 
  281 |     const resultImg = page.locator('[data-resizer-result]');
  282 |     const firstSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
  283 | 
  284 |     await page.locator('[data-resizer-width]').fill('400');
  285 |     await page.waitForFunction(
  286 |       ({ sel, tgtW }: { sel: string; tgtW: number }) => {
  287 |         const img = document.querySelector(sel) as HTMLImageElement | null;
  288 |         return img && img.naturalWidth > 0 && Math.abs(img.naturalWidth - tgtW) <= 2;
  289 |       },
  290 |       { sel: '[data-resizer-result]', tgtW: 400 },
  291 |       { timeout: 15000 }
  292 |     );
  293 | 
  294 |     const secondSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
  295 |     expect(secondSrc).not.toBe(firstSrc);
  296 | 
  297 |     const dims = await page.evaluate(() => {
  298 |       const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
  299 |       return { w: img.naturalWidth, h: img.naturalHeight };
  300 |     });
  301 |     expect(Math.abs(dims.w - 400)).toBeLessThanOrEqual(2);
  302 |   });
  303 | 
  304 |   test('fill mode changes preview', async ({ page }) => {
> 305 |     await page.goto('/tools/resizer/', { waitUntil: 'load' });
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/resizer/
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
  401 |       await page.goto('/tools/watermark/', { waitUntil: 'load' });
  402 |       await uploadViaInput(page, TEST_IMAGE);
  403 |       await waitForImgLoaded(page, '[data-wm-original-img]');
  404 | 
  405 |       const previewArea = page.locator('[data-wm-preview]');
```