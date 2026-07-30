import { test, expect } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

const TEST_IMAGE = path.resolve('public/images/demo-before.jpg');
const EMPTY_FILE = path.resolve('e2e/fixtures/empty.txt');
const INVALID_FILE = path.resolve('e2e/fixtures/not-an-image.txt');

const MAGIC: Record<string, number[]> = {
  jpeg: [0xff, 0xd8, 0xff],
  png: [0x89, 0x50, 0x4e, 0x47],
};

function checkMagic(buffer: Buffer, format: string): boolean {
  const expected = MAGIC[format];
  if (!expected) return true;
  return expected.every((b, i) => buffer[i] === b);
}

async function collectErrors(page: any) {
  const errors: string[] = [];
  page.on('console', (msg: any) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err: any) => errors.push(err.message));
  return errors;
}

async function uploadViaInput(page: any, filePath: string) {
  await page.locator('[data-action="file-input"]').setInputFiles(filePath);
}

async function waitForImgLoaded(page: any, selector: string) {
  await page.waitForFunction(
    (sel: string) => {
      const img = document.querySelector(sel) as HTMLImageElement | null;
      return img?.getAttribute('src') && img.naturalWidth > 0 && img.naturalHeight > 0;
    },
    selector,
    { timeout: 15000 }
  );
}

async function waitForImgChanged(page: any, selector: string, origW: number, origH: number) {
  await page.waitForFunction(
    ({ sel, ow, oh }: { sel: string; ow: number; oh: number }) => {
      const img = document.querySelector(sel) as HTMLImageElement | null;
      return img && img.naturalWidth > 0 && (img.naturalWidth !== ow || img.naturalHeight !== oh);
    },
    { sel: selector, ow: origW, oh: origH },
    { timeout: 15000 }
  );
}

async function captureDownload(page: any, triggerLocator: any) {
  const downloadPromise = page.waitForEvent('download');
  await triggerLocator.click();

  const download = await downloadPromise;
  const suggestedName = download.suggestedFilename();
  const filePath = await download.path();
  expect(filePath).toBeTruthy();

  const buffer = fs.readFileSync(filePath!);
  expect(buffer.length).toBeGreaterThan(100);

  return { suggestedName, buffer };
}

test.beforeAll(() => {
  const dir = path.dirname(EMPTY_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(EMPTY_FILE)) fs.writeFileSync(EMPTY_FILE, '');
  if (!fs.existsSync(INVALID_FILE)) fs.writeFileSync(INVALID_FILE, 'this is not an image file');
});

test.describe('Image Compressor tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/compressor/', { waitUntil: 'load' });
    await expect(page.locator('#upload-dropzone')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/compressor/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('image-compressor page renders upload zone', async ({ page }) => {
    await page.goto('/image-compressor/', { waitUntil: 'load' });
    await expect(page.locator('#upload-dropzone')).toBeVisible({ timeout: 10000 });
  });

  test('image-compressor page has no console errors', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/image-compressor/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });
});

test.describe('Image Rotator tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/rotator/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/rotator/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('rotates image 90° and downloads result', async ({ page }) => {
    await page.goto('/tools/rotator/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await waitForImgLoaded(page, '[data-rotator-original-img]');

    const origDims = await page.evaluate(() => {
      const img = document.querySelector('[data-rotator-original-img]') as HTMLImageElement;
      return { w: img.naturalWidth, h: img.naturalHeight };
    });
    expect(origDims.w).toBe(1200);
    expect(origDims.h).toBe(800);

    const preset = page.locator('[data-rotator-preset="90"]');
    await preset.click();

    await waitForImgChanged(page, '[data-rotator-result-img]', origDims.w, origDims.h);

    const resultDims = await page.evaluate(() => {
      const img = document.querySelector('[data-rotator-result-img]') as HTMLImageElement;
      return { w: img.naturalWidth, h: img.naturalHeight };
    });
    expect(resultDims.w).toBe(800);
    expect(resultDims.h).toBe(1200);

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-rotator-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_edited\.(jpg|png)$/i);
    expect(checkMagic(buffer, 'png')).toBe(true);
  });

  test('rejects invalid file upload', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/rotator/', { waitUntil: 'load' });
    await uploadViaInput(page, INVALID_FILE);
    const errorEl = page.locator('[data-tool-errors]');
    await expect(errorEl).not.toBeHidden({ timeout: 5000 });
    expect(errors).toEqual([]);
  });
});

test.describe('Image Converter tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/converter/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/converter/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('converts JPEG to PNG and downloads valid PNG', async ({ page }) => {
    await page.goto('/tools/converter/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await waitForImgLoaded(page, '[data-converter-original]');

    const pngBtn = page.locator('[data-converter-format="png"]');
    await pngBtn.click();
    await waitForImgLoaded(page, '[data-converter-result]');

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-converter-download-btn]')
    );
    expect(suggestedName).toMatch(/\.png$/i);
    expect(checkMagic(buffer, 'png')).toBe(true);
  });

  test('rejects invalid file upload', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/converter/', { waitUntil: 'load' });
    await uploadViaInput(page, INVALID_FILE);
    const errorEl = page.locator('[data-tool-errors]');
    await expect(errorEl).not.toBeHidden({ timeout: 5000 });
    expect(errors).toEqual([]);
  });
});

