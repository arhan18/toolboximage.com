# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Aspect Ratio Calculator >> no console errors on load
- Location: e2e/tools.spec.ts:1702:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/10/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/10/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/10/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: Aspect Ratio Calculator
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Aspect Ratio Calculator" [level=1] [ref=e63]
          - paragraph [ref=e64]: Calculate aspect ratios instantly. Enter width and height to get a simplified ratio (16:9, 4:3, etc.), decimal value, and orientation detection. Pick a preset ratio and one dimension to find the missing value. Resize images while preserving proportions. Upload any image to auto-detect its aspect ratio. All processing happens in your browser — no uploads, no servers.
        - main [ref=e65]:
          - article [ref=e66]:
            - generic [ref=e67]:
              - paragraph [ref=e69]: Calculate aspect ratios, find missing dimensions, and resize while keeping proportions.
              - tablist [ref=e70]:
                - tab "Dimensions → Ratio" [selected] [ref=e71] [cursor=pointer]
                - tab "Ratio → Dimensions" [ref=e72] [cursor=pointer]
                - tab "Resize" [ref=e73] [cursor=pointer]
              - generic [ref=e75]:
                - heading "Enter width and height to find the aspect ratio" [level=3] [ref=e76]
                - generic [ref=e77]:
                  - generic [ref=e78]:
                    - generic [ref=e79]: Width
                    - spinbutton "Width" [ref=e80]: "1920"
                  - generic [ref=e81]:
                    - generic [ref=e82]: Height
                    - spinbutton "Height" [ref=e83]: "1080"
                - generic [ref=e84]:
                  - generic [ref=e85]:
                    - generic [ref=e86]: Simplified Ratio
                    - generic [ref=e87]: 16:9
                  - generic [ref=e88]:
                    - generic [ref=e89]: Decimal
                    - generic [ref=e90]: 1.78:1
                  - generic [ref=e91]:
                    - generic [ref=e92]: Orientation
                    - generic [ref=e93]: aspectRatio.landscape · 16:9
              - paragraph [ref=e97]: 16:9 (1.78:1)
            - generic [ref=e99]:
              - navigation "Breadcrumb" [ref=e100]:
                - list [ref=e101]:
                  - listitem [ref=e102]:
                    - link "Home" [ref=e103] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e104]:
                    - text: /
                    - link "Image Tools" [ref=e105] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e106]: / Calculate Image Aspect Ratio Online Free — Aspect Ratio Calculator
              - generic [ref=e107]:
                - heading "Calculate Image Aspect Ratio Online Free — Find Any Ratio Instantly" [level=2] [ref=e108]
                - paragraph [ref=e109]:
                  - text: Need to
                  - strong [ref=e110]: calculate the aspect ratio of an image
                  - text: but do not want to do the math yourself? Our free tool lets you
                  - strong [ref=e111]: find image aspect ratio online
                  - text: in seconds. Whether you are resizing photos for social media, checking video dimensions for YouTube, or preparing print layouts, this
                  - strong [ref=e112]: image aspect ratio checker
                  - text: gives you instant results with a live visual preview.
                - paragraph [ref=e113]:
                  - text: You can either enter width and height values to get the simplified ratio, or upload an image to auto-detect its dimensions. All processing happens locally in your browser — nothing is uploaded to any server. Use it to
                  - strong [ref=e114]: calculate aspect ratio from width and height
                  - text: ", find the missing dimension from a preset ratio, or resize an image while keeping perfect proportions."
                - heading "How to Find the Aspect Ratio of an Image" [level=3] [ref=e115]
                - list [ref=e116]:
                  - listitem [ref=e117]:
                    - strong [ref=e118]: Dimensions → Ratio
                    - text: — Enter width and height values to get the simplified ratio, decimal value (e.g., 1.78:1), orientation (landscape/portrait/square), and closest standard aspect ratio.
                  - listitem [ref=e119]:
                    - strong [ref=e120]: Ratio → Dimensions
                    - text: — Pick a preset ratio like 16:9, 4:3, or 1:1, then enter either the target width or height. The calculator instantly computes the missing dimension and shows the total resolution.
                  - listitem [ref=e121]:
                    - strong [ref=e122]: Resize
                    - text: — Enter original dimensions and a target width or height. The tool automatically calculates the other dimension to preserve the exact aspect ratio.
                  - listitem [ref=e123]:
                    - strong [ref=e124]: Upload an image
                    - text: — Upload any image file (JPG, PNG, WebP, AVIF) to auto-detect its pixel dimensions and calculate its aspect ratio instantly.
                - heading "Features" [level=3] [ref=e125]
                - list [ref=e126]:
                  - listitem [ref=e127]:
                    - strong [ref=e128]: 10 common presets
                    - text: — 16:9, 9:16, 4:3, 3:2, 1:1, 21:9, 4:5, 5:4, 2:1, 32:9 for instant access to popular ratios.
                  - listitem [ref=e129]:
                    - strong [ref=e130]: Custom ratio support
                    - text: — Enter any width and height to calculate the exact aspect ratio.
                  - listitem [ref=e131]:
                    - strong [ref=e132]: Image upload
                    - text: — Upload any image to auto-detect its dimensions and calculate its aspect ratio.
                  - listitem [ref=e133]:
                    - strong [ref=e134]: Live visual preview
                    - text: — See a real-time shape visualization of your aspect ratio that updates as you change values.
                  - listitem [ref=e135]:
                    - strong [ref=e136]: Orientation detection
                    - text: — Automatically detects whether your dimensions are landscape, portrait, or square.
                  - listitem [ref=e137]:
                    - strong [ref=e138]: Closest standard ratio
                    - text: — Shows the nearest common aspect ratio when your dimensions don't exactly match a standard preset.
                  - listitem [ref=e139]:
                    - strong [ref=e140]: Three calculation modes
                    - text: — Dimensions to ratio, ratio to dimensions, and resize while preserving proportions.
                  - listitem [ref=e141]:
                    - strong [ref=e142]: Pixel count
                    - text: — Displays total megapixels for any calculated resolution.
                - heading "Common Aspect Ratios Reference" [level=3] [ref=e143]
                - table [ref=e144]:
                  - rowgroup [ref=e145]:
                    - row "Ratio Decimal Common Uses" [ref=e146]:
                      - columnheader "Ratio" [ref=e147]
                      - columnheader "Decimal" [ref=e148]
                      - columnheader "Common Uses" [ref=e149]
                  - rowgroup [ref=e150]:
                    - row "16:9 1.78 YouTube, HDTV, monitors, streaming" [ref=e151]:
                      - cell "16:9" [ref=e152]
                      - cell "1.78" [ref=e153]
                      - cell "YouTube, HDTV, monitors, streaming" [ref=e154]
                    - row "9:16 0.56 TikTok, Instagram Reels, YouTube Shorts" [ref=e155]:
                      - cell "9:16" [ref=e156]
                      - cell "0.56" [ref=e157]
                      - cell "TikTok, Instagram Reels, YouTube Shorts" [ref=e158]
                    - row "4:3 1.33 Presentations, tablets, classic TV" [ref=e159]:
                      - cell "4:3" [ref=e160]
                      - cell "1.33" [ref=e161]
                      - cell "Presentations, tablets, classic TV" [ref=e162]
                    - row "3:2 1.50 DSLR photography, 35mm film" [ref=e163]:
                      - cell "3:2" [ref=e164]
                      - cell "1.50" [ref=e165]
                      - cell "DSLR photography, 35mm film" [ref=e166]
                    - row "1:1 1.00 Instagram feed, profile pictures" [ref=e167]:
                      - cell "1:1" [ref=e168]
                      - cell "1.00" [ref=e169]
                      - cell "Instagram feed, profile pictures" [ref=e170]
                    - row "21:9 2.33 Ultrawide monitors, cinematic video" [ref=e171]:
                      - cell "21:9" [ref=e172]
                      - cell "2.33" [ref=e173]
                      - cell "Ultrawide monitors, cinematic video" [ref=e174]
                    - row "4:5 0.80 Instagram portrait posts" [ref=e175]:
                      - cell "4:5" [ref=e176]
                      - cell "0.80" [ref=e177]
                      - cell "Instagram portrait posts" [ref=e178]
                    - row "5:4 1.25 8×10 prints, medium format" [ref=e179]:
                      - cell "5:4" [ref=e180]
                      - cell "1.25" [ref=e181]
                      - cell "8×10 prints, medium format" [ref=e182]
                - heading "Why You Need to Calculate Image Aspect Ratio Correctly" [level=3] [ref=e183]
                - paragraph [ref=e184]:
                  - text: Whether you are creating YouTube thumbnails, Instagram posts, TikTok videos, or print layouts, using the correct aspect ratio is essential. A wrong ratio causes stretched images, black bars, or awkward cropping. Our tool helps you
                  - strong [ref=e185]: find the aspect ratio of any image
                  - text: and resize it while keeping perfect proportions — whether you need 16:9 for YouTube, 9:16 for TikTok, 4:5 for Instagram portrait, or 1:1 for social media profiles.
                - heading "Aspect Ratio Best Practices" [level=3] [ref=e186]
                - list [ref=e187]:
                  - listitem [ref=e188]:
                    - strong [ref=e189]: Consistency
                    - text: — Use the same aspect ratio for all images in a gallery or website to maintain visual harmony.
                  - listitem [ref=e190]:
                    - strong [ref=e191]: Platform specs
                    - text: — Always check each platform's recommended aspect ratio before creating content.
                  - listitem [ref=e192]:
                    - strong [ref=e193]: Cropping vs padding
                    - text: — Crop images to fill the frame when the center content is most important; use padding (black bars) when you cannot lose any content.
                  - listitem [ref=e194]:
                    - strong [ref=e195]: Print preparation
                    - text: — Match the aspect ratio to your print size to avoid awkward cropping or borders.
                - navigation [ref=e196]:
                  - link "Image Resizer" [ref=e197] [cursor=pointer]:
                    - /url: /tools/resizer/
                  - link "Image Cropper" [ref=e198] [cursor=pointer]:
                    - /url: /tools/cropper/
                  - link "Color Picker" [ref=e199] [cursor=pointer]:
                    - /url: /tools/color-picker/
                  - link "Color Extractor" [ref=e200] [cursor=pointer]:
                    - /url: /tools/dominant-color-extractor/
                  - link "All Image Tools" [ref=e201] [cursor=pointer]:
                    - /url: /image-tools/
              - generic [ref=e202]:
                - generic [ref=e203]:
                  - paragraph [ref=e204]: Aspect Ratio Calculator
                  - heading "Frequently Asked Questions" [level=2] [ref=e205]
                - list [ref=e206]:
                  - listitem [ref=e207]:
                    - group [ref=e208]:
                      - generic "How do I calculate the aspect ratio of an image?" [ref=e209] [cursor=pointer]:
                        - generic [ref=e210]:
                          - generic [ref=e211]: "01"
                          - generic [ref=e212]: How do I calculate the aspect ratio of an image?
                        - img [ref=e214]
                  - listitem [ref=e215]:
                    - group [ref=e216]:
                      - generic "How to find aspect ratio of an image without a calculator?" [ref=e217] [cursor=pointer]:
                        - generic [ref=e218]:
                          - generic [ref=e219]: "02"
                          - generic [ref=e220]: How to find aspect ratio of an image without a calculator?
                        - img [ref=e222]
                  - listitem [ref=e223]:
                    - group [ref=e224]:
                      - generic "What is 16:9 aspect ratio used for?" [ref=e225] [cursor=pointer]:
                        - generic [ref=e226]:
                          - generic [ref=e227]: "03"
                          - generic [ref=e228]: What is 16:9 aspect ratio used for?
                        - img [ref=e230]
                  - listitem [ref=e231]:
                    - group [ref=e232]:
                      - generic "What is 9:16 aspect ratio?" [ref=e233] [cursor=pointer]:
                        - generic [ref=e234]:
                          - generic [ref=e235]: "04"
                          - generic [ref=e236]: What is 9:16 aspect ratio?
                        - img [ref=e238]
                  - listitem [ref=e239]:
                    - group [ref=e240]:
                      - generic "How do I find the aspect ratio of an image online?" [ref=e241] [cursor=pointer]:
                        - generic [ref=e242]:
                          - generic [ref=e243]: "05"
                          - generic [ref=e244]: How do I find the aspect ratio of an image online?
                        - img [ref=e246]
                  - listitem [ref=e247]:
                    - group [ref=e248]:
                      - generic "What is the difference between aspect ratio and resolution?" [ref=e249] [cursor=pointer]:
                        - generic [ref=e250]:
                          - generic [ref=e251]: "06"
                          - generic [ref=e252]: What is the difference between aspect ratio and resolution?
                        - img [ref=e254]
                  - listitem [ref=e255]:
                    - group [ref=e256]:
                      - generic "How to resize an image without changing aspect ratio?" [ref=e257] [cursor=pointer]:
                        - generic [ref=e258]:
                          - generic [ref=e259]: "07"
                          - generic [ref=e260]: How to resize an image without changing aspect ratio?
                        - img [ref=e262]
                  - listitem [ref=e263]:
                    - group [ref=e264]:
                      - generic "What aspect ratio should I use for social media posts?" [ref=e265] [cursor=pointer]:
                        - generic [ref=e266]:
                          - generic [ref=e267]: "08"
                          - generic [ref=e268]: What aspect ratio should I use for social media posts?
                        - img [ref=e270]
              - complementary [ref=e271]:
                - generic [ref=e272]:
                  - paragraph [ref=e273]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e274]
                - generic [ref=e275]:
                  - link "Image Resizer Resize images for any platform" [ref=e276] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e277]: Image Resizer
                    - generic [ref=e278]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e279] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e280]: Image Cropper
                    - generic [ref=e281]: Crop images with preset ratios
                  - link "Color Picker Pick colors from any image" [ref=e282] [cursor=pointer]:
                    - /url: /tools/color-picker/
                    - strong [ref=e283]: Color Picker
                    - generic [ref=e284]: Pick colors from any image
                  - link "All Image Tools Browse our complete toolkit" [ref=e285] [cursor=pointer]:
                    - /url: /image-tools/
                    - strong [ref=e286]: All Image Tools
                    - generic [ref=e287]: Browse our complete toolkit
  - contentinfo [ref=e288]:
    - generic [ref=e289]:
      - generic [ref=e290]:
        - link "ToolBox Image — Home" [ref=e291] [cursor=pointer]:
          - /url: /
          - img [ref=e292]
          - generic [ref=e295]: ToolBox Image
        - paragraph [ref=e296]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e297]:
        - generic [ref=e298]:
          - heading "Tools" [level=4] [ref=e299]
          - list [ref=e300]:
            - listitem [ref=e301]:
              - link "Compressor" [ref=e302] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e303]:
              - link "Rotate Image" [ref=e304] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e305]:
              - link "Format Converter" [ref=e306] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e307]:
              - link "Image Resizer" [ref=e308] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e309]:
              - link "Image Cropper" [ref=e310] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e311]:
              - link "All Image Tools" [ref=e312] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e313]:
          - heading "Resources" [level=4] [ref=e314]
          - list [ref=e315]:
            - listitem [ref=e316]:
              - link "Blog" [ref=e317] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e318]:
              - link "FAQ" [ref=e319] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e320]:
          - heading "Company" [level=4] [ref=e321]
          - list [ref=e322]:
            - listitem [ref=e323]:
              - link "About" [ref=e324] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e325]:
              - link "Support" [ref=e326] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e327]:
              - link "Contact" [ref=e328] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e329]:
              - link "Privacy" [ref=e330] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e331]:
              - link "Terms" [ref=e332] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e333]:
      - paragraph [ref=e334]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e335]:
        - button "Select language" [ref=e337] [cursor=pointer]:
          - img [ref=e338]
          - generic [ref=e341]: EN
          - img [ref=e342]
        - paragraph [ref=e344]: All systems operational
  - generic [ref=e347]:
    - generic [ref=e349]:
      - link [ref=e350] [cursor=pointer]:
        - /url: //
      - generic [ref=e353]: Click here to see the girl from Kota
    - generic [ref=e355]:
      - link [ref=e356] [cursor=pointer]:
        - /url: //
      - generic [ref=e359]: NBA Playoffs — Watch free now!
    - generic [ref=e361]:
      - link [ref=e362] [cursor=pointer]:
        - /url: //
      - generic [ref=e365]: Help the Planet!
    - generic [ref=e367]:
      - link [ref=e368] [cursor=pointer]:
        - /url: //
      - generic [ref=e371]: West Finals — Stream free tonight
  - region "Notifications"
