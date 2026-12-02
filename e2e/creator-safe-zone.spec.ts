import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import path from 'node:path';

const TEST_IMAGE = path.resolve(process.cwd(), 'e2e/fixtures/demo-after.jpg');

const ROUTES = [
  '/',
  '/image-tools/',
  '/blog/',
  '/tools/youtube-thumbnail-safe-zone/',
  '/tools/youtube-title-thumbnail-preview/',
  '/tools/youtube-shorts-safe-zone/',
  '/tools/instagram-reels-safe-zone/',
  '/tools/youtube-banner-safe-area/',
  '/blog/youtube-thumbnail-safe-zone-guide/',
  '/blog/youtube-title-length-and-thumbnail-preview-guide/',
  '/blog/youtube-shorts-safe-zone-dimensions-guide/',
  '/blog/instagram-reels-safe-zone-organic-vs-ads-guide/',
  '/blog/youtube-banner-safe-area-sizes-guide/',
] as const;

const TOOL_LINKS = [
  '/tools/youtube-thumbnail-safe-zone/',
  '/tools/youtube-title-thumbnail-preview/',
  '/tools/youtube-shorts-safe-zone/',
  '/tools/instagram-reels-safe-zone/',
  '/tools/youtube-banner-safe-area/',
] as const;

const SAFE_ZONE_ROUTES = [
  '/tools/youtube-thumbnail-safe-zone/',
  '/tools/youtube-shorts-safe-zone/',
  '/tools/instagram-reels-safe-zone/',
  '/tools/youtube-banner-safe-area/',
] as const;

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const;

async function expectCanvasReady(page: Page) {
  const canvas = page.locator('canvas').first();
  await expect(canvas).toBeVisible();
  const sized = await canvas.evaluate((element) => {
    const node = element as HTMLCanvasElement;
    return node.width > 0 && node.height > 0;
  });
  expect(sized).toBe(true);
}

for (const viewport of VIEWPORTS) {
  test.describe(`${viewport.name} route integrity`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const route of ROUTES) {
      test(`${route} loads cleanly`, async ({ page }) => {
        const pageErrors: string[] = [];
        const consoleErrors: string[] = [];

        page.on('pageerror', (error) => pageErrors.push(error.message));
        page.on('console', (message) => {
          if (message.type() === 'error') consoleErrors.push(message.text());
        });

        const response = await page.goto(route, { waitUntil: 'load' });
        expect(response?.status() ?? 0).toBeLessThan(400);
        await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});

        expect(pageErrors).toEqual([]);
        expect(consoleErrors).toEqual([]);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(2);
      });
    }
  });
}

for (const route of ['/', '/image-tools/'] as const) {
  test(`${route} links to every tool`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'load' });

    for (const link of TOOL_LINKS) {
      await expect(page.locator(`a[href*="${link}"]`).first()).toBeAttached();
    }
  });
}

for (const route of SAFE_ZONE_ROUTES) {
  test(`${route} interactive canvas workflow`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'load' });

    await page.getByRole('button', { name: /load sample/i }).first().click();
    await expectCanvasReady(page);

    await page.locator('input[type="file"]').first().setInputFiles(TEST_IMAGE);
    await expectCanvasReady(page);

    if (route.includes('/instagram-reels-safe-zone/')) {
      await page.getByRole('button', { name: /meta paid ad/i }).first().click();
    }

    const previewDownload = page.waitForEvent('download');
    await page.getByRole('button', { name: /download.*preview/i }).first().click();
    expect((await previewDownload).suggestedFilename()).toBeTruthy();

    const overlayDownload = page.waitForEvent('download');
    await page.getByRole('button', { name: /transparent.*overlay/i }).first().click();
    expect((await overlayDownload).suggestedFilename()).toBeTruthy();

    await expect(page.locator('.workflow-bar').first()).toBeVisible();
  });
}

test('title and thumbnail previewer handles long titles', async ({ page }) => {
  await page.goto('/tools/youtube-title-thumbnail-preview/', { waitUntil: 'load' });

  await page.locator('input[type="file"]').first().setInputFiles(TEST_IMAGE);

  const titleInput = page.locator('input[type="text"], textarea').first();
  const longTitle = 'A'.repeat(70);
  await titleInput.fill(longTitle);
  await expect(titleInput).toHaveValue(longTitle);

  await expect(
    page.getByText(/truncat|too long|over.*limit|warning|characters|70/i).first(),
  ).toBeVisible();

  await expect(page.locator('.workflow-bar').first()).toBeVisible();
});

test('thumbnail blink test controls exist', async ({ page }) => {
  await page.goto('/tools/youtube-thumbnail-safe-zone/', { waitUntil: 'load' });

  await expect(page.locator('[data-blink-start]').first()).toBeAttached();
  await expect(page.locator('[data-blink-score]').first()).toBeAttached();
});
