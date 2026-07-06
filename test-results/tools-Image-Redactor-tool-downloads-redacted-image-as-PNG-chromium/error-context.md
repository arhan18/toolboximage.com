# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Redactor tool >> downloads redacted image as PNG
- Location: e2e/tools.spec.ts:905:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/image-redactor/
Call log:
  - navigating to "http://localhost:4321/tools/image-redactor/", waiting until "load"

```

# Test source

```ts
  806 |   });
  807 | 
  808 |   test('magnifier toggle is visible and checked by default', async ({ page }) => {
  809 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  810 | 
  811 |     const magSwitch = page.locator('.cp-switch');
  812 |     await expect(magSwitch).toBeVisible({ timeout: 10000 });
  813 | 
  814 |     const magToggle = page.locator('[data-cp-mag-toggle]');
  815 |     await expect(magToggle).toBeChecked();
  816 |   });
  817 | });
  818 | 
  819 | test.describe('Image Redactor tool', () => {
  820 |   test('upload zone is visible', async ({ page }) => {
  821 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  822 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  823 |   });
  824 | 
  825 |   test('no console errors on load', async ({ page }) => {
  826 |     const errors = await collectErrors(page);
  827 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  828 |     expect(errors).toEqual([]);
  829 |   });
  830 | 
  831 |   test('uploads image and shows preview area', async ({ page }) => {
  832 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  833 |     await uploadViaInput(page, TEST_IMAGE);
  834 | 
  835 |     const previewArea = page.locator('[data-ir-preview]');
  836 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  837 | 
  838 |     const origImg = page.locator('[data-ir-original-img]');
  839 |     await expect(origImg).not.toHaveAttribute('src', '', { timeout: 5000 });
  840 | 
  841 |     const sizeText = page.locator('[data-ir-original-size]');
  842 |     await expect(sizeText).not.toBeEmpty({ timeout: 5000 });
  843 |   });
  844 | 
  845 |   test('mode buttons are present and clickable', async ({ page }) => {
  846 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  847 |     await uploadViaInput(page, TEST_IMAGE);
  848 | 
  849 |     const blurBtn = page.locator('[data-ir-mode="blur"]');
  850 |     const pxBtn = page.locator('[data-ir-mode="pixelate"]');
  851 |     const boBtn = page.locator('[data-ir-mode="blackout"]');
  852 | 
  853 |     await expect(blurBtn).toBeVisible({ timeout: 10000 });
  854 |     await expect(pxBtn).toBeVisible();
  855 |     await expect(boBtn).toBeVisible();
  856 | 
  857 |     // Click pixelate, then blackout
  858 |     await pxBtn.click();
  859 |     await expect(pxBtn).toHaveAttribute('data-active', 'true');
  860 |     await expect(blurBtn).toHaveAttribute('data-active', 'false');
  861 | 
  862 |     await boBtn.click();
  863 |     await expect(boBtn).toHaveAttribute('data-active', 'true');
  864 |     await expect(pxBtn).toHaveAttribute('data-active', 'false');
  865 |   });
  866 | 
  867 |   test('drawing on canvas reveals result and download sections', async ({ page }) => {
  868 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  869 |     await uploadViaInput(page, TEST_IMAGE);
  870 | 
  871 |     const canvas = page.locator('[data-ir-result-canvas]');
  872 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  873 | 
  874 |     // Use page.evaluate to apply redaction (bypassing mouse coordinate issues)
  875 |     await page.evaluate(() => {
  876 |       const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
  877 |       if (!canvasEl) return;
  878 |       // Dispatch mousedown with valid coordinates (center of canvas)
  879 |       const rect = canvasEl.getBoundingClientRect();
  880 |       const cx = rect.left + rect.width / 2;
  881 |       const cy = rect.top + rect.height / 2;
  882 |       canvasEl.dispatchEvent(new MouseEvent('mousedown', {
  883 |         clientX: cx, clientY: cy, bubbles: true, cancelable: true
  884 |       }));
  885 |     });
  886 |     await page.waitForTimeout(300);
  887 | 
  888 |     const resultSection = page.locator('[data-ir-result]');
  889 |     await expect(resultSection).toBeVisible({ timeout: 5000 });
  890 | 
  891 |     const downloadSection = page.locator('[data-ir-download]');
  892 |     await expect(downloadSection).toBeVisible({ timeout: 5000 });
  893 | 
  894 |     // Undo button should be enabled
  895 |     const undoBtn = page.locator('[data-ir-undo]');
  896 |     await expect(undoBtn).not.toBeDisabled({ timeout: 5000 });
  897 | 
  898 |     // Clear should work
  899 |     const clearBtn = page.locator('[data-ir-clear]');
  900 |     await expect(clearBtn).not.toBeDisabled();
  901 |     await clearBtn.click();
  902 |     await expect(downloadSection).toBeHidden();
  903 |   });
  904 | 
  905 |   test('downloads redacted image as PNG', async ({ page }) => {
> 906 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/image-redactor/
  907 |     await uploadViaInput(page, TEST_IMAGE);
  908 | 
  909 |     const canvas = page.locator('[data-ir-result-canvas]');
  910 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  911 | 
  912 |     // Trigger redaction to enable download
  913 |     await page.evaluate(() => {
  914 |       const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
  915 |       if (!canvasEl) return;
  916 |       const rect = canvasEl.getBoundingClientRect();
  917 |       const cx = rect.left + rect.width / 2;
  918 |       const cy = rect.top + rect.height / 2;
  919 |       canvasEl.dispatchEvent(new MouseEvent('mousedown', {
  920 |         clientX: cx, clientY: cy, bubbles: true, cancelable: true
  921 |       }));
  922 |     });
  923 |     await page.waitForTimeout(300);
  924 | 
  925 |     const { suggestedName, buffer } = await captureDownload(
  926 |       page,
  927 |       page.locator('[data-ir-download-btn]')
  928 |     );
  929 |     expect(suggestedName).toMatch(/demo-before_redacted\.\w+$/i);
  930 |     expect(checkMagic(buffer, 'png')).toBe(true);
  931 |     expect(buffer.length).toBeGreaterThan(500);
  932 |   });
  933 | });
  934 | 
```