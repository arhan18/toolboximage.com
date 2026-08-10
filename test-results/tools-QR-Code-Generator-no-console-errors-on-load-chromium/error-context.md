# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> QR Code Generator >> no console errors on load
- Location: e2e/tools.spec.ts:1774:3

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
              - generic [ref=e57]: QR Code Generator
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "QR Code Generator" [level=1] [ref=e63]
          - paragraph [ref=e64]: Create custom QR codes instantly in your browser. Generate QR codes for URLs, text, WiFi networks, vCards, email addresses, phone numbers, and SMS messages. Customize colors, size, and error correction level. Download as PNG or SVG. No sign-up, no tracking, no uploads — everything runs locally.
        - main [ref=e65]:
          - article [ref=e66]:
            - generic [ref=e67]:
              - heading "qr.title" [level=2] [ref=e69]
              - generic [ref=e71]:
                - generic [ref=e73]:
                  - generic [ref=e74]: QR Type
                  - combobox "QR Type" [ref=e75] [cursor=pointer]:
                    - option "Text / URL" [selected]
                    - option "WiFi"
                    - option "vCard (Contact)"
                    - option "Email"
                    - option "SMS"
                    - option "Phone"
                - generic [ref=e77]:
                  - generic [ref=e78]: Content
                  - textbox "Content" [ref=e79]:
                    - /placeholder: https://example.com
                - button "Generate QR Code" [ref=e81] [cursor=pointer]:
                  - img [ref=e82]
                  - text: Generate QR Code
              - region "Settings" [ref=e87]:
                - heading "Settings" [level=2] [ref=e89]
                - generic [ref=e91]:
                  - generic [ref=e92]:
                    - generic [ref=e93]: Size
                    - generic [ref=e94]:
                      - slider "Size 256px" [ref=e95] [cursor=pointer]: "256"
                      - generic [ref=e96]: 256px
                  - generic [ref=e97]:
                    - generic [ref=e98]: Error Correction
                    - combobox "Error Correction" [ref=e99] [cursor=pointer]:
                      - option "L (7%)"
                      - option "M (15%)" [selected]
                      - option "Q (25%)"
                      - option "H (30%)"
                  - generic [ref=e100]:
                    - generic [ref=e101]:
                      - generic [ref=e102]: Foreground Color
                      - textbox "Foreground Color" [ref=e103] [cursor=pointer]: "#000000"
                    - generic [ref=e104]:
                      - generic [ref=e105]: Background Color
                      - textbox "Background Color" [ref=e106] [cursor=pointer]: "#ffffff"
                  - group "Download" [ref=e107]:
                    - generic [ref=e108]: Download
                    - generic [ref=e109]:
                      - generic [ref=e110] [cursor=pointer]:
                        - radio "PNG" [checked] [ref=e111]
                        - generic [ref=e112]: PNG
                      - generic [ref=e113] [cursor=pointer]:
                        - radio "SVG" [ref=e114]
                        - generic [ref=e115]: SVG
            - generic [ref=e117]:
              - navigation "Breadcrumb" [ref=e118]:
                - list [ref=e119]:
                  - listitem [ref=e120]:
                    - link "Home" [ref=e121] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e122]:
                    - text: /
                    - link "Image Tools" [ref=e123] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e124]: / QR Code Generator — Create Custom QR Codes Online Free
              - generic [ref=e125]:
                - heading "Generate Custom QR Codes Online Free — Create QR Codes for URLs, WiFi, vCards & More" [level=2] [ref=e126]
                - paragraph [ref=e127]:
                  - text: ToolBox Image
                  - strong [ref=e128]: QR Code Generator
                  - text: is a free online tool for
                  - strong [ref=e129]: creating custom QR codes
                  - text: with full design control. Generate QR codes for
                  - strong [ref=e130]: URLs, WiFi networks, vCards, emails, SMS messages, and phone numbers
                  - text: — all with customizable colors, sizes, and error correction levels. Download as
                  - strong [ref=e131]: PNG or SVG
                  - text: ", or copy to clipboard."
                - paragraph [ref=e132]:
                  - text: Unlike online QR code generators that track your data or limit features to paid plans, ToolBox Image QR Code Generator processes everything locally in your browser using the
                  - strong [ref=e133]: Canvas API
                  - text: . Your data never leaves your device. Generate unlimited static QR codes with custom branding colors, choose from 4 error correction levels, and get vector SVG output for print materials — all free and without sign-up.
                - heading "6 QR Code Types" [level=3] [ref=e134]
                - list [ref=e135]:
                  - listitem [ref=e136]:
                    - strong [ref=e137]: "URL / Text:"
                    - text: Encode any website link or plain text. Perfect for marketing materials, product packaging, and restaurant menus.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "WiFi:"
                    - text: Encode network credentials (SSID, password, security type). Scan to connect instantly — no password typing needed. Supports WPA/WPA2/WEP/None.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "vCard:"
                    - text: Encode contact details — name, phone, email, organization, website. Scan to save directly to phone's address book.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Email:"
                    - text: Encode recipient email address with optional subject line. Opens the device's default email app with pre-filled fields.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "SMS:"
                    - text: Encode a phone number with optional message body. Opens the messaging app ready to send.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Phone:"
                    - text: Encode a phone number. Scan to immediately start a call — great for business cards and contact stickers.
                - heading "Customization Options" [level=3] [ref=e148]
                - list [ref=e149]:
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "Foreground Color:"
                    - text: Change the QR code dot color to match your brand. Dark colors on light backgrounds scan best.
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "Background Color:"
                    - text: Set a custom background color. Light or white colors work best for reliable scanning.
                  - listitem [ref=e154]:
                    - strong [ref=e155]: "Size:"
                    - text: Adjust from 100px to 1000px for any use case — small for business cards, large for posters and banners.
                  - listitem [ref=e156]:
                    - strong [ref=e157]: "Error Correction:"
                    - text: Choose from 4 levels — L (7%), M (15%), Q (25%), H (30%). Higher levels allow more damage before the code becomes unreadable.
                - heading "Why Use ToolBox Image QR Code Generator?" [level=3] [ref=e158]
                - list [ref=e159]:
                  - listitem [ref=e160]:
                    - strong [ref=e161]: "100% Private:"
                    - text: Your data never leaves your browser. No tracking, no server logs, no data collection.
                  - listitem [ref=e162]:
                    - strong [ref=e163]: "Static, Permanent Codes:"
                    - text: The generated QR codes encode data directly — they never expire and require no third-party service to work.
                  - listitem [ref=e164]:
                    - strong [ref=e165]: "Vector SVG Output:"
                    - text: Download as SVG for print-quality QR codes at any size without pixelation.
                  - listitem [ref=e166]:
                    - strong [ref=e167]: "Color Customization:"
                    - text: Match QR codes to your brand colors for professional marketing materials.
                  - listitem [ref=e168]:
                    - strong [ref=e169]: "Free Forever:"
                    - text: No sign-up, no paywall, no usage limits. Generate unlimited QR codes.
                - heading "How to Generate a QR Code Online" [level=3] [ref=e170]
                - paragraph [ref=e171]: "Creating QR codes with ToolBox Image is quick and easy:"
                - list [ref=e172]:
                  - listitem [ref=e173]:
                    - strong [ref=e174]: Select Type
                    - text: — Choose the QR code type (URL, WiFi, vCard, Email, SMS, or Phone) from the type selector.
                  - listitem [ref=e175]:
                    - strong [ref=e176]: Enter Data
                    - text: — Fill in the fields for your selected type. Each type shows the relevant input fields.
                  - listitem [ref=e177]:
                    - strong [ref=e178]: Customize
                    - text: — Pick your foreground and background colors, adjust size, and choose error correction level.
                  - listitem [ref=e179]:
                    - strong [ref=e180]: Preview
                    - text: — See your QR code update in real time as you make changes.
                  - listitem [ref=e181]:
                    - strong [ref=e182]: Download / Copy
                    - text: — Download as PNG or SVG, or copy the QR code image to your clipboard.
                - heading "Common Use Cases" [level=3] [ref=e183]
                - list [ref=e184]:
                  - listitem [ref=e185]:
                    - strong [ref=e186]: "Sharing WiFi credentials:"
                    - text: Print a QR code for your guest WiFi and place it in your office, cafe, or waiting room. Guests scan and connect without asking for the password.
                  - listitem [ref=e187]:
                    - strong [ref=e188]: "Digital business cards (vCard):"
                    - text: Add a vCard QR code to your printed business cards, email signature, or LinkedIn profile. Recipients scan to save your contact details instantly.
                  - listitem [ref=e189]:
                    - strong [ref=e190]: "Marketing materials:"
                    - text: Add QR codes to flyers, brochures, posters, and billboards linking to your website, landing page, or promotional video.
                  - listitem [ref=e191]:
                    - strong [ref=e192]: "Event tickets:"
                    - text: Generate unique QR codes for event tickets, registration confirmations, and digital passes.
                  - listitem [ref=e193]:
                    - strong [ref=e194]: "Restaurant menus:"
                    - text: Create contactless menu QR codes that diners scan with their phones to view your menu online.
                  - listitem [ref=e195]:
                    - strong [ref=e196]: "Contactless payments:"
                    - text: Generate QR codes linked to payment links or UPI IDs for quick, contactless transactions.
              - generic [ref=e197]:
                - generic [ref=e198]:
                  - paragraph [ref=e199]: QR Code Generator
                  - heading "Frequently Asked Questions" [level=2] [ref=e200]
                - list [ref=e201]:
                  - listitem [ref=e202]:
                    - group [ref=e203]:
                      - generic "Can I change the QR code colors?" [ref=e204] [cursor=pointer]:
                        - generic [ref=e205]:
                          - generic [ref=e206]: "01"
                          - generic [ref=e207]: Can I change the QR code colors?
                        - img [ref=e209]
                  - listitem [ref=e210]:
                    - group [ref=e211]:
                      - generic "What error correction level should I use?" [ref=e212] [cursor=pointer]:
                        - generic [ref=e213]:
                          - generic [ref=e214]: "02"
                          - generic [ref=e215]: What error correction level should I use?
                        - img [ref=e217]
                  - listitem [ref=e218]:
                    - group [ref=e219]:
                      - generic "Can I download as SVG?" [ref=e220] [cursor=pointer]:
                        - generic [ref=e221]:
                          - generic [ref=e222]: "03"
                          - generic [ref=e223]: Can I download as SVG?
                        - img [ref=e225]
                  - listitem [ref=e226]:
                    - group [ref=e227]:
                      - generic "Do QR codes expire?" [ref=e228] [cursor=pointer]:
                        - generic [ref=e229]:
                          - generic [ref=e230]: "04"
                          - generic [ref=e231]: Do QR codes expire?
                        - img [ref=e233]
                  - listitem [ref=e234]:
                    - group [ref=e235]:
                      - generic "Can I generate a QR code for WiFi?" [ref=e236] [cursor=pointer]:
                        - generic [ref=e237]:
                          - generic [ref=e238]: "05"
                          - generic [ref=e239]: Can I generate a QR code for WiFi?
                        - img [ref=e241]
                  - listitem [ref=e242]:
                    - group [ref=e243]:
                      - generic "What is a vCard QR code?" [ref=e244] [cursor=pointer]:
                        - generic [ref=e245]:
                          - generic [ref=e246]: "06"
                          - generic [ref=e247]: What is a vCard QR code?
                        - img [ref=e249]
                  - listitem [ref=e250]:
                    - group [ref=e251]:
                      - generic "Can I generate QR codes on my phone?" [ref=e252] [cursor=pointer]:
                        - generic [ref=e253]:
                          - generic [ref=e254]: "07"
                          - generic [ref=e255]: Can I generate QR codes on my phone?
                        - img [ref=e257]
              - complementary [ref=e258]:
                - generic [ref=e259]:
                  - paragraph [ref=e260]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e261]
                - generic [ref=e262]:
                  - link "Image Compressor Compress images without losing quality" [ref=e263] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e264]: Image Compressor
                    - generic [ref=e265]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e266] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e267]: Image Converter
                    - generic [ref=e268]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e269] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e270]: Image Resizer
                    - generic [ref=e271]: Resize images for any platform
                  - link "Rotate Image Rotate and flip images" [ref=e272] [cursor=pointer]:
                    - /url: /tools/rotator/
                    - strong [ref=e273]: Rotate Image
                    - generic [ref=e274]: Rotate and flip images
  - contentinfo [ref=e275]:
    - generic [ref=e276]:
      - generic [ref=e277]:
        - link "ToolBox Image — Home" [ref=e278] [cursor=pointer]:
          - /url: /
          - img [ref=e279]
          - generic [ref=e282]: ToolBox Image
        - paragraph [ref=e283]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e284]:
        - generic [ref=e285]:
          - heading "Tools" [level=4] [ref=e286]
          - list [ref=e287]:
            - listitem [ref=e288]:
              - link "Compressor" [ref=e289] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e290]:
              - link "Rotate Image" [ref=e291] [cursor=pointer]:
                - /url: /tools/rotator/
            - listitem [ref=e292]:
              - link "Format Converter" [ref=e293] [cursor=pointer]:
                - /url: /tools/converter/
            - listitem [ref=e294]:
              - link "Image Resizer" [ref=e295] [cursor=pointer]:
                - /url: /tools/resizer/
            - listitem [ref=e296]:
              - link "Image Cropper" [ref=e297] [cursor=pointer]:
                - /url: /tools/cropper/
            - listitem [ref=e298]:
              - link "All Image Tools" [ref=e299] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e300]:
          - heading "Resources" [level=4] [ref=e301]
          - list [ref=e302]:
            - listitem [ref=e303]:
              - link "Blog" [ref=e304] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e305]:
              - link "FAQ" [ref=e306] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e307]:
          - heading "Company" [level=4] [ref=e308]
          - list [ref=e309]:
            - listitem [ref=e310]:
              - link "About" [ref=e311] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e312]:
              - link "Support" [ref=e313] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e314]:
              - link "Contact" [ref=e315] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e316]:
              - link "Privacy" [ref=e317] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e318]:
              - link "Terms" [ref=e319] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e320]:
      - paragraph [ref=e321]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e322]:
        - button "Select language" [ref=e324] [cursor=pointer]:
          - img [ref=e325]
          - generic [ref=e328]: EN
          - img [ref=e329]
        - paragraph [ref=e331]: All systems operational
  - region "Notifications"
```

# Test source

```ts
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
> 1777 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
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