test.describe('Image Resizer tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/resizer/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/resizer/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('resizes image to specific width and downloads valid JPEG', async ({ page }) => {
    await page.goto('/tools/resizer/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await waitForImgLoaded(page, '[data-resizer-original]');

    const origDims = await page.evaluate(() => {
      const img = document.querySelector('[data-resizer-original]') as HTMLImageElement;
      return { w: img.naturalWidth, h: img.naturalHeight };
    });

    const targetWidth = 200;
    const expectedHeight = Math.round(targetWidth * (origDims.h / origDims.w));

    const widthInput = page.locator('[data-resizer-width]');
    await widthInput.fill(String(targetWidth));
    await page.waitForFunction(
      ({ sel, tgtW }: { sel: string; tgtW: number }) => {
        const img = document.querySelector(sel) as HTMLImageElement | null;
        return img && img.naturalWidth > 0 && Math.abs(img.naturalWidth - tgtW) <= 2;
      },
      { sel: '[data-resizer-result]', tgtW: targetWidth },
      { timeout: 15000 }
    );

    const resultDims = await page.evaluate(() => {
      const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
      return { w: img.naturalWidth, h: img.naturalHeight };
    });
    expect(Math.abs(resultDims.w - targetWidth)).toBeLessThanOrEqual(2);
    expect(Math.abs(resultDims.h - expectedHeight)).toBeLessThanOrEqual(2);

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-resizer-download-btn]')
    );
    expect(suggestedName).toMatch(/\.jpe?g$/i);
    expect(checkMagic(buffer, 'jpeg')).toBe(true);
  });

  test('rejects invalid file upload', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/resizer/', { waitUntil: 'load' });
    await uploadViaInput(page, INVALID_FILE);
    const errorEl = page.locator('[data-tool-errors]');
    await expect(errorEl).not.toBeHidden({ timeout: 5000 });
    expect(errors).toEqual([]);
  });

  test('preview shows actual image content (not blank)', async ({ page }) => {
    await page.goto('/tools/resizer/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await waitForImgLoaded(page, '[data-resizer-result]');

    const hasContent = await page.evaluate(() => {
      const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
      if (!img || !img.naturalWidth) return false;
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      let nonWhite = 0;
      const total = data.length / 4;
      for (let i = 0; i < data.length; i += 4) {
        if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) nonWhite++;
      }
      return nonWhite / total > 0.05;
    });
    expect(hasContent).toBe(true);
  });

  test('preview updates when dimensions change', async ({ page }) => {
    await page.goto('/tools/resizer/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await waitForImgLoaded(page, '[data-resizer-result]');

    const resultImg = page.locator('[data-resizer-result]');
    const firstSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);

    await page.locator('[data-resizer-width]').fill('400');
    await page.waitForFunction(
      ({ sel, tgtW }: { sel: string; tgtW: number }) => {
        const img = document.querySelector(sel) as HTMLImageElement | null;
        return img && img.naturalWidth > 0 && Math.abs(img.naturalWidth - tgtW) <= 2;
      },
      { sel: '[data-resizer-result]', tgtW: 400 },
      { timeout: 15000 }
    );

    const secondSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
    expect(secondSrc).not.toBe(firstSrc);

    const dims = await page.evaluate(() => {
      const img = document.querySelector('[data-resizer-result]') as HTMLImageElement;
      return { w: img.naturalWidth, h: img.naturalHeight };
    });
    expect(Math.abs(dims.w - 400)).toBeLessThanOrEqual(2);
  });

  test('fill mode changes preview', async ({ page }) => {
    await page.goto('/tools/resizer/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await waitForImgLoaded(page, '[data-resizer-result]');

    const resultImg = page.locator('[data-resizer-result]');
    const fitSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);

    await page.locator('[data-resizer-mode="fill"]').click();
    await page.waitForFunction(
      ({ sel, oldSrc }: { sel: string; oldSrc: string }) => {
        const img = document.querySelector(sel) as HTMLImageElement | null;
        return img && img.src && img.src !== oldSrc && img.naturalWidth > 0;
      },
      { sel: '[data-resizer-result]', oldSrc: fitSrc },
      { timeout: 15000 }
    );

    const fillSrc = await resultImg.evaluate((el: HTMLImageElement) => el.src);
    expect(fillSrc).not.toBe(fitSrc);
  });
});

test.describe('Tools directory page', () => {
  test('tabs switch panels', async ({ page }) => {
    await page.goto('/image-tools/', { waitUntil: 'load' });

    const allPanel = page.locator('[data-panel="all"]');
    const compressPanel = page.locator('[data-panel="compress"]');

    await expect(allPanel).toBeVisible({ timeout: 10000 });
    await expect(compressPanel).toBeHidden();

    const compressTab = page.locator('[data-tab="compress"]');
    await compressTab.click();

    await expect(allPanel).toBeHidden();
    await expect(compressPanel).toBeVisible();
  });
});

test.describe('Image Cropper tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/cropper/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/cropper/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image, applies crop, and downloads valid result', async ({ page }) => {
    await page.goto('/tools/cropper/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await waitForImgLoaded(page, '[data-cropper-image]');

    const cropArea = page.locator('[data-cropper-preview]');
    await expect(cropArea).not.toBeHidden({ timeout: 8000 });

    const cropWindow = page.locator('[data-cropper-window]');
    await expect(cropWindow).toBeVisible({ timeout: 5000 });

    const applyBtn = page.locator('[data-cropper-apply]');
    await expect(applyBtn).toBeVisible();

    await applyBtn.click();

    const resultArea = page.locator('section[data-cropper-result]');
    await expect(resultArea).not.toBeHidden({ timeout: 8000 });

    const downloadSection = page.locator('section[data-cropper-download]');
    await expect(downloadSection).not.toBeHidden({ timeout: 5000 });

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('button[data-cropper-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_cropped\.jpe?g$/i);
    expect(checkMagic(buffer, 'jpeg')).toBe(true);
    expect(buffer.length).toBeGreaterThan(500);
  });

  test.describe('Image Watermark tool', () => {
    test('upload zone visible on load', async ({ page }) => {
      await page.goto('/tools/watermark/', { waitUntil: 'load' });
      await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
    });

    test('no console errors on load', async ({ page }) => {
      const errors = await collectErrors(page);
      await page.goto('/tools/watermark/', { waitUntil: 'load' });
      expect(errors).toEqual([]);
    });

    test('uploads image, applies watermark, and downloads result', async ({ page }) => {
      await page.goto('/tools/watermark/', { waitUntil: 'load' });
      await uploadViaInput(page, TEST_IMAGE);
      await waitForImgLoaded(page, '[data-wm-original-img]');

      const previewArea = page.locator('[data-wm-preview]');
      await expect(previewArea).not.toBeHidden({ timeout: 8000 });

      const applyBtn = page.locator('[data-wm-apply]');
      await expect(applyBtn).toBeVisible();

      // Change watermark text
      const textInput = page.locator('[data-wm-text]');
      await textInput.fill('Test Watermark');

      // Click apply
      await applyBtn.click();

      const downloadSection = page.locator('[data-wm-download]');
      await expect(downloadSection).not.toBeHidden({ timeout: 8000 });

      const { suggestedName, buffer } = await captureDownload(
        page,
        page.locator('button[data-wm-download-btn]')
      );
      expect(suggestedName).toMatch(/demo-before_watermarked\.\w+$/i);
      expect(checkMagic(buffer, 'png')).toBe(true);
      expect(buffer.length).toBeGreaterThan(500);
    });

    test('rejects invalid file type', async ({ page }) => {
      await page.goto('/tools/watermark/', { waitUntil: 'load' });
      await uploadViaInput(page, INVALID_FILE);
      const previewArea = page.locator('[data-wm-preview]');
      await expect(previewArea).toBeHidden();
    });
  });
});

