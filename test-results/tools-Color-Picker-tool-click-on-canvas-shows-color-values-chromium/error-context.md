# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Color Picker tool >> click on canvas shows color values
- Location: e2e/tools.spec.ts:782:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/color-picker/
Call log:
  - navigating to "http://localhost:4321/tools/color-picker/", waiting until "load"

```

# Test source

```ts
  683 |     await switchLabel.click();
  684 |     await expect(borderOptions).toBeVisible({ timeout: 5000 });
  685 | 
  686 |     await switchLabel.click();
  687 |     await expect(borderOptions).toBeHidden();
  688 |   });
  689 | });
  690 | 
  691 | test.describe('Passport Photo Maker tool', () => {
  692 |   test('upload zone visible on load', async ({ page }) => {
  693 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  694 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  695 |   });
  696 | 
  697 |   test('no console errors on load', async ({ page }) => {
  698 |     const errors = await collectErrors(page);
  699 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  700 |     expect(errors).toEqual([]);
  701 |   });
  702 | 
  703 |   test('uploads image and shows crop area', async ({ page }) => {
  704 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  705 |     await uploadViaInput(page, TEST_IMAGE);
  706 | 
  707 |     const cropArea = page.locator('[data-passport-preview]');
  708 |     await expect(cropArea).not.toBeHidden({ timeout: 15000 });
  709 | 
  710 |     const cropWindow = page.locator('[data-passport-window]');
  711 |     await expect(cropWindow).toBeVisible({ timeout: 5000 });
  712 |   });
  713 | 
  714 |   test('generates passport photo and shows result', async ({ page }) => {
  715 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  716 |     await uploadViaInput(page, TEST_IMAGE);
  717 | 
  718 |     const generateBtn = page.locator('[data-passport-generate]');
  719 |     await expect(generateBtn).toBeVisible({ timeout: 10000 });
  720 |     await generateBtn.click();
  721 | 
  722 |     const resultSection = page.locator('[data-passport-result]');
  723 |     await expect(resultSection).not.toBeHidden({ timeout: 15000 });
  724 | 
  725 |     const singleImg = page.locator('[data-passport-single]');
  726 |     await expect(singleImg).not.toBeHidden({ timeout: 5000 });
  727 |   });
  728 | 
  729 |   test('generates and downloads single photo', async ({ page }) => {
  730 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  731 |     await uploadViaInput(page, TEST_IMAGE);
  732 | 
  733 |     await page.locator('[data-passport-generate]').click();
  734 |     await page.locator('[data-passport-result]').waitFor({ state: 'visible', timeout: 15000 });
  735 | 
  736 |     const { suggestedName, buffer } = await captureDownload(
  737 |       page,
  738 |       page.locator('[data-passport-download]')
  739 |     );
  740 |     expect(suggestedName).toMatch(/demo-before_passport\.jpe?g$/i);
  741 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  742 |     expect(buffer.length).toBeGreaterThan(500);
  743 |   });
  744 | 
  745 |   test('generates and downloads print layout', async ({ page }) => {
  746 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  747 |     await uploadViaInput(page, TEST_IMAGE);
  748 | 
  749 |     await page.locator('[data-passport-generate]').click();
  750 |     await page.locator('[data-passport-result]').waitFor({ state: 'visible', timeout: 15000 });
  751 | 
  752 |     const { suggestedName, buffer } = await captureDownload(
  753 |       page,
  754 |       page.locator('[data-passport-download-layout]')
  755 |     );
  756 |     expect(suggestedName).toMatch(/demo-before_passport_layout\.jpe?g$/i);
  757 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  758 |     expect(buffer.length).toBeGreaterThan(500);
  759 |   });
  760 | });
  761 | 
  762 | test.describe('Color Picker tool', () => {
  763 |   test('upload zone is visible', async ({ page }) => {
  764 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  765 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  766 |   });
  767 | 
  768 |   test('no console errors on load', async ({ page }) => {
  769 |     const errors = await collectErrors(page);
  770 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  771 |     expect(errors).toEqual([]);
  772 |   });
  773 | 
  774 |   test('uploads image and shows canvas area', async ({ page }) => {
  775 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  776 |     await page.locator('[data-cp-file-input]').setInputFiles(TEST_IMAGE);
  777 | 
  778 |     const canvasArea = page.locator('[data-cp-canvas-area]');
  779 |     await expect(canvasArea).not.toBeHidden({ timeout: 10000 });
  780 |   });
  781 | 
  782 |   test('click on canvas shows color values', async ({ page }) => {
> 783 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/color-picker/
  784 |     await page.locator('[data-cp-file-input]').setInputFiles(TEST_IMAGE);
  785 | 
  786 |     const canvas = page.locator('[data-cp-canvas]');
  787 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  788 | 
  789 |     // Wait for canvas to have content
  790 |     await page.waitForFunction(() => {
  791 |       const c = document.querySelector<HTMLCanvasElement>('[data-cp-canvas]');
  792 |       return c && c.width > 0 && c.height > 0;
  793 |     }, { timeout: 10000 });
  794 | 
  795 |     // Click in the center of the canvas
  796 |     await canvas.click({ position: { x: 100, y: 100 } });
  797 | 
  798 |     const colorDisplay = page.locator('[data-cp-color]');
  799 |     await expect(colorDisplay).not.toBeHidden({ timeout: 5000 });
  800 | 
  801 |     const hexEl = page.locator('[data-cp-hex]').first();
  802 |     await expect(hexEl).not.toBeEmpty({ timeout: 3000 });
  803 | 
  804 |     const rgbEl = page.locator('[data-cp-rgb]').first();
  805 |     await expect(rgbEl).not.toBeEmpty({ timeout: 3000 });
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
```