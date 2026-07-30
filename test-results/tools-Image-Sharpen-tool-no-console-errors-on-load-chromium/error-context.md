# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Sharpen tool >> no console errors on load
- Location: e2e/tools.spec.ts:1367:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 15

- Array []
+ Array [
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "Unexpected end of JSON input",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main"
  - banner [ref=e3]:
    - navigation "Main navigation" [ref=e4]:
      - link "ToolBox Image — Home" [ref=e5] [cursor=pointer]:
        - /url: /
        - img [ref=e6]
        - generic [ref=e9]: ToolBox Image
      - generic [ref=e10]:
        - button "Tools" [ref=e12] [cursor=pointer]:
          - text: Tools
          - img [ref=e13]
        - link "Blog" [ref=e15] [cursor=pointer]:
          - /url: /blog/
        - link "FAQ" [ref=e16] [cursor=pointer]:
          - /url: /faq/
        - link "About" [ref=e17] [cursor=pointer]:
          - /url: /about/
      - generic [ref=e18]:
        - button "Select language" [ref=e20] [cursor=pointer]:
          - img [ref=e21]
          - generic [ref=e24]: EN
          - img [ref=e25]
        - link "Contact" [ref=e27] [cursor=pointer]:
          - /url: /contact/
        - button "Switch to light mode" [ref=e28] [cursor=pointer]:
          - generic [ref=e29]:
            - img [ref=e30]
            - img [ref=e36]
          - generic [ref=e38]:
            - generic [ref=e39]: Light
            - generic [ref=e40]: Dark
  - main [ref=e41]:
    - article [ref=e42]:
      - generic [ref=e43]:
        - navigation "Breadcrumb" [ref=e44]:
          - list [ref=e45]:
            - listitem [ref=e46]:
              - link "Tools" [ref=e47] [cursor=pointer]:
                - /url: /
              - img [ref=e49]
            - listitem [ref=e51]:
              - link "All Image Tools" [ref=e52] [cursor=pointer]:
                - /url: /image-tools
              - img [ref=e54]
            - listitem [ref=e56]:
              - generic [ref=e57]: Image Sharpen
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Sharpen" [level=1] [ref=e63]
          - paragraph [ref=e64]: Enhance image sharpness with a simple strength slider. Uses real-time canvas convolution to bring out edges and fine details. Perfect for fixing soft focus, camera shake, or preparing images for print and web. All processing happens locally — no uploads.
        - main [ref=e65]:
          - article [ref=e66]:
            - generic [ref=e67]:
              - region "Drop images anywhere on this page, or click to browse" [ref=e68]:
                - button "Drop images anywhere on this page, or click to browse" [ref=e69] [cursor=pointer]:
                  - img [ref=e71]
                  - paragraph [ref=e74]: Drop images anywhere on this page, or click to browse
                  - paragraph [ref=e75]:
                    - button "Browse Files" [ref=e76]
                    - generic [ref=e77]: ·
                    - button "Paste from Clipboard" [ref=e78]
                  - paragraph [ref=e79]: JPEG, PNG, WEBP, AVIF
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
                - generic [ref=e85]:
                  - generic [ref=e86]: Strength
                  - generic [ref=e87]:
                    - slider "Strength 50%" [ref=e88]: "50"
                    - generic [ref=e89]: 50%
            - generic [ref=e91]:
              - navigation "Breadcrumb" [ref=e92]:
                - list [ref=e93]:
                  - listitem [ref=e94]:
                    - link "Home" [ref=e95] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e96]:
                    - text: /
                    - link "Image Tools" [ref=e97] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e98]: / Image Sharpen
              - generic [ref=e99]:
                - heading "Fix Blurry Photos Without Uploading — Browser-Based Privacy-First Image Sharpening Tool" [level=2] [ref=e100]
                - paragraph [ref=e101]:
                  - text: ToolBox Image
                  - strong [ref=e102]: Sharpen
                  - text: is a fast browser-based tool for
                  - strong [ref=e103]: sharpening blurry images
                  - text: and enhancing photo details using a simple strength slider. Whether you need to
                  - strong [ref=e104]: fix soft focus
                  - text: ","
                  - strong [ref=e105]: sharpen product photos
                  - text: ","
                  - strong [ref=e106]: enhance portrait clarity
                  - text: ", or"
                  - strong [ref=e107]: improve image definition
                  - text: for web publishing, this free online image sharpener handles it instantly — with no uploads, no sign-up, and no watermarks.
                - paragraph [ref=e108]:
                  - text: Unlike AI-powered sharpening tools that send your photos to a remote server, ToolBox Image Sharpen uses the
                  - strong [ref=e109]: Canvas API
                  - text: to apply a
                  - strong [ref=e110]: 3x3 convolution sharpen kernel
                  - text: directly to every pixel. Your images never leave your device, making this one of the most secure
                  - strong [ref=e111]: image sharpening tools
                  - text: available online. The real-time preview updates as you adjust the strength slider, so you see exactly how the final result will look.
                - heading "How Image Sharpening Works" [level=3] [ref=e112]
                - paragraph [ref=e113]: Image sharpening works by increasing the contrast along edges in your photo. The sharpen algorithm examines each pixel and its four immediate neighbors (above, below, left, right). It calculates a weighted sum that emphasizes the center pixel while subtracting a fraction of the surrounding pixels. This creates the visual effect of sharper, more defined edges. The strength slider controls how much the center pixel is emphasized — at 0%, no sharpening is applied; at 100%, the effect is at its maximum.
                - heading "When to Use Image Sharpening" [level=3] [ref=e114]
                - list [ref=e115]:
                  - listitem [ref=e116]:
                    - strong [ref=e117]: "Soft focus correction:"
                    - text: Fix slightly out-of-focus photos taken with smartphone cameras or kit lenses. A gentle sharpen (20-40%) often brings portraits and landscapes back to crisp clarity.
                  - listitem [ref=e118]:
                    - strong [ref=e119]: "Product photography:"
                    - text: Ecommerce product photos need tack-sharp detail. Sharpen product images before uploading to Amazon, Shopify, or Etsy to highlight textures, stitching, and fine details.
                  - listitem [ref=e120]:
                    - strong [ref=e121]: "Post-resize sharpening:"
                    - text: Images that have been resized down often appear softer than the original. A post-resize sharpen restores edge definition without changing dimensions.
                  - listitem [ref=e122]:
                    - strong [ref=e123]: "Social media prep:"
                    - text: Social platforms recompress uploaded images, which softens details. A mild sharpen before uploading compensates for platform compression.
                  - listitem [ref=e124]:
                    - strong [ref=e125]: "Document and text clarity:"
                    - text: Scanned documents or screenshots with slightly blurred text can be improved with a light sharpen to make text more readable.
                - heading "Tips for Best Results" [level=3] [ref=e126]
                - list [ref=e127]:
                  - listitem [ref=e128]:
                    - strong [ref=e129]: "Start low, increase gradually:"
                    - text: Begin with 20-30% strength and slowly increase until edges look crisp. Over-sharpening creates visible white halos around edges and amplifies image noise.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "Avoid over-sharpening:"
                    - text: Excessive sharpening introduces artifacts — white halos along high-contrast edges, increased grain in smooth areas like sky or skin, and a harsh, artificial look. If you see halos, reduce the strength.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: "Sharpen after resizing:"
                    - text: If you plan to resize and sharpen, always resize first then sharpen. Resizing after sharpening can wash out the effect.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: "High-quality sources work best:"
                    - text: Sharpening works best on clean, high-resolution images. Heavily compressed JPEGs with visible artifacts may look worse after sharpening as it also amplifies compression artifacts.
              - generic [ref=e136]:
                - generic [ref=e137]:
                  - paragraph [ref=e138]: Image Sharpen
                  - heading "Frequently Asked Questions" [level=2] [ref=e139]
                - list [ref=e140]:
                  - listitem [ref=e141]:
                    - group [ref=e142]:
                      - generic "What does image sharpening do?" [ref=e143] [cursor=pointer]:
                        - generic [ref=e144]:
                          - generic [ref=e145]: "01"
                          - generic [ref=e146]: What does image sharpening do?
                        - img [ref=e148]
                  - listitem [ref=e149]:
                    - group [ref=e150]:
                      - generic "Can sharpening fix a very blurry photo?" [ref=e151] [cursor=pointer]:
                        - generic [ref=e152]:
                          - generic [ref=e153]: "02"
                          - generic [ref=e154]: Can sharpening fix a very blurry photo?
                        - img [ref=e156]
                  - listitem [ref=e157]:
                    - group [ref=e158]:
                      - generic "Will sharpening increase my image file size?" [ref=e159] [cursor=pointer]:
                        - generic [ref=e160]:
                          - generic [ref=e161]: "03"
                          - generic [ref=e162]: Will sharpening increase my image file size?
                        - img [ref=e164]
                  - listitem [ref=e165]:
                    - group [ref=e166]:
                      - generic "Is my image uploaded to a server during sharpening?" [ref=e167] [cursor=pointer]:
                        - generic [ref=e168]:
                          - generic [ref=e169]: "04"
                          - generic [ref=e170]: Is my image uploaded to a server during sharpening?
                        - img [ref=e172]
                  - listitem [ref=e173]:
                    - group [ref=e174]:
                      - generic "What image formats are supported for sharpening?" [ref=e175] [cursor=pointer]:
                        - generic [ref=e176]:
                          - generic [ref=e177]: "05"
                          - generic [ref=e178]: What image formats are supported for sharpening?
                        - img [ref=e180]
                  - listitem [ref=e181]:
                    - group [ref=e182]:
                      - generic "How do I sharpen an image online for free?" [ref=e183] [cursor=pointer]:
                        - generic [ref=e184]:
                          - generic [ref=e185]: "06"
                          - generic [ref=e186]: How do I sharpen an image online for free?
                        - img [ref=e188]
                  - listitem [ref=e189]:
                    - group [ref=e190]:
                      - generic "What strength setting should I use for sharpening?" [ref=e191] [cursor=pointer]:
                        - generic [ref=e192]:
                          - generic [ref=e193]: "07"
                          - generic [ref=e194]: What strength setting should I use for sharpening?
                        - img [ref=e196]
                  - listitem [ref=e197]:
                    - group [ref=e198]:
                      - generic "Can I sharpen images on my phone or tablet?" [ref=e199] [cursor=pointer]:
                        - generic [ref=e200]:
                          - generic [ref=e201]: "08"
                          - generic [ref=e202]: Can I sharpen images on my phone or tablet?
                        - img [ref=e204]
              - complementary [ref=e205]:
                - generic [ref=e206]:
                  - paragraph [ref=e207]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e208]
                - generic [ref=e209]:
                  - link "Image Compressor Compress images without losing quality" [ref=e210] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e211]: Image Compressor
                    - generic [ref=e212]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e213] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e214]: Image Converter
                    - generic [ref=e215]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e216] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e217]: Image Resizer
                    - generic [ref=e218]: Resize images for any platform
                  - link "Rotate Image Rotate and flip images" [ref=e219] [cursor=pointer]:
                    - /url: /tools/rotator/
                    - strong [ref=e220]: Rotate Image
                    - generic [ref=e221]: Rotate and flip images
  - contentinfo [ref=e222]:
    - generic [ref=e223]:
      - generic [ref=e224]:
        - link "ToolBox Image — Home" [ref=e225] [cursor=pointer]:
          - /url: /
          - img [ref=e226]
          - generic [ref=e229]: ToolBox Image
        - paragraph [ref=e230]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e231]:
        - generic [ref=e232]:
          - heading "Tools" [level=4] [ref=e233]
          - list [ref=e234]:
            - listitem [ref=e235]:
              - link "Compressor" [ref=e236] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e237]:
              - link "Rotate Image" [ref=e238] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e239]:
              - link "Format Converter" [ref=e240] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e241]:
              - link "Image Resizer" [ref=e242] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e243]:
              - link "Image Cropper" [ref=e244] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e245]:
              - link "All Image Tools" [ref=e246] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e247]:
          - heading "Resources" [level=4] [ref=e248]
          - list [ref=e249]:
            - listitem [ref=e250]:
              - link "Blog" [ref=e251] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e252]:
              - link "FAQ" [ref=e253] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e254]:
          - heading "Company" [level=4] [ref=e255]
          - list [ref=e256]:
            - listitem [ref=e257]:
              - link "About" [ref=e258] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e259]:
              - link "Support" [ref=e260] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e261]:
              - link "Contact" [ref=e262] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e263]:
              - link "Privacy" [ref=e264] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e265]:
              - link "Terms" [ref=e266] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e267]:
      - paragraph [ref=e268]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e269]:
        - button "Select language" [ref=e271] [cursor=pointer]:
          - img [ref=e272]
          - generic [ref=e275]: EN
          - img [ref=e276]
        - paragraph [ref=e278]: All systems operational
  - generic [ref=e281]:
    - generic [ref=e283]:
      - link [ref=e284] [cursor=pointer]:
        - /url: //
      - generic [ref=e287]: "Bad Boys 4: Watch Now"
    - generic [ref=e289]:
      - link [ref=e290] [cursor=pointer]:
        - /url: //
      - generic [ref=e293]: French Open — Live worldwide
    - generic [ref=e295]:
      - link [ref=e296] [cursor=pointer]:
        - /url: //
      - generic [ref=e299]: "Masters of the Universe: Watch Now"
    - generic [ref=e301]:
      - link [ref=e302] [cursor=pointer]:
        - /url: //
      - generic [ref=e305]: French Open QF — HD live now
  - region "Notifications"