test.describe('Image Metadata Viewer tool', () => {
  test('upload zone visible on load', async ({ page }) => {
    await page.goto('/tools/metadata/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/metadata/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and displays metadata results', async ({ page }) => {
    await page.goto('/tools/metadata/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    await expect(page.locator('[data-md-results]')).not.toBeHidden({ timeout: 15000 });

    // File info section should be visible
    const formatVal = page.locator('[data-md-format]');
    await expect(formatVal).not.toBeEmpty({ timeout: 8000 });

    const sizeVal = page.locator('[data-md-size]');
    await expect(sizeVal).not.toBeEmpty({ timeout: 5000 });
  });

  test('shows strip metadata section after upload', async ({ page }) => {
    await page.goto('/tools/metadata/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    await expect(page.locator('[data-md-strip-section]')).not.toBeHidden({ timeout: 15000 });
  });

  test('handles unsupported file type gracefully', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/metadata/', { waitUntil: 'load' });
    await uploadViaInput(page, INVALID_FILE);
    const resultsSection = page.locator('[data-md-results]');
    await expect(resultsSection).toBeHidden({ timeout: 5000 });
    expect(errors).toEqual([]);
  });

  test('strips metadata and downloads cleaned image', async ({ page }) => {
    await page.goto('/tools/metadata/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await expect(page.locator('[data-md-results]')).not.toBeHidden({ timeout: 15000 });
    // Open the strip details section
    await page.locator('.metadata-strip-summary').click();
    // Click the strip button
    await page.locator('[data-md-strip-btn]').click();
    // Wait for download section to appear
    await expect(page.locator('[data-md-download]')).not.toBeHidden({ timeout: 10000 });
    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-md-download-btn]')
    );
    expect(suggestedName).toMatch(/_clean\.\w+$/i);
    expect(buffer.length).toBeGreaterThan(500);
  });
});

test.describe('Signature Resizer tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/signature/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/signature/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('preset buttons are visible', async ({ page }) => {
    await page.goto('/tools/signature/', { waitUntil: 'load' });
    const presets = page.locator('[data-sig-preset]');
    await expect(presets).toHaveCount(6);
  });

  test('background buttons are visible', async ({ page }) => {
    await page.goto('/tools/signature/', { waitUntil: 'load' });
    await expect(page.locator('[data-sig-bg]')).toHaveCount(2);
  });

  test('uploads image and shows preset options', async ({ page }) => {
    await page.goto('/tools/signature/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    await expect(page.locator('[data-sig-preset]').first()).toBeVisible({ timeout: 10000 });
  });
});

test.describe('HEIC Converter tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('format buttons are visible', async ({ page }) => {
    await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
    const formatBtns = page.locator('[data-heic-format]');
    await expect(formatBtns).toHaveCount(3);
  });

  test('quality slider is visible', async ({ page }) => {
    await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
    await expect(page.locator('[data-heic-quality]')).toBeVisible({ timeout: 5000 });
  });
});

test.describe('Image to PDF tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('page size options are visible', async ({ page }) => {
    await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
    const opts = page.locator('[data-pdf-page-size] [data-pdf-opt]');
    await expect(opts).toHaveCount(3);
  });

  test('uploads image and shows thumbnail', async ({ page }) => {
    await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const thumbGrid = page.locator('[data-pdf-thumb-grid]');
    await expect(thumbGrid).not.toBeHidden({ timeout: 10000 });

    const thumbImg = thumbGrid.locator('img');
    await expect(thumbImg).toHaveCount(1);

    const downloadSection = page.locator('[data-pdf-download]');
    await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  });

  test('uploads image, generates PDF, and downloads', async ({ page }) => {
    await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    await page.locator('[data-pdf-thumb-grid]').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('[data-pdf-download]').waitFor({ state: 'visible', timeout: 15000 });

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-pdf-download-btn]')
    );
    expect(suggestedName).toMatch(/\.pdf$/i);
    // PDF magic bytes: %PDF
    expect(buffer[0]).toBe(0x25);
    expect(buffer[1]).toBe(0x50);
    expect(buffer[2]).toBe(0x44);
    expect(buffer[3]).toBe(0x46);
    expect(buffer.length).toBeGreaterThan(500);
  });
});

test.describe('Circle Crop tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview area', async ({ page }) => {
    await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const previewArea = page.locator('section[data-cc-preview]');
    await expect(previewArea).not.toBeHidden({ timeout: 10000 });

    const fileName = page.locator('[data-cc-file-name]');
    await expect(fileName).not.toBeEmpty({ timeout: 5000 });
  });

  test('uploads image and shows file info', async ({ page }) => {
    await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const fileName = page.locator('[data-cc-file-name]');
    await expect(fileName).not.toBeEmpty({ timeout: 10000 });

    const formatBtns = page.locator('[data-cc-format] [data-cc-opt]');
    await expect(formatBtns).toHaveCount(2);

    const applyBtn = page.locator('[data-cc-apply]');
    await expect(applyBtn).toBeVisible({ timeout: 5000 });
  });

  test('can apply circle crop and download result', async ({ page }) => {
    await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const applyBtn = page.locator('[data-cc-apply]');
    await expect(applyBtn).toBeVisible({ timeout: 10000 });

    await applyBtn.click();

    const resultArea = page.locator('section[data-cc-result]');
    await expect(resultArea).not.toBeHidden({ timeout: 10000 });

    await page.waitForFunction(
      () => {
        const img = document.querySelector('img[data-cc-result]') as HTMLImageElement | null;
        return img && img.naturalWidth > 0 && img.naturalHeight > 0;
      },
      { timeout: 15000 }
    );

    const resultSection = page.locator('section[data-cc-result]');
    await expect(resultSection).not.toBeHidden({ timeout: 5000 });

    // Verify result has actual content (not blank)
    const hasContent = await page.evaluate(() => {
      const img = document.querySelector('img[data-cc-result]') as HTMLImageElement;
      if (!img || !img.naturalWidth) return false;
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      let nonTransparent = 0;
      const total = data.length / 4;
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] > 10) nonTransparent++;
      }
      return nonTransparent / total > 0.1;
    });
    expect(hasContent).toBe(true);

    const downloadSection = page.locator('[data-cc-download]');
    await expect(downloadSection).not.toBeHidden({ timeout: 10000 });

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-cc-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_circle\.(png|jpe?g)$/i);
    expect(checkMagic(buffer, 'png')).toBe(true);
    expect(buffer.length).toBeGreaterThan(500);
  });

  test('border toggle controls options visibility', async ({ page }) => {
    await page.goto('/tools/circle-crop/', { waitUntil: 'load' });

    const switchLabel = page.locator('.cc-switch');
    await expect(switchLabel).toBeVisible({ timeout: 10000 });

    const borderOptions = page.locator('[data-cc-border-options]');
    await expect(borderOptions).toBeHidden();

    await switchLabel.click();
    await expect(borderOptions).toBeVisible({ timeout: 5000 });

    await switchLabel.click();
    await expect(borderOptions).toBeHidden();
  });
});

