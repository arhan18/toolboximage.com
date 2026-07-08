# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Redactor tool >> upload zone is visible
- Location: e2e/tools.spec.ts:844:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/image-redactor/
Call log:
  - navigating to "http://localhost:4321/tools/image-redactor/", waiting until "load"

```

# Test source

```ts
  745 | 
  746 |     const resultSection = page.locator('[data-passport-result]');
  747 |     await expect(resultSection).not.toBeHidden({ timeout: 15000 });
  748 | 
  749 |     const singleImg = page.locator('[data-passport-single]');
  750 |     await expect(singleImg).not.toBeHidden({ timeout: 5000 });
  751 |   });
  752 | 
  753 |   test('generates and downloads single photo', async ({ page }) => {
  754 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  755 |     await uploadViaInput(page, TEST_IMAGE);
  756 | 
  757 |     await page.locator('[data-passport-generate]').click();
  758 |     await page.locator('[data-passport-result]').waitFor({ state: 'visible', timeout: 15000 });
  759 | 
  760 |     const { suggestedName, buffer } = await captureDownload(
  761 |       page,
  762 |       page.locator('[data-passport-download]')
  763 |     );
  764 |     expect(suggestedName).toMatch(/demo-before_passport\.jpe?g$/i);
  765 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  766 |     expect(buffer.length).toBeGreaterThan(500);
  767 |   });
  768 | 
  769 |   test('generates and downloads print layout', async ({ page }) => {
  770 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  771 |     await uploadViaInput(page, TEST_IMAGE);
  772 | 
  773 |     await page.locator('[data-passport-generate]').click();
  774 |     await page.locator('[data-passport-result]').waitFor({ state: 'visible', timeout: 15000 });
  775 | 
  776 |     const { suggestedName, buffer } = await captureDownload(
  777 |       page,
  778 |       page.locator('[data-passport-download-layout]')
  779 |     );
  780 |     expect(suggestedName).toMatch(/demo-before_passport_layout\.jpe?g$/i);
  781 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  782 |     expect(buffer.length).toBeGreaterThan(500);
  783 |   });
  784 | });
  785 | 
  786 | test.describe('Color Picker tool', () => {
  787 |   test('upload zone is visible', async ({ page }) => {
  788 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  789 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  790 |   });
  791 | 
  792 |   test('no console errors on load', async ({ page }) => {
  793 |     const errors = await collectErrors(page);
  794 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  795 |     expect(errors).toEqual([]);
  796 |   });
  797 | 
  798 |   test('uploads image and shows canvas area', async ({ page }) => {
  799 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  800 |     await page.locator('[data-cp-file-input]').setInputFiles(TEST_IMAGE);
  801 | 
  802 |     const canvasArea = page.locator('[data-cp-canvas-area]');
  803 |     await expect(canvasArea).not.toBeHidden({ timeout: 10000 });
  804 |   });
  805 | 
  806 |   test('click on canvas shows color values', async ({ page }) => {
  807 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  808 |     await page.locator('[data-cp-file-input]').setInputFiles(TEST_IMAGE);
  809 | 
  810 |     const canvas = page.locator('[data-cp-canvas]');
  811 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  812 | 
  813 |     // Wait for canvas to have content
  814 |     await page.waitForFunction(() => {
  815 |       const c = document.querySelector<HTMLCanvasElement>('[data-cp-canvas]');
  816 |       return c && c.width > 0 && c.height > 0;
  817 |     }, { timeout: 10000 });
  818 | 
  819 |     // Click in the center of the canvas
  820 |     await canvas.click({ position: { x: 100, y: 100 } });
  821 | 
  822 |     const colorDisplay = page.locator('[data-cp-color]');
  823 |     await expect(colorDisplay).not.toBeHidden({ timeout: 5000 });
  824 | 
  825 |     const hexEl = page.locator('[data-cp-hex]').first();
  826 |     await expect(hexEl).not.toBeEmpty({ timeout: 3000 });
  827 | 
  828 |     const rgbEl = page.locator('[data-cp-rgb]').first();
  829 |     await expect(rgbEl).not.toBeEmpty({ timeout: 3000 });
  830 |   });
  831 | 
  832 |   test('magnifier toggle is visible and checked by default', async ({ page }) => {
  833 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  834 | 
  835 |     const magSwitch = page.locator('.cp-switch');
  836 |     await expect(magSwitch).toBeVisible({ timeout: 10000 });
  837 | 
  838 |     const magToggle = page.locator('[data-cp-mag-toggle]');
  839 |     await expect(magToggle).toBeChecked();
  840 |   });
  841 | });
  842 | 
  843 | test.describe('Image Redactor tool', () => {
  844 |   test('upload zone is visible', async ({ page }) => {
> 845 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/image-redactor/
  846 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  847 |   });
  848 | 
  849 |   test('no console errors on load', async ({ page }) => {
  850 |     const errors = await collectErrors(page);
  851 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  852 |     expect(errors).toEqual([]);
  853 |   });
  854 | 
  855 |   test('uploads image and shows preview area', async ({ page }) => {
  856 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  857 |     await uploadViaInput(page, TEST_IMAGE);
  858 | 
  859 |     const previewArea = page.locator('[data-ir-preview]');
  860 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  861 | 
  862 |     const origImg = page.locator('[data-ir-original-img]');
  863 |     await expect(origImg).not.toHaveAttribute('src', '', { timeout: 5000 });
  864 | 
  865 |     const sizeText = page.locator('[data-ir-original-size]');
  866 |     await expect(sizeText).not.toBeEmpty({ timeout: 5000 });
  867 |   });
  868 | 
  869 |   test('mode buttons are present and clickable', async ({ page }) => {
  870 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  871 |     await uploadViaInput(page, TEST_IMAGE);
  872 | 
  873 |     const blurBtn = page.locator('[data-ir-mode="blur"]');
  874 |     const pxBtn = page.locator('[data-ir-mode="pixelate"]');
  875 |     const boBtn = page.locator('[data-ir-mode="blackout"]');
  876 | 
  877 |     await expect(blurBtn).toBeVisible({ timeout: 10000 });
  878 |     await expect(pxBtn).toBeVisible();
  879 |     await expect(boBtn).toBeVisible();
  880 | 
  881 |     // Click pixelate, then blackout
  882 |     await pxBtn.click();
  883 |     await expect(pxBtn).toHaveAttribute('data-active', 'true');
  884 |     await expect(blurBtn).toHaveAttribute('data-active', 'false');
  885 | 
  886 |     await boBtn.click();
  887 |     await expect(boBtn).toHaveAttribute('data-active', 'true');
  888 |     await expect(pxBtn).toHaveAttribute('data-active', 'false');
  889 |   });
  890 | 
  891 |   test('drawing on canvas reveals result and download sections', async ({ page }) => {
  892 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  893 |     await uploadViaInput(page, TEST_IMAGE);
  894 | 
  895 |     const canvas = page.locator('[data-ir-result-canvas]');
  896 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  897 | 
  898 |     // Use page.evaluate to apply redaction (bypassing mouse coordinate issues)
  899 |     await page.evaluate(() => {
  900 |       const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
  901 |       if (!canvasEl) return;
  902 |       // Dispatch mousedown with valid coordinates (center of canvas)
  903 |       const rect = canvasEl.getBoundingClientRect();
  904 |       const cx = rect.left + rect.width / 2;
  905 |       const cy = rect.top + rect.height / 2;
  906 |       canvasEl.dispatchEvent(new MouseEvent('mousedown', {
  907 |         clientX: cx, clientY: cy, bubbles: true, cancelable: true
  908 |       }));
  909 |     });
  910 |     await page.waitForTimeout(300);
  911 | 
  912 |     const resultSection = page.locator('[data-ir-result]');
  913 |     await expect(resultSection).toBeVisible({ timeout: 5000 });
  914 | 
  915 |     const downloadSection = page.locator('[data-ir-download]');
  916 |     await expect(downloadSection).toBeVisible({ timeout: 5000 });
  917 | 
  918 |     // Undo button should be enabled
  919 |     const undoBtn = page.locator('[data-ir-undo]');
  920 |     await expect(undoBtn).not.toBeDisabled({ timeout: 5000 });
  921 | 
  922 |     // Clear should work
  923 |     const clearBtn = page.locator('[data-ir-clear]');
  924 |     await expect(clearBtn).not.toBeDisabled();
  925 |     await clearBtn.click();
  926 |     await expect(downloadSection).toBeHidden();
  927 |   });
  928 | 
  929 |   test('downloads redacted image as PNG', async ({ page }) => {
  930 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  931 |     await uploadViaInput(page, TEST_IMAGE);
  932 | 
  933 |     const canvas = page.locator('[data-ir-result-canvas]');
  934 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  935 | 
  936 |     // Trigger redaction to enable download
  937 |     await page.evaluate(() => {
  938 |       const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
  939 |       if (!canvasEl) return;
  940 |       const rect = canvasEl.getBoundingClientRect();
  941 |       const cx = rect.left + rect.width / 2;
  942 |       const cy = rect.top + rect.height / 2;
  943 |       canvasEl.dispatchEvent(new MouseEvent('mousedown', {
  944 |         clientX: cx, clientY: cy, bubbles: true, cancelable: true
  945 |       }));
```