```

# Test source

```ts
  1270 |   });
  1271 | 
  1272 |   test('uploads images and shows preview table', async ({ page }) => {
  1273 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1274 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE, SECOND_IMAGE]);
  1275 |     const previewSection = page.locator('[data-br-preview]');
  1276 |     await expect(previewSection).not.toBeHidden({ timeout: 10000 });
  1277 |     const rows = page.locator('[data-br-table-body] tr');
  1278 |     await expect(rows).toHaveCount(2);
  1279 |   });
  1280 | 
  1281 |   test('pattern chips switch active pattern', async ({ page }) => {
  1282 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1283 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);
  1284 | 
  1285 |     const baseNameChip = page.locator('[data-br-pattern="base-name-number"]');
  1286 |     await baseNameChip.click();
  1287 |     const baseNameInput = page.locator('[data-br-base-name]');
  1288 |     await expect(baseNameInput).not.toBeHidden();
  1289 | 
  1290 |     const findReplaceChip = page.locator('[data-br-pattern="find-replace"]');
  1291 |     await findReplaceChip.click();
  1292 |     const findInput = page.locator('[data-br-find]');
  1293 |     await expect(findInput).not.toBeHidden();
  1294 |     const baseNameFields = page.locator('[data-br-base-name-field]');
  1295 |     await expect(baseNameFields).toBeHidden();
  1296 |   });
  1297 | 
  1298 |   function readU16(buf: Buffer, off: number): number { return buf.readUInt16LE(off); }
  1299 |   function readU32(buf: Buffer, off: number): number { return buf.readUInt32LE(off); }
  1300 | 
  1301 |   function parseZipEntries(buf: Buffer): string[] {
  1302 |     const names: string[] = [];
  1303 |     // Find EOCD by searching backwards for PK\x05\x06
  1304 |     const eocdSig = 0x06054b50;
  1305 |     let eocdOff = -1;
  1306 |     for (let i = buf.length - 22; i >= 0; i--) {
  1307 |       if (readU32(buf, i) === eocdSig) { eocdOff = i; break; }
  1308 |     }
  1309 |     if (eocdOff < 0) throw new Error('No EOCD found');
  1310 |     const cdOff = readU32(buf, eocdOff + 16);
  1311 |     const cdCount = readU16(buf, eocdOff + 10);
  1312 | 
  1313 |     let off = cdOff;
  1314 |     for (let i = 0; i < cdCount; i++) {
  1315 |       const sig = readU32(buf, off);
  1316 |       if (sig !== 0x02014b50) throw new Error(`Bad central dir sig at ${off}`);
  1317 |       const nameLen = readU16(buf, off + 28);
  1318 |       const name = buf.toString('utf-8', off + 46, off + 46 + nameLen);
  1319 |       names.push(name);
  1320 |       const extraLen = readU16(buf, off + 30);
  1321 |       const commentLen = readU16(buf, off + 32);
  1322 |       off += 46 + nameLen + extraLen + commentLen;
  1323 |     }
  1324 |     return names;
  1325 |   }
  1326 | 
  1327 |   test('downloads ZIP with renamed images', async ({ page }) => {
  1328 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1329 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE, SECOND_IMAGE]);
  1330 | 
  1331 |     const downloadSection = page.locator('[data-br-download]');
  1332 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  1333 | 
  1334 |     const downloadBtn = page.locator('[data-br-download-all]');
  1335 |     const { suggestedName, buffer } = await captureDownload(page, downloadBtn);
  1336 |     expect(suggestedName).toMatch(/renamed-images\.zip$/i);
  1337 |     expect(buffer.length).toBeGreaterThan(200);
  1338 | 
  1339 |     // Validate ZIP structure
  1340 |     expect(readU32(buffer, 0)).toBe(0x04034b50); // local file header sig
  1341 |     expect(readU32(buffer, buffer.length - 22)).toBe(0x06054b50); // EOCD sig
  1342 | 
  1343 |     const names = parseZipEntries(buffer);
  1344 |     expect(names).toHaveLength(2);
  1345 |     expect(names[0]).toMatch(/\.jpg$/i);
  1346 |     expect(names[1]).toMatch(/\.jpg$/i);
  1347 |     expect(names[0]).not.toBe(names[1]); // different names (sequential numbering)
  1348 |   });
  1349 | 
  1350 |   test('clear button resets tool state', async ({ page }) => {
  1351 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1352 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);
  1353 |     await expect(page.locator('[data-br-preview]')).not.toBeHidden({ timeout: 10000 });
  1354 | 
  1355 |     await page.locator('[data-br-clear]').click();
  1356 |     const uploadInfo = page.locator('[data-br-upload-info]');
  1357 |     await expect(uploadInfo).toBeHidden({ timeout: 5000 });
  1358 |   });
  1359 | });
  1360 | 
  1361 | test.describe('Image Sharpen tool', () => {
  1362 |   test('upload zone is visible', async ({ page }) => {
  1363 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1364 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1365 |   });
  1366 | 
  1367 |   test('no console errors on load', async ({ page }) => {
  1368 |     const errors = await collectErrors(page);
  1369 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
> 1370 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
  1371 |   });
  1372 | 
  1373 |   test('uploads image and shows preview', async ({ page }) => {
  1374 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1375 |     await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
  1376 |     await expect(page.locator('[data-sharpen-preview]')).not.toBeHidden({ timeout: 10000 });
  1377 |   });
  1378 | 
  1379 |   test('strength slider is functional', async ({ page }) => {
  1380 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1381 |     await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
  1382 |     const slider = page.locator('[data-sharpen-strength]');
  1383 |     await expect(slider).toBeVisible({ timeout: 10000 });
  1384 |     await expect(slider).toHaveValue('50');
  1385 |     const valDisplay = page.locator('[data-sharpen-strength-val]');
  1386 |     await expect(valDisplay).toHaveText('50%');
  1387 |     await slider.fill('75');
  1388 |     await expect(valDisplay).toHaveText('75%');
  1389 |   });
  1390 | 
  1391 |   test('downloads sharpened image', async ({ page }) => {
  1392 |     await page.goto('/tools/sharpen/', { waitUntil: 'load' });
  1393 |     await page.locator('[data-sharpen-file-input]').setInputFiles([TEST_IMAGE]);
  1394 |     await expect(page.locator('[data-sharpen-download]')).not.toBeHidden({ timeout: 10000 });
  1395 |     const { suggestedName, buffer } = await captureDownload(
  1396 |       page,
  1397 |       page.locator('[data-sharpen-download-btn]')
  1398 |     );
  1399 |     expect(suggestedName).toMatch(/demo-before_sharpened\..+$/i);
  1400 |     expect(buffer.length).toBeGreaterThan(500);
  1401 |   });
  1402 | });
  1403 | 
  1404 | test.describe('Image Flipper tool', () => {
  1405 |   test('upload zone is visible', async ({ page }) => {
  1406 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1407 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1408 |   });
  1409 | 
  1410 |   test('no console errors on load', async ({ page }) => {
  1411 |     const errors = await collectErrors(page);
  1412 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1413 |     expect(errors).toEqual([]);
  1414 |   });
  1415 | 
  1416 |   test('uploads image and shows preview', async ({ page }) => {
  1417 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1418 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1419 |     await expect(page.locator('[data-flip-preview]')).not.toBeHidden({ timeout: 10000 });
  1420 |   });
  1421 | 
  1422 |   test('Flip Horizontal button toggles active state', async ({ page }) => {
  1423 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1424 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1425 |     const flipHBtn = page.locator('[data-flip-h]');
  1426 |     await expect(flipHBtn).toBeVisible({ timeout: 10000 });
  1427 |     await expect(flipHBtn).toHaveAttribute('data-active', 'false');
  1428 |     await flipHBtn.click();
  1429 |     await expect(flipHBtn).toHaveAttribute('data-active', 'true');
  1430 |     await flipHBtn.click();
  1431 |     await expect(flipHBtn).toHaveAttribute('data-active', 'false');
  1432 |   });
  1433 | 
  1434 |   test('Flip Vertical button toggles active state', async ({ page }) => {
  1435 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1436 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1437 |     const flipVBtn = page.locator('[data-flip-v]');
  1438 |     await expect(flipVBtn).toBeVisible({ timeout: 10000 });
  1439 |     await expect(flipVBtn).toHaveAttribute('data-active', 'false');
  1440 |     await flipVBtn.click();
  1441 |     await expect(flipVBtn).toHaveAttribute('data-active', 'true');
  1442 |     await flipVBtn.click();
  1443 |     await expect(flipVBtn).toHaveAttribute('data-active', 'false');
  1444 |   });
  1445 | 
  1446 |   test('both flip buttons work independently', async ({ page }) => {
  1447 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1448 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1449 |     const flipHBtn = page.locator('[data-flip-h]');
  1450 |     const flipVBtn = page.locator('[data-flip-v]');
  1451 |     await flipHBtn.click();
  1452 |     await expect(flipHBtn).toHaveAttribute('data-active', 'true');
  1453 |     await expect(flipVBtn).toHaveAttribute('data-active', 'false');
  1454 |     await flipVBtn.click();
  1455 |     await expect(flipHBtn).toHaveAttribute('data-active', 'true');
  1456 |     await expect(flipVBtn).toHaveAttribute('data-active', 'true');
  1457 |   });
  1458 | 
  1459 |   test('downloads flipped image', async ({ page }) => {
  1460 |     await page.goto('/tools/flipper/', { waitUntil: 'load' });
  1461 |     await page.locator('[data-flip-file-input]').setInputFiles([TEST_IMAGE]);
  1462 |     await page.locator('[data-flip-h]').click();
  1463 |     await expect(page.locator('[data-flip-download]')).not.toBeHidden({ timeout: 10000 });
  1464 |     const { suggestedName, buffer } = await captureDownload(
  1465 |       page,
  1466 |       page.locator('[data-flip-download-btn]')
  1467 |     );
  1468 |     expect(suggestedName).toMatch(/demo-before_flipped\..+$/i);
  1469 |     expect(buffer.length).toBeGreaterThan(500);
  1470 |   });
```