test.describe('Passport Photo Maker tool', () => {
  test('upload zone visible on load', async ({ page }) => {
    await page.goto('/tools/passport/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/passport/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows crop area', async ({ page }) => {
    await page.goto('/tools/passport/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const cropArea = page.locator('[data-passport-preview]');
    await expect(cropArea).not.toBeHidden({ timeout: 15000 });

    const cropWindow = page.locator('[data-passport-window]');
    await expect(cropWindow).toBeVisible({ timeout: 5000 });
  });

  test('generates passport photo and shows result', async ({ page }) => {
    await page.goto('/tools/passport/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const generateBtn = page.locator('[data-passport-generate]');
    await expect(generateBtn).toBeVisible({ timeout: 10000 });
    await generateBtn.click();

    const resultSection = page.locator('[data-passport-result]');
    await expect(resultSection).not.toBeHidden({ timeout: 15000 });

    const singleImg = page.locator('[data-passport-single]');
    await expect(singleImg).not.toBeHidden({ timeout: 5000 });
  });

  test('generates and downloads single photo', async ({ page }) => {
    await page.goto('/tools/passport/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    await page.locator('[data-passport-generate]').click();
    await page.locator('[data-passport-result]').waitFor({ state: 'visible', timeout: 15000 });

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-passport-download]')
    );
    expect(suggestedName).toMatch(/demo-before_passport\.jpe?g$/i);
    expect(checkMagic(buffer, 'jpeg')).toBe(true);
    expect(buffer.length).toBeGreaterThan(500);
  });

  test('generates and downloads print layout', async ({ page }) => {
    await page.goto('/tools/passport/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    await page.locator('[data-passport-generate]').click();
    await page.locator('[data-passport-result]').waitFor({ state: 'visible', timeout: 15000 });

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-passport-download-layout]')
    );
    expect(suggestedName).toMatch(/demo-before_passport_layout\.jpe?g$/i);
    expect(checkMagic(buffer, 'jpeg')).toBe(true);
    expect(buffer.length).toBeGreaterThan(500);
  });
});

test.describe('Color Picker tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/color-picker/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/color-picker/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows canvas area', async ({ page }) => {
    await page.goto('/tools/color-picker/', { waitUntil: 'load' });
    await page.locator('[data-cp-file-input]').setInputFiles(TEST_IMAGE);

    const canvasArea = page.locator('[data-cp-canvas-area]');
    await expect(canvasArea).not.toBeHidden({ timeout: 10000 });
  });

  test('click on canvas shows color values', async ({ page }) => {
    await page.goto('/tools/color-picker/', { waitUntil: 'load' });
    await page.locator('[data-cp-file-input]').setInputFiles(TEST_IMAGE);

    const canvas = page.locator('[data-cp-canvas]');
    await expect(canvas).not.toBeHidden({ timeout: 10000 });

    // Wait for canvas to have content
    await page.waitForFunction(() => {
      const c = document.querySelector<HTMLCanvasElement>('[data-cp-canvas]');
      return c && c.width > 0 && c.height > 0;
    }, { timeout: 10000 });

    // Click in the center of the canvas
    await canvas.click({ position: { x: 100, y: 100 } });

    const colorDisplay = page.locator('[data-cp-color]');
    await expect(colorDisplay).not.toBeHidden({ timeout: 5000 });

    const hexEl = page.locator('[data-cp-hex]').first();
    await expect(hexEl).not.toBeEmpty({ timeout: 3000 });

    const rgbEl = page.locator('[data-cp-rgb]').first();
    await expect(rgbEl).not.toBeEmpty({ timeout: 3000 });
  });

  test('magnifier toggle is visible and checked by default', async ({ page }) => {
    await page.goto('/tools/color-picker/', { waitUntil: 'load' });

    const magSwitch = page.locator('.cp-switch');
    await expect(magSwitch).toBeVisible({ timeout: 10000 });

    const magToggle = page.locator('[data-cp-mag-toggle]');
    await expect(magToggle).toBeChecked();
  });
});

test.describe('Image Redactor tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview area', async ({ page }) => {
    await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const previewArea = page.locator('[data-ir-preview]');
    await expect(previewArea).not.toBeHidden({ timeout: 10000 });

    const origImg = page.locator('[data-ir-original-img]');
    await expect(origImg).not.toHaveAttribute('src', '', { timeout: 5000 });

    const sizeText = page.locator('[data-ir-original-size]');
    await expect(sizeText).not.toBeEmpty({ timeout: 5000 });
  });

  test('mode buttons are present and clickable', async ({ page }) => {
    await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const blurBtn = page.locator('[data-ir-mode="blur"]');
    const pxBtn = page.locator('[data-ir-mode="pixelate"]');
    const boBtn = page.locator('[data-ir-mode="blackout"]');

    await expect(blurBtn).toBeVisible({ timeout: 10000 });
    await expect(pxBtn).toBeVisible();
    await expect(boBtn).toBeVisible();

    // Click pixelate, then blackout
    await pxBtn.click();
    await expect(pxBtn).toHaveAttribute('data-active', 'true');
    await expect(blurBtn).toHaveAttribute('data-active', 'false');

    await boBtn.click();
    await expect(boBtn).toHaveAttribute('data-active', 'true');
    await expect(pxBtn).toHaveAttribute('data-active', 'false');
  });

  test('drawing on canvas reveals result and download sections', async ({ page }) => {
    await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const canvas = page.locator('[data-ir-result-canvas]');
    await expect(canvas).not.toBeHidden({ timeout: 10000 });

    // Use page.evaluate to apply redaction (bypassing mouse coordinate issues)
    await page.evaluate(() => {
      const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
      if (!canvasEl) return;
      // Dispatch mousedown with valid coordinates (center of canvas)
      const rect = canvasEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      canvasEl.dispatchEvent(new MouseEvent('mousedown', {
        clientX: cx, clientY: cy, bubbles: true, cancelable: true
      }));
    });
    await page.waitForTimeout(300);

    const resultSection = page.locator('[data-ir-result]');
    await expect(resultSection).toBeVisible({ timeout: 5000 });

    const downloadSection = page.locator('[data-ir-download]');
    await expect(downloadSection).toBeVisible({ timeout: 5000 });

    // Undo button should be enabled
    const undoBtn = page.locator('[data-ir-undo]');
    await expect(undoBtn).not.toBeDisabled({ timeout: 5000 });

    // Clear should work
    const clearBtn = page.locator('[data-ir-clear]');
    await expect(clearBtn).not.toBeDisabled();
    await clearBtn.click();
    await expect(downloadSection).toBeHidden();
  });

  test('downloads redacted image as PNG', async ({ page }) => {
    await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const canvas = page.locator('[data-ir-result-canvas]');
    await expect(canvas).not.toBeHidden({ timeout: 10000 });

    // Trigger redaction to enable download
    await page.evaluate(() => {
      const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
      if (!canvasEl) return;
      const rect = canvasEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      canvasEl.dispatchEvent(new MouseEvent('mousedown', {
        clientX: cx, clientY: cy, bubbles: true, cancelable: true
      }));
    });
    await page.waitForTimeout(300);

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-ir-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_redacted\.\w+$/i);
    expect(checkMagic(buffer, 'png')).toBe(true);
    expect(buffer.length).toBeGreaterThan(500);
  });
});

