# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Meme Generator >> no console errors on load
- Location: e2e/tools.spec.ts:1683:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: Meme Generator
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Meme Generator" [level=1] [ref=e63]
          - paragraph [ref=e64]: Create hilarious custom memes in seconds. Upload any image, add classic top and bottom text with Impact font, adjust text size, color, and stroke. All processing happens in your browser — no uploads, no sign-up, no watermark.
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
                  - paragraph [ref=e79]: JPEG, PNG, WEBP, AVIF, GIF
              - region "Settings" [ref=e80]:
                - heading "Settings" [level=2] [ref=e82]
                - generic [ref=e85]:
                  - generic [ref=e86]:
                    - generic [ref=e87]: Top Text
                    - textbox "Top Text" [ref=e88]:
                      - /placeholder: Enter top text...
                  - generic [ref=e89]:
                    - generic [ref=e90]: Bottom Text
                    - textbox "Bottom Text" [ref=e91]:
                      - /placeholder: Enter bottom text...
                  - generic [ref=e92]:
                    - generic [ref=e93]:
                      - generic [ref=e94]: Font
                      - combobox "Font" [ref=e95]:
                        - option "Impact" [selected]
                        - option "Arial"
                        - option "Arial Black"
                        - option "Comic Sans MS"
                        - option "Courier New"
                        - option "Georgia"
                        - option "Times New Roman"
                        - option "Trebuchet MS"
                        - option "Verdana"
                    - generic [ref=e96]:
                      - generic [ref=e97]: Font Size
                      - slider "Font Size 64px" [ref=e98]: "64"
                      - generic [ref=e99]: 64px
                  - generic [ref=e100]:
                    - generic [ref=e101]:
                      - generic [ref=e102]: Text Color
                      - textbox "Text Color" [ref=e103] [cursor=pointer]: "#ffffff"
                    - generic [ref=e104]:
                      - generic [ref=e105]: Stroke Color
                      - textbox "Stroke Color" [ref=e106] [cursor=pointer]: "#000000"
                  - generic [ref=e107]:
                    - generic [ref=e108]:
                      - generic [ref=e109]: Stroke Width
                      - slider "Stroke Width 4px" [ref=e110]: "4"
                      - generic [ref=e111]: 4px
                    - generic [ref=e112]:
                      - generic [ref=e113]: meme.autoSize
                      - generic [ref=e114]:
                        - button "meme.autoSize On" [ref=e115] [cursor=pointer]: Auto
                        - generic [ref=e116]: "On"
                  - button "Apply" [ref=e117] [cursor=pointer]:
                    - img [ref=e118]
                    - text: Apply
            - generic [ref=e121]:
              - navigation "Breadcrumb" [ref=e122]:
                - list [ref=e123]:
                  - listitem [ref=e124]:
                    - link "Home" [ref=e125] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e126]:
                    - text: /
                    - link "Image Tools" [ref=e127] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e128]: / Meme Generator — Create Custom Memes Online Free
              - generic [ref=e129]:
                - heading "Meme Generator Online Free — Create Custom Memes Without Sign-Up" [level=2] [ref=e130]
                - paragraph [ref=e131]:
                  - text: Our
                  - strong [ref=e132]: meme generator online free no sign-up
                  - text: lets you create hilarious custom memes in seconds. Upload any image, add classic top and bottom text with the iconic Impact font, and download your creation as a high-quality PNG — all without uploading to any server, creating an account, or dealing with watermarks.
                - paragraph [ref=e133]:
                  - text: Unlike other
                  - strong [ref=e134]: free meme makers
                  - text: that require registration, limit usage, or slap watermarks on your creations, ToolBox Image Meme Generator is completely free, unlimited, and private. Everything runs locally in your browser using the HTML5 Canvas API. Your images never leave your device.
                - heading "How to Make a Meme Online Free" [level=3] [ref=e135]
                - list [ref=e136]:
                  - listitem [ref=e137]:
                    - strong [ref=e138]: Upload an image
                    - text: — Click the upload area or drag and drop any image file onto this page. Supports JPG, PNG, WebP, AVIF, and GIF.
                  - listitem [ref=e139]:
                    - strong [ref=e140]: Type your meme text
                    - text: — Enter your top text and bottom text in the input fields. The text automatically centers and adjusts to fit your image.
                  - listitem [ref=e141]:
                    - strong [ref=e142]: Customize the style
                    - text: — Choose from 9 fonts including Impact (the classic meme font), adjust text size, pick text and stroke colors, and control stroke width.
                  - listitem [ref=e143]:
                    - strong [ref=e144]: Preview your meme
                    - text: — See your meme rendered in real time with full dimensions and file size. Click Apply to confirm the result.
                  - listitem [ref=e145]:
                    - strong [ref=e146]: Download
                    - text: — Save your meme as a PNG image. No watermarks, no branding, no hidden fees. Your files stay private on your device.
                - heading "Features" [level=3] [ref=e147]
                - list [ref=e148]:
                  - listitem [ref=e149]:
                    - strong [ref=e150]: Top & bottom text
                    - text: — Classic meme format with separate top and bottom text inputs that auto-center on your image.
                  - listitem [ref=e151]:
                    - strong [ref=e152]: Auto-size text
                    - text: — Text automatically scales to fit your image width so your meme text never overflows. Toggle off for manual size control.
                  - listitem [ref=e153]:
                    - strong [ref=e154]: 9 fonts
                    - text: — Impact (default), Arial, Arial Black, Comic Sans MS, Courier New, Georgia, Times New Roman, Trebuchet MS, and Verdana.
                  - listitem [ref=e155]:
                    - strong [ref=e156]: Custom colors
                    - text: — Choose text color (default white) and stroke color (default black) with color pickers for the classic meme look.
                  - listitem [ref=e157]:
                    - strong [ref=e158]: Adjustable stroke width
                    - text: — Control the thickness of your text outline from 1px to 12px for different visual effects.
                  - listitem [ref=e159]:
                    - strong [ref=e160]: No watermark
                    - text: — Your memes are completely clean. No logos, no branding, no attribution required.
                  - listitem [ref=e161]:
                    - strong [ref=e162]: Privacy-first
                    - text: — All processing happens locally. Your images never leave your device. Zero uploads.
                  - listitem [ref=e163]:
                    - strong [ref=e164]: Free forever
                    - text: — No sign-up, no paywall, no usage limits. Create unlimited memes.
                - heading "Why Use ToolBox Image Meme Generator?" [level=3] [ref=e165]
                - paragraph [ref=e166]:
                  - text: Most
                  - strong [ref=e167]: meme makers online
                  - text: either require sign-up, add watermarks, limit free usage, or upload your images to their servers. ToolBox Image is different. Every meme you create stays on your device — we never see your images. This makes it the most private
                  - strong [ref=e168]: browser meme generator
                  - text: available. Combined with zero cost, no watermarks, and unlimited usage, it is the best
                  - strong [ref=e169]: free meme maker no sign-up
                  - text: tool on the web.
                - paragraph [ref=e170]: Whether you need to create a quick joke for your group chat, prepare a meme for social media, or batch-create meme content without giving away your privacy, this tool delivers what you need in one clean interface.
                - heading "Supported Formats" [level=3] [ref=e171]
                - list [ref=e172]:
                  - listitem [ref=e173]:
                    - strong [ref=e174]: "Input:"
                    - text: JPEG, PNG, WebP, AVIF, GIF
                  - listitem [ref=e175]:
                    - strong [ref=e176]: "Output:"
                    - text: PNG with meme text applied
                - heading "Related Tools" [level=3] [ref=e177]
                - navigation [ref=e178]:
                  - link "Text to Image Generator" [ref=e179] [cursor=pointer]:
                    - /url: /tools/text-to-image/
                  - link "AI Art Filter" [ref=e180] [cursor=pointer]:
                    - /url: /tools/art-filter/
                  - link "Image Watermark" [ref=e181] [cursor=pointer]:
                    - /url: /tools/watermark/
                  - link "All Image Tools" [ref=e182] [cursor=pointer]:
                    - /url: /image-tools/
              - generic [ref=e183]:
                - generic [ref=e184]:
                  - paragraph [ref=e185]: Meme Generator
                  - heading "Frequently Asked Questions" [level=2] [ref=e186]
                - list [ref=e187]:
                  - listitem [ref=e188]:
                    - group [ref=e189]:
                      - generic "What is a meme generator online free no sign-up?" [ref=e190] [cursor=pointer]:
                        - generic [ref=e191]:
                          - generic [ref=e192]: "01"
                          - generic [ref=e193]: What is a meme generator online free no sign-up?
                        - img [ref=e195]
                  - listitem [ref=e196]:
                    - group [ref=e197]:
                      - generic "Can I make memes without uploading to a server?" [ref=e198] [cursor=pointer]:
                        - generic [ref=e199]:
                          - generic [ref=e200]: "02"
                          - generic [ref=e201]: Can I make memes without uploading to a server?
                        - img [ref=e203]
                  - listitem [ref=e204]:
                    - group [ref=e205]:
                      - generic "What font does this meme maker use?" [ref=e206] [cursor=pointer]:
                        - generic [ref=e207]:
                          - generic [ref=e208]: "03"
                          - generic [ref=e209]: What font does this meme maker use?
                        - img [ref=e211]
                  - listitem [ref=e212]:
                    - group [ref=e213]:
                      - generic "How do I add text to a meme?" [ref=e214] [cursor=pointer]:
                        - generic [ref=e215]:
                          - generic [ref=e216]: "04"
                          - generic [ref=e217]: How do I add text to a meme?
                        - img [ref=e219]
                  - listitem [ref=e220]:
                    - group [ref=e221]:
                      - generic "Can I customize the text style?" [ref=e222] [cursor=pointer]:
                        - generic [ref=e223]:
                          - generic [ref=e224]: "05"
                          - generic [ref=e225]: Can I customize the text style?
                        - img [ref=e227]
                  - listitem [ref=e228]:
                    - group [ref=e229]:
                      - generic "Is there a watermark on the generated memes?" [ref=e230] [cursor=pointer]:
                        - generic [ref=e231]:
                          - generic [ref=e232]: "06"
                          - generic [ref=e233]: Is there a watermark on the generated memes?
                        - img [ref=e235]
                  - listitem [ref=e236]:
                    - group [ref=e237]:
                      - generic "What image formats are supported?" [ref=e238] [cursor=pointer]:
                        - generic [ref=e239]:
                          - generic [ref=e240]: "07"
                          - generic [ref=e241]: What image formats are supported?
                        - img [ref=e243]
                  - listitem [ref=e244]:
                    - group [ref=e245]:
                      - generic "Can I make memes on my phone?" [ref=e246] [cursor=pointer]:
                        - generic [ref=e247]:
                          - generic [ref=e248]: "08"
                          - generic [ref=e249]: Can I make memes on my phone?
                        - img [ref=e251]
              - complementary [ref=e252]:
                - generic [ref=e253]:
                  - paragraph [ref=e254]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e255]
                - generic [ref=e256]:
                  - link "Text to Image Generator Create AI images from text" [ref=e257] [cursor=pointer]:
                    - /url: /tools/text-to-image/
                    - strong [ref=e258]: Text to Image Generator
                    - generic [ref=e259]: Create AI images from text
                  - link "AI Art Filter Apply artistic effects to photos" [ref=e260] [cursor=pointer]:
                    - /url: /tools/art-filter/
                    - strong [ref=e261]: AI Art Filter
                    - generic [ref=e262]: Apply artistic effects to photos
                  - link "Image Watermark Add text watermarks to images" [ref=e263] [cursor=pointer]:
                    - /url: /tools/watermark/
                    - strong [ref=e264]: Image Watermark
                    - generic [ref=e265]: Add text watermarks to images
                  - link "All Image Tools Browse our complete toolkit" [ref=e266] [cursor=pointer]:
                    - /url: /image-tools/
                    - strong [ref=e267]: All Image Tools
                    - generic [ref=e268]: Browse our complete toolkit
  - contentinfo [ref=e269]:
    - generic [ref=e270]:
      - generic [ref=e271]:
        - link "ToolBox Image — Home" [ref=e272] [cursor=pointer]:
          - /url: /
          - img [ref=e273]
          - generic [ref=e276]: ToolBox Image
        - paragraph [ref=e277]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e278]:
        - generic [ref=e279]:
          - heading "Tools" [level=4] [ref=e280]
          - list [ref=e281]:
            - listitem [ref=e282]:
              - link "Compressor" [ref=e283] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e284]:
              - link "Rotate Image" [ref=e285] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e286]:
              - link "Format Converter" [ref=e287] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e288]:
              - link "Image Resizer" [ref=e289] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e290]:
              - link "Image Cropper" [ref=e291] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e292]:
              - link "All Image Tools" [ref=e293] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e294]:
          - heading "Resources" [level=4] [ref=e295]
          - list [ref=e296]:
            - listitem [ref=e297]:
              - link "Blog" [ref=e298] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e299]:
              - link "FAQ" [ref=e300] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e301]:
          - heading "Company" [level=4] [ref=e302]
          - list [ref=e303]:
            - listitem [ref=e304]:
              - link "About" [ref=e305] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e306]:
              - link "Support" [ref=e307] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e308]:
              - link "Contact" [ref=e309] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e310]:
              - link "Privacy" [ref=e311] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e312]:
              - link "Terms" [ref=e313] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e314]:
      - paragraph [ref=e315]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e316]:
        - button "Select language" [ref=e318] [cursor=pointer]:
          - img [ref=e319]
          - generic [ref=e322]: EN
          - img [ref=e323]
        - paragraph [ref=e325]: All systems operational
  - generic [ref=e328]:
    - generic [ref=e330]:
      - link [ref=e331] [cursor=pointer]:
        - /url: //
      - generic [ref=e334]: "Inside Out 2: Stream Now!"
    - generic [ref=e336]:
      - link [ref=e337] [cursor=pointer]:
        - /url: //
      - generic [ref=e340]: "Crypto Casino: Check Out Now!"
    - generic [ref=e342]:
      - link [ref=e343] [cursor=pointer]:
        - /url: //
      - generic [ref=e346]: Slots with 98% RTP. Confirmed. Spin
    - generic [ref=e348]:
      - link [ref=e349] [cursor=pointer]:
        - /url: //
      - generic [ref=e352]: Hi! Are you single?
  - region "Notifications"
```

# Test source

```ts
  1586 |     await expect(page.locator('[data-converter-format="jpeg"]')).toBeVisible();
  1587 |   });
  1588 | });
  1589 | 
  1590 | test.describe('Background Remover', () => {
  1591 |   test('page loads with upload zone', async ({ page }) => {
  1592 |     const errors: string[] = [];
  1593 |     page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1594 |     await page.goto('/tools/background-remover/');
  1595 |     await page.waitForLoadState('domcontentloaded');
  1596 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1597 |     expect(errors.length).toBe(0);
  1598 |   });
  1599 | 
  1600 |   test('color buttons exist in DOM', async ({ page }) => {
  1601 |     await page.goto('/tools/background-remover/');
  1602 |     await page.waitForLoadState('domcontentloaded');
  1603 |     const colorBtns = page.locator('[data-br-color]');
  1604 |     await expect(colorBtns).toHaveCount(6);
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
> 1686 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  1705 |     expect(errors).toEqual([]);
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
```