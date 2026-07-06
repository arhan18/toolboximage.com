# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Passport Photo Maker tool >> no console errors on load
- Location: e2e/tools.spec.ts:697:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/passport/
Call log:
  - navigating to "http://localhost:4321/tools/passport/", waiting until "load"

```

# Test source

```ts
  599 |     const previewArea = page.locator('section[data-cc-preview]');
  600 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  601 | 
  602 |     const fileName = page.locator('[data-cc-file-name]');
  603 |     await expect(fileName).not.toBeEmpty({ timeout: 5000 });
  604 |   });
  605 | 
  606 |   test('uploads image and shows file info', async ({ page }) => {
  607 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  608 |     await uploadViaInput(page, TEST_IMAGE);
  609 | 
  610 |     const fileName = page.locator('[data-cc-file-name]');
  611 |     await expect(fileName).not.toBeEmpty({ timeout: 10000 });
  612 | 
  613 |     const formatBtns = page.locator('[data-cc-format] [data-cc-opt]');
  614 |     await expect(formatBtns).toHaveCount(2);
  615 | 
  616 |     const applyBtn = page.locator('[data-cc-apply]');
  617 |     await expect(applyBtn).toBeVisible({ timeout: 5000 });
  618 |   });
  619 | 
  620 |   test('can apply circle crop and download result', async ({ page }) => {
  621 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  622 |     await uploadViaInput(page, TEST_IMAGE);
  623 | 
  624 |     const applyBtn = page.locator('[data-cc-apply]');
  625 |     await expect(applyBtn).toBeVisible({ timeout: 10000 });
  626 | 
  627 |     await applyBtn.click();
  628 | 
  629 |     const resultArea = page.locator('section[data-cc-result]');
  630 |     await expect(resultArea).not.toBeHidden({ timeout: 10000 });
  631 | 
  632 |     await page.waitForFunction(
  633 |       () => {
  634 |         const img = document.querySelector('img[data-cc-result]') as HTMLImageElement | null;
  635 |         return img && img.naturalWidth > 0 && img.naturalHeight > 0;
  636 |       },
  637 |       { timeout: 15000 }
  638 |     );
  639 | 
  640 |     const resultSection = page.locator('section[data-cc-result]');
  641 |     await expect(resultSection).not.toBeHidden({ timeout: 5000 });
  642 | 
  643 |     // Verify result has actual content (not blank)
  644 |     const hasContent = await page.evaluate(() => {
  645 |       const img = document.querySelector('img[data-cc-result]') as HTMLImageElement;
  646 |       if (!img || !img.naturalWidth) return false;
  647 |       const c = document.createElement('canvas');
  648 |       c.width = img.naturalWidth;
  649 |       c.height = img.naturalHeight;
  650 |       const ctx = c.getContext('2d')!;
  651 |       ctx.drawImage(img, 0, 0);
  652 |       const data = ctx.getImageData(0, 0, c.width, c.height).data;
  653 |       let nonTransparent = 0;
  654 |       const total = data.length / 4;
  655 |       for (let i = 3; i < data.length; i += 4) {
  656 |         if (data[i] > 10) nonTransparent++;
  657 |       }
  658 |       return nonTransparent / total > 0.1;
  659 |     });
  660 |     expect(hasContent).toBe(true);
  661 | 
  662 |     const downloadSection = page.locator('[data-cc-download]');
  663 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  664 | 
  665 |     const { suggestedName, buffer } = await captureDownload(
  666 |       page,
  667 |       page.locator('[data-cc-download-btn]')
  668 |     );
  669 |     expect(suggestedName).toMatch(/demo-before_circle\.(png|jpe?g)$/i);
  670 |     expect(checkMagic(buffer, 'png')).toBe(true);
  671 |     expect(buffer.length).toBeGreaterThan(500);
  672 |   });
  673 | 
  674 |   test('border toggle controls options visibility', async ({ page }) => {
  675 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  676 | 
  677 |     const switchLabel = page.locator('.cc-switch');
  678 |     await expect(switchLabel).toBeVisible({ timeout: 10000 });
  679 | 
  680 |     const borderOptions = page.locator('[data-cc-border-options]');
  681 |     await expect(borderOptions).toBeHidden();
  682 | 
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
> 699 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
      |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/passport/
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
  783 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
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
```