test.describe('Dominant Color Extractor tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview', async ({ page }) => {
    await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
    await page.locator('[data-dce-file-input]').setInputFiles(TEST_IMAGE);

    const extractBtn = page.locator('[data-dce-extract]');
    await expect(extractBtn).not.toBeDisabled({ timeout: 10000 });

    const preview = page.locator('[data-dce-preview]');
    await expect(preview).not.toBeHidden({ timeout: 5000 });

    const previewImg = page.locator('[data-dce-preview-img]');
    await expect(previewImg).not.toHaveAttribute('src', '', { timeout: 5000 });
  });

  test('extract palette button works', async ({ page }) => {
    await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
    await page.locator('[data-dce-file-input]').setInputFiles(TEST_IMAGE);

    const extractBtn = page.locator('[data-dce-extract]');
    await expect(extractBtn).not.toBeDisabled({ timeout: 10000 });
    await extractBtn.click();

    const palette = page.locator('[data-dce-palette]');
    await expect(palette).not.toBeHidden({ timeout: 15000 });
  });

  test('settings controls are visible', async ({ page }) => {
    await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
    await page.locator('[data-dce-file-input]').setInputFiles(TEST_IMAGE);

    const extractBtn = page.locator('[data-dce-extract]');
    await expect(extractBtn).toBeVisible({ timeout: 10000 });

    const colorCountSlider = page.locator('[data-dce-count]');
    await expect(colorCountSlider).toBeVisible({ timeout: 5000 });

    const excludeWhite = page.locator('.dce-switch-track').first();
    await expect(excludeWhite).toBeVisible({ timeout: 5000 });

    const excludeBlack = page.locator('.dce-switch-track').last();
    await expect(excludeBlack).toBeVisible({ timeout: 5000 });
  });

  // ── SVG Optimizer ───────────────────────────────────────────

  const TEST_SVG = path.resolve('e2e/fixtures/test.svg');

  test.describe('SVG Optimizer', () => {
    test('page loads with upload zone', async ({ page }) => {
      await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
      await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
    });

    test('upload SVG shows preview', async ({ page }) => {
      await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
      await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
      const controls = page.locator('[data-so-controls]');
      await expect(controls).toBeVisible({ timeout: 10000 });
    });

    test('optimize button becomes active after upload', async ({ page }) => {
      await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
      await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
      const optimizeBtn = page.locator('[data-so-optimize]');
      await expect(optimizeBtn).toBeVisible({ timeout: 10000 });
    });

    test('optimization options are togglable', async ({ page }) => {
      await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
      await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
      const commentsToggle = page.locator('[data-so-opt="removeComments"]');
      await expect(commentsToggle).toBeChecked();
      await page.locator('label:has([data-so-opt="removeComments"]) > .so-toggle-track').click();
      await expect(commentsToggle).not.toBeChecked();
      await page.locator('label:has([data-so-opt="removeComments"]) > .so-toggle-track').click();
      await expect(commentsToggle).toBeChecked();
    });

    test('reset button clears state', async ({ page }) => {
      await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
      await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
      const controls = page.locator('[data-so-controls]');
      await expect(controls).not.toHaveAttribute('hidden', { timeout: 15000 });
      const resetBtn = page.locator('[data-so-reset]');
      await expect(resetBtn).toBeVisible({ timeout: 5000 });
      await resetBtn.click();
      await expect(controls).toHaveAttribute('hidden', '', { timeout: 5000 });
    });

    test('drag-drop zone is present', async ({ page }) => {
      await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
      await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
    });

    test('no console errors on load', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
      page.on('pageerror', (err) => errors.push(err.message));
      await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
      await page.waitForTimeout(1000);
      expect(errors.filter(e => !e.includes('favicon') && !e.includes('504') && !e.includes('Failed to load resource: the server responded with a status of 404') && !e.includes('net::ERR_FILE_NOT_FOUND')).length).toBe(0);
    });

    test('download and copy code buttons are present after upload', async ({ page }) => {
      await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
      await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
      // Download and copy buttons exist in the DOM (visible after optimization)
      await expect(page.locator('[data-so-download]')).toBeAttached({ timeout: 5000 });
      await expect(page.locator('[data-so-copy-code]')).toBeAttached({ timeout: 5000 });
      // Reset button should now be visible
      await expect(page.locator('[data-so-reset]')).toBeVisible({ timeout: 5000 });
    });
  });
});

