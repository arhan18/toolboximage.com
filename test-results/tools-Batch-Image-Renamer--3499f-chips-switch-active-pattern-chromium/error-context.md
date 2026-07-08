# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Batch Image Renamer tool >> pattern chips switch active pattern
- Location: e2e/tools.spec.ts:1281:3

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/batch-renamer/
Call log:
  - navigating to "http://localhost:4321/tools/batch-renamer/", waiting until "load"

```

# Test source

```ts
  1182 | 
  1183 |       let changed = 0;
  1184 |       const len = d1.data.length;
  1185 |       for (let i = 0; i < len; i += 4) {
  1186 |         if (d1.data[i] !== d2.data[i] || d1.data[i+1] !== d2.data[i+1] || d1.data[i+2] !== d2.data[i+2]) {
  1187 |           changed++;
  1188 |         }
  1189 |       }
  1190 |       return changed;
  1191 |     });
  1192 | 
  1193 |     // At least some pixels should be different after denoising
  1194 |     expect(pixelsChanged).toBeGreaterThan(0);
  1195 |   });
  1196 | });
  1197 | 
  1198 | test.describe('ICO Converter tool', () => {
  1199 |   test('upload zone is visible', async ({ page }) => {
  1200 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1201 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1202 |   });
  1203 | 
  1204 |   test('no console errors on load', async ({ page }) => {
  1205 |     const errors: string[] = [];
  1206 |     page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1207 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1208 |     expect(errors).toEqual([]);
  1209 |   });
  1210 | 
  1211 |   test('uploads image and shows preview area', async ({ page }) => {
  1212 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1213 |     await uploadViaInput(page, TEST_IMAGE);
  1214 |     const previewArea = page.locator('[data-ico-preview]');
  1215 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  1216 |   });
  1217 | 
  1218 |   test('size selector checkboxes are present and toggle', async ({ page }) => {
  1219 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1220 |     await uploadViaInput(page, TEST_IMAGE);
  1221 |     const checkboxes = page.locator('[data-ico-size]');
  1222 |     const count = await checkboxes.count();
  1223 |     expect(count).toBe(7);
  1224 |     const firstCb = checkboxes.first();
  1225 |     await expect(firstCb).toBeChecked();
  1226 |     await firstCb.uncheck();
  1227 |     await expect(firstCb).not.toBeChecked();
  1228 |   });
  1229 | 
  1230 |   test('downloads ICO file', async ({ page }) => {
  1231 |     await page.goto('/tools/ico-converter/', { waitUntil: 'load' });
  1232 |     await uploadViaInput(page, TEST_IMAGE);
  1233 | 
  1234 |     const downloadSection = page.locator('[data-ico-download]');
  1235 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  1236 | 
  1237 |     const { suggestedName, buffer } = await captureDownload(
  1238 |       page,
  1239 |       page.locator('[data-ico-download-btn]')
  1240 |     );
  1241 |     expect(suggestedName).toMatch(/demo-before\.ico$/i);
  1242 |     expect(buffer.length).toBeGreaterThan(100);
  1243 |     // ICO header starts with 00 00 01 00 (reserved=0, type=1)
  1244 |     expect(buffer[0]).toBe(0);
  1245 |     expect(buffer[1]).toBe(0);
  1246 |     expect(buffer[2]).toBe(1);
  1247 |     expect(buffer[3]).toBe(0);
  1248 |   });
  1249 | });
  1250 | 
  1251 | test.describe('Batch Image Renamer tool', () => {
  1252 |   const SECOND_IMAGE = path.resolve('e2e/fixtures/demo-after.jpg');
  1253 | 
  1254 |   test.beforeAll(() => {
  1255 |     if (!fs.existsSync(SECOND_IMAGE)) {
  1256 |       fs.cpSync(TEST_IMAGE, SECOND_IMAGE);
  1257 |     }
  1258 |   });
  1259 | 
  1260 |   test('upload zone is visible', async ({ page }) => {
  1261 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1262 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1263 |   });
  1264 | 
  1265 |   test('no console errors on load', async ({ page }) => {
  1266 |     const errors: string[] = [];
  1267 |     page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1268 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
  1269 |     expect(errors).toEqual([]);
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
> 1282 |     await page.goto('/tools/batch-renamer/', { waitUntil: 'load' });
       |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4321/tools/batch-renamer/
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
  1370 |     expect(errors).toEqual([]);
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
```