```

# Test source

```ts
  1605 |   });
  1606 | 
  1607 |   test('hidden file input exists and accepts images', async ({ page }) => {
  1608 |     await page.goto('/tools/background-remover/');
  1609 |     await page.waitForLoadState('domcontentloaded');
  1610 |     await expect(page.locator('[data-br-file-input]')).toBeHidden();
  1611 |     // Setting file should not throw
  1612 |     await page.locator('[data-br-file-input]').setInputFiles([TEST_IMAGE]);
  1613 |     // Verify file input was used (value reset after processing)
  1614 |     await page.waitForTimeout(500);
  1615 |   });
  1616 | });
  1617 | 
  1618 | test.describe('Art Filter tool', () => {
  1619 |   test('upload zone is visible', async ({ page }) => {
  1620 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1621 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1622 |   });
  1623 | 
  1624 |   test('filter buttons exist', async ({ page }) => {
  1625 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1626 |     const filterBtns = page.locator('[data-af-filter]');
  1627 |     await expect(filterBtns).toHaveCount(8);
  1628 |   });
  1629 | 
  1630 |   test('strength slider exists', async ({ page }) => {
  1631 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1632 |     const slider = page.locator('[data-af-strength]');
  1633 |     await expect(slider).toBeAttached();
  1634 |     await expect(slider).toHaveValue('50');
  1635 |   });
  1636 | 
  1637 |   test('hidden file input exists', async ({ page }) => {
  1638 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1639 |     await expect(page.locator('[data-af-file-input]')).toBeHidden();
  1640 |   });
  1641 | 
  1642 |   test('upload triggers preview area', async ({ page }) => {
  1643 |     await page.goto('/tools/art-filter/', { waitUntil: 'load' });
  1644 |     await page.locator('[data-af-file-input]').setInputFiles([TEST_IMAGE]);
  1645 |     await expect(page.locator('[data-af-preview]')).not.toBeHidden({ timeout: 10000 });
  1646 |   });
  1647 | });
  1648 | 
  1649 | test.describe('Text to Image Generator', () => {
  1650 |   test('prompt textarea is visible', async ({ page }) => {
  1651 |     await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
  1652 |     await expect(page.locator('[data-tti-prompt]')).toBeVisible({ timeout: 10000 });
  1653 |   });
  1654 | 
  1655 |   test('generate button is visible', async ({ page }) => {
  1656 |     await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
  1657 |     await expect(page.locator('[data-tti-generate]')).toBeVisible({ timeout: 10000 });
  1658 |   });
  1659 | 
  1660 |   test('no console errors on load', async ({ page }) => {
  1661 |     const errors = await collectErrors(page);
  1662 |     await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
  1663 |     expect(errors).toEqual([]);
  1664 |   });
  1665 | });
  1666 | 
  1667 | test.describe('Meme Generator', () => {
  1668 |   test('upload zone is visible', async ({ page }) => {
  1669 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1670 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1671 |   });
  1672 | 
  1673 |   test('top text input is visible', async ({ page }) => {
  1674 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1675 |     await expect(page.locator('[data-meme-top-text]')).toBeVisible({ timeout: 10000 });
  1676 |   });
  1677 | 
  1678 |   test('bottom text input is visible', async ({ page }) => {
  1679 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1680 |     await expect(page.locator('[data-meme-bottom-text]')).toBeVisible({ timeout: 10000 });
  1681 |   });
  1682 | 
  1683 |   test('no console errors on load', async ({ page }) => {
  1684 |     const errors = await collectErrors(page);
  1685 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1686 |     expect(errors).toEqual([]);
  1687 |   });
  1688 | 
  1689 |   test('uploads image and shows preview', async ({ page }) => {
  1690 |     await page.goto('/tools/meme-generator/', { waitUntil: 'load' });
  1691 |     await page.locator('[data-meme-file-input]').setInputFiles(['e2e/fixtures/demo-before.png']);
  1692 |     await expect(page.locator('[data-meme-preview]')).not.toBeHidden({ timeout: 10000 });
  1693 |   });
  1694 | });
  1695 | 
  1696 | test.describe('Aspect Ratio Calculator', () => {
  1697 |   test('page loads with tab buttons', async ({ page }) => {
  1698 |     await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
  1699 |     await expect(page.locator('[data-arc-tab]')).toHaveCount(3, { timeout: 10000 });
  1700 |   });
  1701 | 
  1702 |   test('no console errors on load', async ({ page }) => {
  1703 |     const errors = await collectErrors(page);
  1704 |     await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
> 1705 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
  1706 |   });
  1707 | 
  1708 |   test('preset buttons are visible', async ({ page }) => {
  1709 |     await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
  1710 |     const presets = page.locator('[data-arc-preset]');
  1711 |     await expect(presets).toHaveCount(10, { timeout: 10000 });
  1712 |   });
  1713 | 
  1714 |   test('tabs switch content', async ({ page }) => {
  1715 |     await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
  1716 |     const tabs = page.locator('[data-arc-tab]');
  1717 | 
  1718 |     // Click Dimensions → Ratio tab
  1719 |     await tabs.nth(0).click();
  1720 |     await expect(page.locator('[data-arc-panel="dimensions-to-ratio"]')).toBeVisible({ timeout: 5000 });
  1721 | 
  1722 |     // Click Ratio → Dimensions tab
  1723 |     await tabs.nth(1).click();
  1724 |     await expect(page.locator('[data-arc-panel="ratio-to-dimensions"]')).toBeVisible({ timeout: 5000 });
  1725 |   });
  1726 | 
  1727 |   test('upload zone is visible', async ({ page }) => {
  1728 |     await page.goto('/tools/aspect-ratio-calculator/', { waitUntil: 'load' });
  1729 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1730 |   });
  1731 | });
  1732 | 
  1733 | test.describe('Image to Base64', () => {
  1734 |   test('upload zone is visible', async ({ page }) => {
  1735 |     await page.goto('/tools/image-to-base64/', { waitUntil: 'load' });
  1736 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1737 |   });
  1738 | 
  1739 |   test('mode toggle buttons are visible', async ({ page }) => {
  1740 |     await page.goto('/tools/image-to-base64/', { waitUntil: 'load' });
  1741 |     await expect(page.locator('[data-b64-mode-btn]')).toHaveCount(2, { timeout: 10000 });
  1742 |   });
  1743 | 
  1744 |   test('no console errors on load', async ({ page }) => {
  1745 |     const errors = await collectErrors(page);
  1746 |     await page.goto('/tools/image-to-base64/', { waitUntil: 'load' });
  1747 |     expect(errors).toEqual([]);
  1748 |   });
  1749 | 
  1750 |   test('uploads image and shows output', async ({ page }) => {
  1751 |     await page.goto('/tools/image-to-base64/', { waitUntil: 'load' });
  1752 |     await page.locator('[data-b64-file-input]').setInputFiles([TEST_IMAGE]);
  1753 |     await expect(page.locator('[data-b64-output]')).not.toBeHidden({ timeout: 10000 });
  1754 |     await expect(page.locator('[data-b64-textarea]')).not.toHaveValue('', { timeout: 10000 });
  1755 |   });
  1756 | });
  1757 | 
  1758 | test.describe('QR Code Generator', () => {
  1759 |   test('QR type select is visible', async ({ page }) => {
  1760 |     await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
  1761 |     await expect(page.locator('[data-qr-type]')).toBeVisible({ timeout: 10000 });
  1762 |   });
  1763 | 
  1764 |   test('generate button is visible', async ({ page }) => {
  1765 |     await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
  1766 |     await expect(page.locator('[data-qr-generate]')).toBeVisible({ timeout: 10000 });
  1767 |   });
  1768 | 
  1769 |   test('size slider is visible', async ({ page }) => {
  1770 |     await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
  1771 |     await expect(page.locator('[data-qr-size]')).toBeVisible({ timeout: 10000 });
  1772 |   });
  1773 | 
  1774 |   test('no console errors on load', async ({ page }) => {
  1775 |     const errors = await collectErrors(page);
  1776 |     await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
  1777 |     expect(errors).toEqual([]);
  1778 |   });
  1779 | 
  1780 |   test('generates QR code from text input', async ({ page }) => {
  1781 |     await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
  1782 |     await page.locator('[data-qr-text]').fill('https://example.com');
  1783 |     await page.locator('[data-qr-generate]').click();
  1784 |     await expect(page.locator('[data-qr-preview]')).not.toBeHidden({ timeout: 10000 });
  1785 |     await expect(page.locator('[data-qr-canvas]')).toBeVisible({ timeout: 5000 });
  1786 |   });
  1787 | });
  1788 | 
  1789 | test.describe('Image Dimension Checker', () => {
  1790 |   test('upload area is visible', async ({ page }) => {
  1791 |     await page.goto('/tools/image-dimension-checker/', { waitUntil: 'load' });
  1792 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1793 |   });
  1794 | 
  1795 |   test('no console errors on load', async ({ page }) => {
  1796 |     const errors = await collectErrors(page);
  1797 |     await page.goto('/tools/image-dimension-checker/', { waitUntil: 'load' });
  1798 |     expect(errors).toEqual([]);
  1799 |   });
  1800 | 
  1801 |   test('uploads image and shows dimensions', async ({ page }) => {
  1802 |     await page.goto('/tools/image-dimension-checker/', { waitUntil: 'load' });
  1803 |     await page.locator('[data-dimc-file-input]').setInputFiles([TEST_IMAGE]);
  1804 |     await expect(page.locator('[data-dimc-results]')).not.toBeHidden({ timeout: 10000 });
  1805 |     await expect(page.locator('[data-dimc-dims]')).not.toHaveText('—', { timeout: 5000 });
```