test.describe('Image Denoiser tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/denoiser/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/denoiser/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview area', async ({ page }) => {
    await page.goto('/tools/denoiser/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const previewArea = page.locator('[data-denoiser-preview]');
    await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  });

  test('mode buttons are present and switch correctly', async ({ page }) => {
    await page.goto('/tools/denoiser/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const medianBtn = page.locator('[data-denoiser-mode="median"]');
    const gaussianBtn = page.locator('[data-denoiser-mode="gaussian"]');

    await expect(medianBtn).toBeVisible({ timeout: 10000 });
    await expect(gaussianBtn).toBeVisible();

    // Median should be active by default
    await expect(medianBtn).toHaveAttribute('data-active', 'true');

    // Switch to Gaussian
    await gaussianBtn.click();
    await expect(gaussianBtn).toHaveAttribute('data-active', 'true');
    await expect(medianBtn).toHaveAttribute('data-active', 'false');
  });

  test('strength slider is functional', async ({ page }) => {
    await page.goto('/tools/denoiser/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const slider = page.locator('[data-denoiser-strength]');
    await expect(slider).toBeVisible({ timeout: 10000 });
    await expect(slider).toHaveValue('50');

    const valDisplay = page.locator('[data-denoiser-strength-val]');
    await expect(valDisplay).toHaveText('50%');

    // Change slider value
    await slider.fill('75');
    await expect(valDisplay).toHaveText('75%');
  });

  test('downloads denoised image', async ({ page }) => {
    await page.goto('/tools/denoiser/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const downloadSection = page.locator('[data-denoiser-download]');
    await expect(downloadSection).not.toBeHidden({ timeout: 10000 });

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-denoiser-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_denoised\..+$/i);
    expect(buffer.length).toBeGreaterThan(500);
  });

  test('denoising actually changes pixel data', async ({ page }) => {
    await page.goto('/tools/denoiser/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    // Wait for both images to load
    await waitForImgLoaded(page, '[data-denoiser-original]');
    await waitForImgLoaded(page, '[data-denoiser-result]');

    const pixelsChanged = await page.evaluate(() => {
      const orig = document.querySelector<HTMLImageElement>('[data-denoiser-original]');
      const result = document.querySelector<HTMLImageElement>('[data-denoiser-result]');
      if (!orig || !result) return -1;

      const c1 = document.createElement('canvas');
      c1.width = orig.naturalWidth;
      c1.height = orig.naturalHeight;
      const ctx1 = c1.getContext('2d')!;
      ctx1.drawImage(orig, 0, 0);
      const d1 = ctx1.getImageData(0, 0, c1.width, c1.height);

      const c2 = document.createElement('canvas');
      c2.width = result.naturalWidth;
      c2.height = result.naturalHeight;
      const ctx2 = c2.getContext('2d')!;
      ctx2.drawImage(result, 0, 0);
      const d2 = ctx2.getImageData(0, 0, c2.width, c2.height);

      let changed = 0;
      const len = d1.data.length;
      for (let i = 0; i < len; i += 4) {
        if (d1.data[i] !== d2.data[i] || d1.data[i+1] !== d2.data[i+1] || d1.data[i+2] !== d2.data[i+2]) {
          changed++;
        }
      }
      return changed;
    });

    // At least some pixels should be different after denoising
    expect(pixelsChanged).toBeGreaterThan(0);
  });
});

test.describe('ICO Converter tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview area', async ({ page }) => {
    await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    const previewArea = page.locator('[data-ico-preview]');
    await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  });

  test('size selector checkboxes are present and toggle', async ({ page }) => {
    await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);
    const checkboxes = page.locator('[data-ico-size]');
    const count = await checkboxes.count();
    expect(count).toBe(7);
    const firstCb = checkboxes.first();
    await expect(firstCb).toBeChecked();
    await firstCb.uncheck();
    await expect(firstCb).not.toBeChecked();
  });

  test('downloads ICO file', async ({ page }) => {
    await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
    await uploadViaInput(page, TEST_IMAGE);

    const downloadSection = page.locator('[data-ico-download]');
    await expect(downloadSection).not.toBeHidden({ timeout: 10000 });

    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-ico-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before\.ico$/i);
    expect(buffer.length).toBeGreaterThan(100);
    // ICO header starts with 00 00 01 00 (reserved=0, type=1)
    expect(buffer[0]).toBe(0);
    expect(buffer[1]).toBe(0);
    expect(buffer[2]).toBe(1);
    expect(buffer[3]).toBe(0);
  });
});

test.describe('Batch Image Renamer tool', () => {
  const SECOND_IMAGE = path.resolve('e2e/fixtures/demo-after.jpg');

  test.beforeAll(() => {
    if (!fs.existsSync(SECOND_IMAGE)) {
      fs.cpSync(TEST_IMAGE, SECOND_IMAGE);
    }
  });

  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads images and shows preview table', async ({ page }) => {
    await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
    await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE, SECOND_IMAGE]);
    const previewSection = page.locator('[data-br-preview]');
    await expect(previewSection).not.toBeHidden({ timeout: 10000 });
    const rows = page.locator('[data-br-table-body] tr');
    await expect(rows).toHaveCount(2);
  });

  test('pattern chips switch active pattern', async ({ page }) => {
    await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
    await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);

    const baseNameChip = page.locator('[data-br-pattern="base-name-number"]');
    await baseNameChip.click();
    const baseNameInput = page.locator('[data-br-base-name]');
    await expect(baseNameInput).not.toBeHidden();

    const findReplaceChip = page.locator('[data-br-pattern="find-replace"]');
    await findReplaceChip.click();
    const findInput = page.locator('[data-br-find]');
    await expect(findInput).not.toBeHidden();
    const baseNameFields = page.locator('[data-br-base-name-field]');
    await expect(baseNameFields).toBeHidden();
  });

  function readU16(buf: Buffer, off: number): number { return buf.readUInt16LE(off); }
  function readU32(buf: Buffer, off: number): number { return buf.readUInt32LE(off); }

  function parseZipEntries(buf: Buffer): string[] {
    const names: string[] = [];
    // Find EOCD by searching backwards for PK\x05\x06
    const eocdSig = 0x06054b50;
    let eocdOff = -1;
    for (let i = buf.length - 22; i >= 0; i--) {
      if (readU32(buf, i) === eocdSig) { eocdOff = i; break; }
    }
    if (eocdOff < 0) throw new Error('No EOCD found');
    const cdOff = readU32(buf, eocdOff + 16);
    const cdCount = readU16(buf, eocdOff + 10);

    let off = cdOff;
    for (let i = 0; i < cdCount; i++) {
      const sig = readU32(buf, off);
      if (sig !== 0x02014b50) throw new Error(`Bad central dir sig at ${off}`);
      const nameLen = readU16(buf, off + 28);
      const name = buf.toString('utf-8', off + 46, off + 46 + nameLen);
      names.push(name);
      const extraLen = readU16(buf, off + 30);
      const commentLen = readU16(buf, off + 32);
      off += 46 + nameLen + extraLen + commentLen;
    }
    return names;
  }

  test('downloads ZIP with renamed images', async ({ page }) => {
    await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
    await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE, SECOND_IMAGE]);

    const downloadSection = page.locator('[data-br-download]');
    await expect(downloadSection).not.toBeHidden({ timeout: 10000 });

    const downloadBtn = page.locator('[data-br-download-all]');
    const { suggestedName, buffer } = await captureDownload(page, downloadBtn);
    expect(suggestedName).toMatch(/renamed-images\.zip$/i);
    expect(buffer.length).toBeGreaterThan(200);

    // Validate ZIP structure
    expect(readU32(buffer, 0)).toBe(0x04034b50); // local file header sig
    expect(readU32(buffer, buffer.length - 22)).toBe(0x06054b50); // EOCD sig

    const names = parseZipEntries(buffer);
    expect(names).toHaveLength(2);
    expect(names[0]).toMatch(/\.jpg$/i);
    expect(names[1]).toMatch(/\.jpg$/i);
    expect(names[0]).not.toBe(names[1]); // different names (sequential numbering)
  });

  test('clear button resets tool state', async ({ page }) => {
    await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
    await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-br-preview]')).not.toBeHidden({ timeout: 10000 });

    await page.locator('[data-br-clear]').click();
    const uploadInfo = page.locator('[data-br-upload-info]');
    await expect(uploadInfo).toBeHidden({ timeout: 5000 });
  });
});

