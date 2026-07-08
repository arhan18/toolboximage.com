# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: language.spec.ts >> Homepage renders correct language >> / shows translated homepage
- Location: e2e/language.spec.ts:15:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h1')
Expected substring: "Fast, private image tools"
Received string:    " ToolBox Image — fast, private image tools. All in your browser. "
Timeout: 15000ms

Call log:
  - Expect "toContainText" with timeout 15000ms
  - waiting for locator('h1')
    33 × locator resolved to <h1 data-astro-cid-4jqcbyd4="" class="text-display-xl hero-title"> ToolBox Image — fast, private image tools. All i…</h1>
       - unexpected value " ToolBox Image — fast, private image tools. All in your browser. "

```

```yaml
- heading "ToolBox Image — fast, private image tools. All in your browser." [level=1]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Homepage renders correct language', () => {
  4  |   const CHECKS: { path: string; text: string }[] = [
  5  |     { path: '/', text: 'Fast, private image tools' },
  6  |     { path: '/es/', text: 'Herramientas de imagen rápidas' },
  7  |     { path: '/fr/', text: "Des outils d'image rapides" },
  8  |     { path: '/de/', text: 'Schnelle, private Bildwerkzeuge' },
  9  |     { path: '/hi/', text: 'इमेज टूल्स जो आपकी प्राइवेसी' },
  10 |     { path: '/ja/', text: '高速でプライベートな画像ツール' },
  11 |     { path: '/ar/', text: 'أدوات صور سريعة وخاصة' },
  12 |   ];
  13 | 
  14 |   for (const { path, text } of CHECKS) {
  15 |     test(`${path} shows translated homepage`, async ({ page }) => {
  16 |       await page.goto(path, { waitUntil: 'load' });
> 17 |       await expect(page.locator('h1')).toContainText(text, { timeout: 15000 });
     |                                        ^ Error: expect(locator).toContainText(expected) failed
  18 |     });
  19 |   }
  20 | });
  21 | 
  22 | test.describe('Language-prefixed pages load successfully', () => {
  23 |   const PAGES = ['/es/faq/', '/es/about/', '/fr/faq/', '/de/faq/', '/hi/faq/', '/ja/faq/'];
  24 | 
  25 |   for (const path of PAGES) {
  26 |     test(`${path} loads with 200`, async ({ page }) => {
  27 |       const resp = await page.goto(path, { waitUntil: 'load' });
  28 |       expect(resp?.status()).toBe(200);
  29 |     });
  30 |   }
  31 | });
  32 | 
  33 | test.describe('Tool pages in different languages', () => {
  34 |   const CHECKS: { path: string; text: string }[] = [
  35 |     { path: '/es/compressor/', text: 'Compresor' },
  36 |     { path: '/de/compressor/', text: 'Kompressor' },
  37 |     { path: '/hi/compressor/', text: 'कंप्रेसर' },
  38 |     { path: '/es/image-tools/', text: 'Herramientas' },
  39 |   ];
  40 | 
  41 |   for (const { path, text } of CHECKS) {
  42 |     test(`${path} shows translated "${text}"`, async ({ page }) => {
  43 |       await page.goto(path, { waitUntil: 'load' });
  44 |       await expect(page.locator('body')).toContainText(text, { timeout: 10000 });
  45 |     });
  46 |   }
  47 | });
  48 | 
```