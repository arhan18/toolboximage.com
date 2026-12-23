import * as fs from 'fs';
import { test, expect } from '@playwright/test';
import { EXAM_PAGES } from '../src/lib/exam-pages';
import { byteRange, getSpec } from '../src/lib/exam-specs';

function readJpeg(b: Buffer) {
  expect(b.readUInt16BE(0)).toBe(0xffd8);
  let i = 2; let dpi = 0;
  while (i < b.length) {
    const marker = b[i + 1]; const len = b.readUInt16BE(i + 2);
    if (marker === 0xe0 && b.toString('latin1', i + 4, i + 8) === 'JFIF') { expect(b[i + 11]).toBe(1); dpi = b.readUInt16BE(i + 12); }
    if (marker >= 0xc0 && marker <= 0xc2) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7), dpi };
    i += 2 + len;
  }
  throw new Error('No frame header');
}

/** A detailed picture tests the maximum size. A plain one tests padding to the minimum. */
async function makeImage(page: import('@playwright/test').Page, noisy: boolean) {
  const url = await page.evaluate((noise) => {
    const c = document.createElement('canvas'); c.width = 1600; c.height = 1200;
    const x = c.getContext('2d')!; x.fillStyle = '#fff'; x.fillRect(0, 0, 1600, 1200);
    if (noise) for (let k = 0; k < 40000; k++) { x.fillStyle = `hsl(${(k * 47) % 360} 70% ${20 + (k % 60)}%)`; x.fillRect((k * 7919) % 1600, (k * 104729) % 1200, 9, 9); }
    else { x.lineWidth = 12; x.beginPath(); x.moveTo(300, 700); x.bezierCurveTo(600, 200, 900, 1100, 1300, 500); x.stroke(); }
    return c.toDataURL('image/png');
  }, noisy);
  return Buffer.from(url.split(',')[1], 'base64');
}

for (const exam of EXAM_PAGES) {
  test(`${exam.slug}: every download meets its limits`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`/${exam.slug}/`);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('[data-exam-preset]')).toHaveCount(exam.specIds.length);
    for (const noisy of [true, false]) {
      const buffer = await makeImage(page, noisy);
      for (const id of exam.specIds) {
        const spec = getSpec(id)!;
        await page.locator(`[data-exam-preset="${id}"]`).click();
        await page.locator('[data-exam-file]').setInputFiles({ name: 'my photo.png', mimeType: 'image/png', buffer });
        const btn = page.locator('[data-exam-download]');
        await expect(btn).toBeEnabled();
        expect(await page.locator('[data-exam-img]').evaluate((el: HTMLImageElement) => el.decode().then(() => el.naturalWidth))).toBe(1600);
        const [dl] = await Promise.all([page.waitForEvent('download'), btn.click()]);
        const file = fs.readFileSync((await dl.path())!);
        const { minBytes, maxBytes } = byteRange(spec);
        expect(readJpeg(file), id).toEqual({ width: spec.widthPx, height: spec.heightPx, dpi: spec.dpi });
        expect(file.length, id).toBeGreaterThanOrEqual(minBytes);
        expect(file.length, id).toBeLessThanOrEqual(maxBytes);
        expect(dl.suggestedFilename()).toBe(`my_photo_${id}.jpg`);
      }
    }
    expect(errors).toEqual([]);
  });
}

test('drag and zoom change the crop', async ({ page }) => {
  await page.goto('/upsc-photo-signature-resizer/');
  await page.locator('[data-exam-file]').setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: await makeImage(page, true) });
  await expect(page.locator('[data-exam-download]')).toBeEnabled();
  const img = page.locator('[data-exam-img]');
  const before = await img.evaluate((el) => (el as HTMLElement).style.transform);
  await page.locator('[data-exam-crop]').focus();
  await page.keyboard.press('ArrowRight');
  expect(await img.evaluate((el) => (el as HTMLElement).style.transform)).not.toBe(before);
  const w = await img.evaluate((el) => el.clientWidth);
  await page.locator('[data-exam-zoom]').fill('2');
  expect(await img.evaluate((el) => el.clientWidth)).toBeGreaterThan(w * 1.9);
});

test('a file that is not an image shows a message', async ({ page }) => {
  await page.goto('/ssc-signature-resizer/');
  await page.locator('[data-exam-file]').setInputFiles({ name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('x') });
  await expect(page.locator('[data-exam-status]')).toContainText('Please choose a JPG');
});