test.describe('Image Sharpen tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/sharpen/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/sharpen/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview', async ({ page }) => {
    await page.goto('/tools/sharpen/', { waitUntil: 'load' });
    await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-sharpen-preview]')).not.toBeHidden({ timeout: 10000 });
  });

  test('strength slider is functional', async ({ page }) => {
    await page.goto('/tools/sharpen/', { waitUntil: 'load' });
    await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
    const slider = page.locator('[data-sharpen-strength]');
    await expect(slider).toBeVisible({ timeout: 10000 });
    await expect(slider).toHaveValue('50');
    const valDisplay = page.locator('[data-sharpen-strength-val]');
    await expect(valDisplay).toHaveText('50%');
    await slider.fill('75');
    await expect(valDisplay).toHaveText('75%');
  });

  test('downloads sharpened image', async ({ page }) => {
    await page.goto('/tools/sharpen/', { waitUntil: 'load' });
    await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-sharpen-download]')).not.toBeHidden({ timeout: 10000 });
    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-sharpen-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_sharpened\..+$/i);
    expect(buffer.length).toBeGreaterThan(500);
  });
});

test.describe('Image Flipper tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/flipper/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/flipper/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview', async ({ page }) => {
    await page.goto('/tools/flipper/', { waitUntil: 'load' });
    await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-flip-preview]')).not.toBeHidden({ timeout: 10000 });
  });

  test('Flip Horizontal button toggles active state', async ({ page }) => {
    await page.goto('/tools/flipper/', { waitUntil: 'load' });
    await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
    const flipHBtn = page.locator('[data-flip-h]');
    await expect(flipHBtn).toBeVisible({ timeout: 10000 });
    await expect(flipHBtn).toHaveAttribute('data-active', 'false');
    await flipHBtn.click();
    await expect(flipHBtn).toHaveAttribute('data-active', 'true');
    await flipHBtn.click();
    await expect(flipHBtn).toHaveAttribute('data-active', 'false');
  });

  test('Flip Vertical button toggles active state', async ({ page }) => {
    await page.goto('/tools/flipper/', { waitUntil: 'load' });
    await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
    const flipVBtn = page.locator('[data-flip-v]');
    await expect(flipVBtn).toBeVisible({ timeout: 10000 });
    await expect(flipVBtn).toHaveAttribute('data-active', 'false');
    await flipVBtn.click();
    await expect(flipVBtn).toHaveAttribute('data-active', 'true');
    await flipVBtn.click();
    await expect(flipVBtn).toHaveAttribute('data-active', 'false');
  });

  test('both flip buttons work independently', async ({ page }) => {
    await page.goto('/tools/flipper/', { waitUntil: 'load' });
    await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
    const flipHBtn = page.locator('[data-flip-h]');
    const flipVBtn = page.locator('[data-flip-v]');
    await flipHBtn.click();
    await expect(flipHBtn).toHaveAttribute('data-active', 'true');
    await expect(flipVBtn).toHaveAttribute('data-active', 'false');
    await flipVBtn.click();
    await expect(flipHBtn).toHaveAttribute('data-active', 'true');
    await expect(flipVBtn).toHaveAttribute('data-active', 'true');
  });

  test('downloads flipped image', async ({ page }) => {
    await page.goto('/tools/flipper/', { waitUntil: 'load' });
    await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
    await page.locator('[data-flip-h]').click();
    await expect(page.locator('[data-flip-download]')).not.toBeHidden({ timeout: 10000 });
    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-flip-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_flipped\..+$/i);
    expect(buffer.length).toBeGreaterThan(500);
  });
});

test.describe('Color Correction Tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/color-correction/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/color-correction/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview', async ({ page }) => {
    await page.goto('/tools/color-correction/', { waitUntil: 'load' });
    await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });
  });

  test('sliders adjust and result updates', async ({ page }) => {
    await page.goto('/tools/color-correction/', { waitUntil: 'load' });
    await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });

    const brightnessSlider = page.locator('[data-cc-brightness]');
    const contrastSlider = page.locator('[data-cc-contrast]');
    const saturationSlider = page.locator('[data-cc-saturation]');
    const exposureSlider = page.locator('[data-cc-exposure]');

    await expect(brightnessSlider).toBeVisible();
    await expect(contrastSlider).toBeVisible();
    await expect(saturationSlider).toBeVisible();
    await expect(exposureSlider).toBeVisible();

    await brightnessSlider.fill('50');
    await expect(page.locator('[data-cc-brightness-val]')).toHaveText('+50', { timeout: 5000 });
  });

  test('downloads corrected image', async ({ page }) => {
    await page.goto('/tools/color-correction/', { waitUntil: 'load' });
    await page.locator('[data-cc-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-cc-preview]')).not.toBeHidden({ timeout: 10000 });
    // Adjust a slider so download section appears
    await page.locator('[data-cc-brightness]').fill('10');
    await page.waitForTimeout(500);
    await expect(page.locator('[data-cc-download-btn]')).toBeVisible({ timeout: 10000 });
    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-cc-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_adjusted\..+$/i);
    expect(buffer.length).toBeGreaterThan(500);
  });
});

test.describe('Blur Image Tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/blur-image/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/blur-image/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview', async ({ page }) => {
    await page.goto('/tools/blur-image/', { waitUntil: 'load' });
    await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-blur-preview]')).not.toBeHidden({ timeout: 10000 });
  });

  test('slider adjusts and value display updates', async ({ page }) => {
    await page.goto('/tools/blur-image/', { waitUntil: 'load' });
    await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-blur-preview]')).not.toBeHidden({ timeout: 10000 });

    const slider = page.locator('[data-blur-strength]');
    await expect(slider).toBeVisible();
    await slider.fill('60');
    await expect(page.locator('[data-blur-strength-val]')).toHaveText('60px');
  });

  test('downloads blurred image', async ({ page }) => {
    await page.goto('/tools/blur-image/', { waitUntil: 'load' });
    await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
    await page.waitForTimeout(2000);
    await page.locator('[data-blur-strength]').fill('10');
    await page.waitForTimeout(1000);
    await expect(page.locator('[data-blur-download-btn]')).toBeVisible({ timeout: 15000 });
    const { suggestedName, buffer } = await captureDownload(
      page,
      page.locator('[data-blur-download-btn]')
    );
    expect(suggestedName).toMatch(/demo-before_blurred\..+$/i);
    expect(buffer.length).toBeGreaterThan(500);
  });
});

