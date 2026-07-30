# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Dominant Color Extractor tool >> SVG Optimizer >> download and copy code buttons are present after upload
- Location: e2e/tools.spec.ts:1074:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/svg-optimizer/
Call log:
  - navigating to "http://localhost:4321/tools/svg-optimizer/", waiting until "load"

```

# Test source

```ts
  975  |     const extractBtn = page.locator('[data-dce-extract]');
  976  |     await expect(extractBtn).not.toBeDisabled({ timeout: 10000 });
  977  | 
  978  |     const preview = page.locator('[data-dce-preview]');
  979  |     await expect(preview).not.toBeHidden({ timeout: 5000 });
  980  | 
  981  |     const previewImg = page.locator('[data-dce-preview-img]');
  982  |     await expect(previewImg).not.toHaveAttribute('src', '', { timeout: 5000 });
  983  |   });
  984  | 
  985  |   test('extract palette button works', async ({ page }) => {
  986  |     await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
  987  |     await page.locator('[data-dce-file-input]').setInputFiles(TEST_IMAGE);
  988  | 
  989  |     const extractBtn = page.locator('[data-dce-extract]');
  990  |     await expect(extractBtn).not.toBeDisabled({ timeout: 10000 });
  991  |     await extractBtn.click();
  992  | 
  993  |     const palette = page.locator('[data-dce-palette]');
  994  |     await expect(palette).not.toBeHidden({ timeout: 15000 });
  995  |   });
  996  | 
  997  |   test('settings controls are visible', async ({ page }) => {
  998  |     await page.goto('/tools/dominant-color-extractor/', { waitUntil: 'load' });
  999  |     await page.locator('[data-dce-file-input]').setInputFiles(TEST_IMAGE);
  1000 | 
  1001 |     const extractBtn = page.locator('[data-dce-extract]');
  1002 |     await expect(extractBtn).toBeVisible({ timeout: 10000 });
  1003 | 
  1004 |     const colorCountSlider = page.locator('[data-dce-count]');
  1005 |     await expect(colorCountSlider).toBeVisible({ timeout: 5000 });
  1006 | 
  1007 |     const excludeWhite = page.locator('.dce-switch-track').first();
  1008 |     await expect(excludeWhite).toBeVisible({ timeout: 5000 });
  1009 | 
  1010 |     const excludeBlack = page.locator('.dce-switch-track').last();
  1011 |     await expect(excludeBlack).toBeVisible({ timeout: 5000 });
  1012 |   });
  1013 | 
  1014 |   // ── SVG Optimizer ───────────────────────────────────────────
  1015 | 
  1016 |   const TEST_SVG = path.resolve('e2e/fixtures/test.svg');
  1017 | 
  1018 |   test.describe('SVG Optimizer', () => {
  1019 |     test('page loads with upload zone', async ({ page }) => {
  1020 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1021 |       await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1022 |     });
  1023 | 
  1024 |     test('upload SVG shows preview', async ({ page }) => {
  1025 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1026 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1027 |       const controls = page.locator('[data-so-controls]');
  1028 |       await expect(controls).toBeVisible({ timeout: 10000 });
  1029 |     });
  1030 | 
  1031 |     test('optimize button becomes active after upload', async ({ page }) => {
  1032 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1033 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1034 |       const optimizeBtn = page.locator('[data-so-optimize]');
  1035 |       await expect(optimizeBtn).toBeVisible({ timeout: 10000 });
  1036 |     });
  1037 | 
  1038 |     test('optimization options are togglable', async ({ page }) => {
  1039 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1040 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1041 |       const commentsToggle = page.locator('[data-so-opt="removeComments"]');
  1042 |       await expect(commentsToggle).toBeChecked();
  1043 |       await page.locator('label:has([data-so-opt="removeComments"]) > .so-toggle-track').click();
  1044 |       await expect(commentsToggle).not.toBeChecked();
  1045 |       await page.locator('label:has([data-so-opt="removeComments"]) > .so-toggle-track').click();
  1046 |       await expect(commentsToggle).toBeChecked();
  1047 |     });
  1048 | 
  1049 |     test('reset button clears state', async ({ page }) => {
  1050 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1051 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1052 |       const controls = page.locator('[data-so-controls]');
  1053 |       await expect(controls).not.toHaveAttribute('hidden', { timeout: 15000 });
  1054 |       const resetBtn = page.locator('[data-so-reset]');
  1055 |       await expect(resetBtn).toBeVisible({ timeout: 5000 });
  1056 |       await resetBtn.click();
  1057 |       await expect(controls).toHaveAttribute('hidden', '', { timeout: 5000 });
  1058 |     });
  1059 | 
  1060 |     test('drag-drop zone is present', async ({ page }) => {
  1061 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1062 |       await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1063 |     });
  1064 | 
  1065 |     test('no console errors on load', async ({ page }) => {
  1066 |       const errors: string[] = [];
  1067 |       page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1068 |       page.on('pageerror', (err) => errors.push(err.message));
  1069 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
  1070 |       await page.waitForTimeout(1000);
  1071 |       expect(errors.filter(e => !e.includes('favicon') && !e.includes('504') && !e.includes('Failed to load resource: the server responded with a status of 404') && !e.includes('net::ERR_FILE_NOT_FOUND')).length).toBe(0);
  1072 |     });
  1073 | 
  1074 |     test('download and copy code buttons are present after upload', async ({ page }) => {
> 1075 |       await page.goto('/tools/svg-optimizer/', { waitUntil: 'load' });
       |                  ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/svg-optimizer/
  1076 |       await page.locator('[data-so-file-input]').setInputFiles(TEST_SVG);
  1077 |       // Download and copy buttons exist in the DOM (visible after optimization)
  1078 |       await expect(page.locator('[data-so-download]')).toBeAttached({ timeout: 5000 });
  1079 |       await expect(page.locator('[data-so-copy-code]')).toBeAttached({ timeout: 5000 });
  1080 |       // Reset button should now be visible
  1081 |       await expect(page.locator('[data-so-reset]')).toBeVisible({ timeout: 5000 });
  1082 |     });
  1083 |   });
  1084 | });
  1085 | 
  1086 | test.describe('Image Denoiser tool', () => {
  1087 |   test('upload zone is visible', async ({ page }) => {
  1088 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1089 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1090 |   });
  1091 | 
  1092 |   test('no console errors on load', async ({ page }) => {
  1093 |     const errors = await collectErrors(page);
  1094 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1095 |     expect(errors).toEqual([]);
  1096 |   });
  1097 | 
  1098 |   test('uploads image and shows preview area', async ({ page }) => {
  1099 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1100 |     await uploadViaInput(page, TEST_IMAGE);
  1101 | 
  1102 |     const previewArea = page.locator('[data-denoiser-preview]');
  1103 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  1104 |   });
  1105 | 
  1106 |   test('mode buttons are present and switch correctly', async ({ page }) => {
  1107 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1108 |     await uploadViaInput(page, TEST_IMAGE);
  1109 | 
  1110 |     const medianBtn = page.locator('[data-denoiser-mode="median"]');
  1111 |     const gaussianBtn = page.locator('[data-denoiser-mode="gaussian"]');
  1112 | 
  1113 |     await expect(medianBtn).toBeVisible({ timeout: 10000 });
  1114 |     await expect(gaussianBtn).toBeVisible();
  1115 | 
  1116 |     // Median should be active by default
  1117 |     await expect(medianBtn).toHaveAttribute('data-active', 'true');
  1118 | 
  1119 |     // Switch to Gaussian
  1120 |     await gaussianBtn.click();
  1121 |     await expect(gaussianBtn).toHaveAttribute('data-active', 'true');
  1122 |     await expect(medianBtn).toHaveAttribute('data-active', 'false');
  1123 |   });
  1124 | 
  1125 |   test('strength slider is functional', async ({ page }) => {
  1126 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1127 |     await uploadViaInput(page, TEST_IMAGE);
  1128 | 
  1129 |     const slider = page.locator('[data-denoiser-strength]');
  1130 |     await expect(slider).toBeVisible({ timeout: 10000 });
  1131 |     await expect(slider).toHaveValue('50');
  1132 | 
  1133 |     const valDisplay = page.locator('[data-denoiser-strength-val]');
  1134 |     await expect(valDisplay).toHaveText('50%');
  1135 | 
  1136 |     // Change slider value
  1137 |     await slider.fill('75');
  1138 |     await expect(valDisplay).toHaveText('75%');
  1139 |   });
  1140 | 
  1141 |   test('downloads denoised image', async ({ page }) => {
  1142 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1143 |     await uploadViaInput(page, TEST_IMAGE);
  1144 | 
  1145 |     const downloadSection = page.locator('[data-denoiser-download]');
  1146 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  1147 | 
  1148 |     const { suggestedName, buffer } = await captureDownload(
  1149 |       page,
  1150 |       page.locator('[data-denoiser-download-btn]')
  1151 |     );
  1152 |     expect(suggestedName).toMatch(/demo-before_denoised\..+$/i);
  1153 |     expect(buffer.length).toBeGreaterThan(500);
  1154 |   });
  1155 | 
  1156 |   test('denoising actually changes pixel data', async ({ page }) => {
  1157 |     await page.goto('/tools/denoiser/', { waitUntil: 'load' });
  1158 |     await uploadViaInput(page, TEST_IMAGE);
  1159 | 
  1160 |     // Wait for both images to load
  1161 |     await waitForImgLoaded(page, '[data-denoiser-original]');
  1162 |     await waitForImgLoaded(page, '[data-denoiser-result]');
  1163 | 
  1164 |     const pixelsChanged = await page.evaluate(() => {
  1165 |       const orig = document.querySelector<HTMLImageElement>('[data-denoiser-original]');
  1166 |       const result = document.querySelector<HTMLImageElement>('[data-denoiser-result]');
  1167 |       if (!orig || !result) return -1;
  1168 | 
  1169 |       const c1 = document.createElement('canvas');
  1170 |       c1.width = orig.naturalWidth;
  1171 |       c1.height = orig.naturalHeight;
  1172 |       const ctx1 = c1.getContext('2d')!;
  1173 |       ctx1.drawImage(orig, 0, 0);
  1174 |       const d1 = ctx1.getImageData(0, 0, c1.width, c1.height);
  1175 | 
```