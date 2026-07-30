# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image to Base64 >> no console errors on load
- Location: e2e/tools.spec.ts:1744:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 8

- Array []
+ Array [
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
+   "atOptions is not defined",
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
              - generic [ref=e57]: Image to Base64
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image to Base64" [level=1] [ref=e63]
          - paragraph [ref=e64]: Convert any image to a Base64 data URI or raw base64 string entirely in your browser. Supports JPG, PNG, WebP, AVIF, GIF, and SVG. Get the base64 string with one click copy, see size comparison with overhead percentage, and generate ready-to-use HTML/CSS code snippets. All processing happens locally — no uploads, no servers.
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
                  - paragraph [ref=e79]: JPEG, PNG, WEBP, AVIF, GIF, SVG+XML
              - generic [ref=e80] [cursor=pointer]: Paste an image (Ctrl+V)
              - button "Clear" [ref=e82] [cursor=pointer]
            - generic [ref=e84]:
              - navigation "Breadcrumb" [ref=e85]:
                - list [ref=e86]:
                  - listitem [ref=e87]:
                    - link "Home" [ref=e88] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e89]:
                    - text: /
                    - link "Image Tools" [ref=e90] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e91]: / Image to Base64 Converter — Encode Images Online Free
              - generic [ref=e92]:
                - heading "Convert Images to Base64 Online Free — Data URI & Raw Base64 Encoder" [level=2] [ref=e93]
                - paragraph [ref=e94]:
                  - text: ToolBox Image
                  - strong [ref=e95]: to Base64
                  - text: is a fast browser-based tool for
                  - strong [ref=e96]: converting images to Base64
                  - text: strings. Whether you need a
                  - strong [ref=e97]: Data URL
                  - text: to embed an image directly in HTML or CSS, or a
                  - strong [ref=e98]: Raw Base64
                  - text: string for APIs and data transmission, this free online tool handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e99]:
                  - text: Unlike online Base64 encoders that send your files to a remote server, ToolBox Image to Base64 processes everything locally using the
                  - strong [ref=e100]: HTML5 Canvas API
                  - text: and
                  - strong [ref=e101]: File API
                  - text: . Your images stay on your device, making this one of the most secure image encoding tools available. The tool shows a
                  - strong [ref=e102]: size comparison
                  - text: between your original file and the Base64 output so you can see the encoding overhead (typically ~33%) before deciding to use inline embedding.
                - heading "Data URL & Raw Base64 — Two Output Modes" [level=3] [ref=e103]
                - list [ref=e104]:
                  - listitem [ref=e105]:
                    - strong [ref=e106]: "Data URL:"
                    - text: Includes the MIME type prefix (
                    - code [ref=e107]: data:image/png;base64,...
                    - text: ). Ready to use in HTML
                    - code [ref=e108]: img
                    - code [ref=e109]: src
                    - text: attributes, CSS
                    - code [ref=e110]: background-image
                    - code [ref=e111]: url()
                    - text: ", and JavaScript. One-click copy gets you a fully usable data URI."
                  - listitem [ref=e112]:
                    - strong [ref=e113]: "Raw Base64:"
                    - text: Just the encoded string without any prefix. Perfect for when you need to add your own data URI prefix, send Base64 data to REST APIs, or store encoded image data in databases.
                - heading "Why Use ToolBox Image to Base64 Converter?" [level=3] [ref=e114]
                - list [ref=e115]:
                  - listitem [ref=e116]:
                    - strong [ref=e117]: "100% Private:"
                    - text: No uploads, no servers. All encoding happens in your browser.
                  - listitem [ref=e118]:
                    - strong [ref=e119]: "Two Output Modes:"
                    - text: Data URL and Raw Base64 toggle — use whichever fits your use case.
                  - listitem [ref=e120]:
                    - strong [ref=e121]: "One-Click Copy:"
                    - text: Copy the Base64 string or ready-to-use code snippets instantly.
                  - listitem [ref=e122]:
                    - strong [ref=e123]: "Size Comparison:"
                    - text: See original file size vs Base64 size with exact overhead percentage.
                  - listitem [ref=e124]:
                    - strong [ref=e125]: "Paste Support:"
                    - text: Paste images directly from your clipboard for instant encoding.
                  - listitem [ref=e126]:
                    - strong [ref=e127]: "Code Snippets:"
                    - text: Copy ready-to-use HTML
                    - code [ref=e128]: <img>
                    - text: and CSS
                    - code [ref=e129]: background-image
                    - text: snippets.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: "Free Forever:"
                    - text: No sign-up, no paywall, no credit card. Unlimited conversions.
                - heading "How to Convert an Image to Base64 Online" [level=3] [ref=e132]
                - paragraph [ref=e133]: "Converting images to Base64 with ToolBox Image is quick and easy:"
                - list [ref=e134]:
                  - listitem [ref=e135]:
                    - strong [ref=e136]: Upload or Paste
                    - text: — Click the upload area, drag and drop an image, or paste from clipboard (Ctrl+V / Cmd+V).
                  - listitem [ref=e137]:
                    - strong [ref=e138]: Choose Output Mode
                    - text: — Toggle between Data URL and Raw Base64 depending on your needs.
                  - listitem [ref=e139]:
                    - strong [ref=e140]: Copy Base64
                    - text: — Click the copy button next to the Base64 output to copy it to your clipboard.
                  - listitem [ref=e141]:
                    - strong [ref=e142]: Use It
                    - text: — Paste the Base64 string into your HTML, CSS, JavaScript, or API request.
                - heading "Common Use Cases" [level=3] [ref=e143]
                - list [ref=e144]:
                  - listitem [ref=e145]:
                    - strong [ref=e146]: "Embedding images in HTML emails:"
                    - text: Many email clients block external image downloads. Embedding images as Base64 data URIs ensures they display immediately without relying on external hosting.
                  - listitem [ref=e147]:
                    - strong [ref=e148]: "Inline images in CSS:"
                    - text: Use Base64 data URIs in CSS
                    - code [ref=e149]: background-image
                    - text: to eliminate HTTP requests for small icons, patterns, and decorative elements.
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "Data URIs for small icons:"
                    - text: For icons under 10KB, Base64 inline embedding can reduce HTTP requests and improve page load performance.
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "Embedding images in JavaScript/JSON:"
                    - text: Pass image data as Base64 strings in API responses, embed in JavaScript modules, or store in databases without file storage systems.
                  - listitem [ref=e154]:
                    - strong [ref=e155]: "Base64 encoding for APIs:"
                    - text: Many REST APIs accept image data as Base64-encoded strings. Encode images locally before sending to APIs without needing server-side encoding.
              - generic [ref=e156]:
                - generic [ref=e157]:
                  - paragraph [ref=e158]: Image to Base64 Converter
                  - heading "Frequently Asked Questions" [level=2] [ref=e159]
                - list [ref=e160]:
                  - listitem [ref=e161]:
                    - group [ref=e162]:
                      - generic "What is a Base64 data URI?" [ref=e163] [cursor=pointer]:
                        - generic [ref=e164]:
                          - generic [ref=e165]: "01"
                          - generic [ref=e166]: What is a Base64 data URI?
                        - img [ref=e168]
                  - listitem [ref=e169]:
                    - group [ref=e170]:
                      - generic "Does this Base64 converter work offline?" [ref=e171] [cursor=pointer]:
                        - generic [ref=e172]:
                          - generic [ref=e173]: "02"
                          - generic [ref=e174]: Does this Base64 converter work offline?
                        - img [ref=e176]
                  - listitem [ref=e177]:
                    - group [ref=e178]:
                      - generic "What image formats are supported for Base64 conversion?" [ref=e179] [cursor=pointer]:
                        - generic [ref=e180]:
                          - generic [ref=e181]: "03"
                          - generic [ref=e182]: What image formats are supported for Base64 conversion?
                        - img [ref=e184]
                  - listitem [ref=e185]:
                    - group [ref=e186]:
                      - generic "What is the difference between Data URL and Raw Base64?" [ref=e187] [cursor=pointer]:
                        - generic [ref=e188]:
                          - generic [ref=e189]: "04"
                          - generic [ref=e190]: What is the difference between Data URL and Raw Base64?
                        - img [ref=e192]
                  - listitem [ref=e193]:
                    - group [ref=e194]:
                      - generic "Is my image uploaded to any server?" [ref=e195] [cursor=pointer]:
                        - generic [ref=e196]:
                          - generic [ref=e197]: "05"
                          - generic [ref=e198]: Is my image uploaded to any server?
                        - img [ref=e200]
                  - listitem [ref=e201]:
                    - group [ref=e202]:
                      - generic "Does Base64 encoding increase file size?" [ref=e203] [cursor=pointer]:
                        - generic [ref=e204]:
                          - generic [ref=e205]: "06"
                          - generic [ref=e206]: Does Base64 encoding increase file size?
                        - img [ref=e208]
              - complementary [ref=e209]:
                - generic [ref=e210]:
                  - paragraph [ref=e211]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e212]
                - generic [ref=e213]:
                  - link "Image Compressor Compress images without losing quality" [ref=e214] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e215]: Image Compressor
                    - generic [ref=e216]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e217] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e218]: Image Converter
                    - generic [ref=e219]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e220] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e221]: Image Resizer
                    - generic [ref=e222]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e223] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e224]: Image Cropper
                    - generic [ref=e225]: Crop images with preset ratios
  - contentinfo [ref=e226]:
    - generic [ref=e227]:
      - generic [ref=e228]:
        - link "ToolBox Image — Home" [ref=e229] [cursor=pointer]:
          - /url: /
          - img [ref=e230]
          - generic [ref=e233]: ToolBox Image
        - paragraph [ref=e234]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e235]:
        - generic [ref=e236]:
          - heading "Tools" [level=4] [ref=e237]
          - list [ref=e238]:
            - listitem [ref=e239]:
              - link "Compressor" [ref=e240] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e241]:
              - link "Rotate Image" [ref=e242] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e243]:
              - link "Format Converter" [ref=e244] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e245]:
              - link "Image Resizer" [ref=e246] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e247]:
              - link "Image Cropper" [ref=e248] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e249]:
              - link "All Image Tools" [ref=e250] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e251]:
          - heading "Resources" [level=4] [ref=e252]
          - list [ref=e253]:
            - listitem [ref=e254]:
              - link "Blog" [ref=e255] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e256]:
              - link "FAQ" [ref=e257] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e258]:
          - heading "Company" [level=4] [ref=e259]
          - list [ref=e260]:
            - listitem [ref=e261]:
              - link "About" [ref=e262] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e263]:
              - link "Support" [ref=e264] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e265]:
              - link "Contact" [ref=e266] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e267]:
              - link "Privacy" [ref=e268] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e269]:
              - link "Terms" [ref=e270] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e271]:
      - paragraph [ref=e272]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e273]:
        - button "Select language" [ref=e275] [cursor=pointer]:
          - img [ref=e276]
          - generic [ref=e279]: EN
          - img [ref=e280]
        - paragraph [ref=e282]: All systems operational
  - generic [ref=e285]:
    - generic [ref=e287]:
      - link [ref=e288] [cursor=pointer]:
        - /url: //
      - generic [ref=e291]: Girls from Instagram looking for a date
    - generic [ref=e293]:
      - link [ref=e294] [cursor=pointer]:
        - /url: //
      - generic [ref=e297]: Monaco GP — Live tonight!
    - generic [ref=e299]:
      - link [ref=e300] [cursor=pointer]:
        - /url: //
      - generic [ref=e303]: Click here to see the girl from Kota
    - generic [ref=e305]:
      - link [ref=e306] [cursor=pointer]:
        - /url: //
      - generic [ref=e309]: Indiana Jones and the Dial of Destiny
  - region "Notifications"
```

# Test source

```ts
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
> 1747 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  1806 |     await expect(page.locator('[data-dimc-standards]')).not.toBeHidden({ timeout: 5000 });
  1807 |   });
  1808 | 
  1809 |   test('clear button hides results', async ({ page }) => {
  1810 |     await page.goto('/tools/image-dimension-checker/', { waitUntil: 'load' });
  1811 |     await page.locator('[data-dimc-file-input]').setInputFiles([TEST_IMAGE]);
  1812 |     await expect(page.locator('[data-dimc-results]')).not.toBeHidden({ timeout: 10000 });
  1813 |     await page.locator('[data-dimc-clear]').click();
  1814 |     await expect(page.locator('[data-dimc-results]')).toBeHidden({ timeout: 5000 });
  1815 |   });
  1816 | });
  1817 | 
```