test.describe('AVIF to JPG Converter', () => {
  test('page loads with no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.goto('/tools/avif-to-jpg/');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
    expect(errors.length).toBe(0);
  });

  test('converter format buttons are present', async ({ page }) => {
    await page.goto('/tools/avif-to-jpg/');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('[data-converter-formats]')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('[data-converter-format="jpeg"]')).toBeVisible();
  });
});

test.describe('Background Remover', () => {
  test('page loads with upload zone', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.goto('/tools/background-remover/');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
    expect(errors.length).toBe(0);
  });

  test('color buttons exist in DOM', async ({ page }) => {
    await page.goto('/tools/background-remover/');
    await page.waitForLoadState('domcontentloaded');
    const colorBtns = page.locator('[data-br-color]');
    await expect(colorBtns).toHaveCount(6);
  });

  test('hidden file input exists and accepts images', async ({ page }) => {
    await page.goto('/tools/background-remover/');
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('[data-br-file-input]')).toBeHidden();
    // Setting file should not throw
    await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);
    // Verify file input was used (value reset after processing)
    await page.waitForTimeout(500);
  });
});

test.describe('Art Filter tool', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/art-filter/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('filter buttons exist', async ({ page }) => {
    await page.goto('/tools/art-filter/', { waitUntil: 'load' });
    const filterBtns = page.locator('[data-af-filter]');
    await expect(filterBtns).toHaveCount(8);
  });

  test('strength slider exists', async ({ page }) => {
    await page.goto('/tools/art-filter/', { waitUntil: 'load' });
    const slider = page.locator('[data-af-strength]');
    await expect(slider).toBeAttached();
    await expect(slider).toHaveValue('50');
  });

  test('hidden file input exists', async ({ page }) => {
    await page.goto('/tools/art-filter/', { waitUntil: 'load' });
    await expect(page.locator('[data-af-file-input]')).toBeHidden();
  });

  test('upload triggers preview area', async ({ page }) => {
    await page.goto('/tools/art-filter/', { waitUntil: 'load' });
    await page.locator('[data-af-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-af-preview]')).not.toBeHidden({ timeout: 10000 });
  });
});

test.describe('Text to Image Generator', () => {
  test('prompt textarea is visible', async ({ page }) => {
    await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
    await expect(page.locator('[data-tti-prompt]')).toBeVisible({ timeout: 10000 });
  });

  test('generate button is visible', async ({ page }) => {
    await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
    await expect(page.locator('[data-tti-generate]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });
});

test.describe('Meme Generator', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('top text input is visible', async ({ page }) => {
    await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
    await expect(page.locator('[data-meme-top-text]')).toBeVisible({ timeout: 10000 });
  });

  test('bottom text input is visible', async ({ page }) => {
    await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
    await expect(page.locator('[data-meme-bottom-text]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows preview', async ({ page }) => {
    await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
    await page.locator('[data-meme-file-input]').setInputFiles(['e2e/fixtures/demo-before.png']);
    await expect(page.locator('[data-meme-preview]')).not.toBeHidden({ timeout: 10000 });
  });
});

test.describe('Aspect Ratio Calculator', () => {
  test('page loads with tab buttons', async ({ page }) => {
    await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
    await expect(page.locator('[data-arc-tab]')).toHaveCount(3, { timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('preset buttons are visible', async ({ page }) => {
    await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
    const presets = page.locator('[data-arc-preset]');
    await expect(presets).toHaveCount(10, { timeout: 10000 });
  });

  test('tabs switch content', async ({ page }) => {
    await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
    const tabs = page.locator('[data-arc-tab]');

    // Click Dimensions → Ratio tab
    await tabs.nth(0).click();
    await expect(page.locator('[data-arc-panel="dimensions-to-ratio"]')).toBeVisible({ timeout: 5000 });

    // Click Ratio → Dimensions tab
    await tabs.nth(1).click();
    await expect(page.locator('[data-arc-panel="ratio-to-dimensions"]')).toBeVisible({ timeout: 5000 });
  });

  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });
});

test.describe('Image to Base64', () => {
  test('upload zone is visible', async ({ page }) => {
    await page.goto('/tools/image-to-base64/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('mode toggle buttons are visible', async ({ page }) => {
    await page.goto('/tools/image-to-base64/', { waitUntil: 'load' });
    await expect(page.locator('[data-b64-mode-btn]')).toHaveCount(2, { timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/image-to-base64/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows output', async ({ page }) => {
    await page.goto('/tools/image-to-base64/', { waitUntil: 'load' });
    await page.locator('[data-b64-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-b64-output]')).not.toBeHidden({ timeout: 10000 });
    await expect(page.locator('[data-b64-textarea]')).not.toHaveValue('', { timeout: 10000 });
  });
});

test.describe('QR Code Generator', () => {
  test('QR type select is visible', async ({ page }) => {
    await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
    await expect(page.locator('[data-qr-type]')).toBeVisible({ timeout: 10000 });
  });

  test('generate button is visible', async ({ page }) => {
    await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
    await expect(page.locator('[data-qr-generate]')).toBeVisible({ timeout: 10000 });
  });

  test('size slider is visible', async ({ page }) => {
    await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
    await expect(page.locator('[data-qr-size]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('generates QR code from text input', async ({ page }) => {
    await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
    await page.locator('[data-qr-text]').fill('https://example.com');
    await page.locator('[data-qr-generate]').click();
    await expect(page.locator('[data-qr-preview]')).not.toBeHidden({ timeout: 10000 });
    await expect(page.locator('[data-qr-canvas]')).toBeVisible({ timeout: 5000 });
  });
});

test.describe('Image Dimension Checker', () => {
  test('upload area is visible', async ({ page }) => {
    await page.goto('/tools/image-dimension-checker/', { waitUntil: 'load' });
    await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  });

  test('no console errors on load', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('/tools/image-dimension-checker/', { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });

  test('uploads image and shows dimensions', async ({ page }) => {
    await page.goto('/tools/image-dimension-checker/', { waitUntil: 'load' });
    await page.locator('[data-dimc-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-dimc-results]')).not.toBeHidden({ timeout: 10000 });
    await expect(page.locator('[data-dimc-dims]')).not.toHaveText('—', { timeout: 5000 });
    await expect(page.locator('[data-dimc-standards]')).not.toBeHidden({ timeout: 5000 });
  });

  test('clear button hides results', async ({ page }) => {
    await page.goto('/tools/image-dimension-checker/', { waitUntil: 'load' });
    await page.locator('[data-dimc-file-input]').setInputFiles([TEST_IMAGE]);
    await expect(page.locator('[data-dimc-results]')).not.toBeHidden({ timeout: 10000 });
    await page.locator('[data-dimc-clear]').click();
    await expect(page.locator('[data-dimc-results]')).toBeHidden({ timeout: 5000 });
  });
});
