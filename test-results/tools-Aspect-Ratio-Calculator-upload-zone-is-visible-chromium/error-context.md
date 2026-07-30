# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Aspect Ratio Calculator >> upload zone is visible
- Location: e2e/tools.spec.ts:1727:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('[data-tool-upload]')
Expected: visible
Received: hidden
Timeout:  10000ms

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('[data-tool-upload]')
    22 × locator resolved to <div tabindex="0" role="button" data-tool-upload="" id="tool-upload-zone" class="tool-upload-zone" data-astro-cid-yduszh2r="" aria-label="Drop images anywhere on this page, or click to browse">…</div>
       - unexpected value "hidden"

```

```yaml
- link "Skip to content":
  - /url: "#main"
- banner:
  - navigation "Main navigation":
    - link "ToolBox Image — Home":
      - /url: /
      - text: ToolBox Image
    - button "Tools"
    - link "Blog":
      - /url: /blog/
    - link "FAQ":
      - /url: /faq/
    - link "About":
      - /url: /about/
    - button "Select language": EN
    - link "Contact":
      - /url: /contact/
    - button "Switch to light mode": Light Dark
- main:
  - article:
    - navigation "Breadcrumb":
      - list:
        - listitem:
          - link "Tools":
            - /url: /
        - listitem:
          - link "All Image Tools":
            - /url: /image-tools
        - listitem: Aspect Ratio Calculator
    - text: Live Live
    - heading "Aspect Ratio Calculator" [level=1]
    - paragraph: Calculate aspect ratios instantly. Enter width and height to get a simplified ratio (16:9, 4:3, etc.), decimal value, and orientation detection. Pick a preset ratio and one dimension to find the missing value. Resize images while preserving proportions. Upload any image to auto-detect its aspect ratio. All processing happens in your browser — no uploads, no servers.
    - main:
      - article:
        - paragraph: Calculate aspect ratios, find missing dimensions, and resize while keeping proportions.
        - tablist:
          - tab "Dimensions → Ratio" [selected]
          - tab "Ratio → Dimensions"
          - tab "Resize"
        - heading "Enter width and height to find the aspect ratio" [level=3]
        - text: Width
        - spinbutton "Width": "1920"
        - text: Height
        - spinbutton "Height": "1080"
        - text: Simplified Ratio 16:9 Decimal 1.78:1 Orientation aspectRatio.landscape · 16:9
        - paragraph: 16:9 (1.78:1)
        - navigation "Breadcrumb":
          - list:
            - listitem:
              - link "Home":
                - /url: /
            - listitem:
              - text: /
              - link "Image Tools":
                - /url: /image-tools/
            - listitem: / Calculate Image Aspect Ratio Online Free — Aspect Ratio Calculator
        - heading "Calculate Image Aspect Ratio Online Free — Find Any Ratio Instantly" [level=2]
        - paragraph:
          - text: Need to
          - strong: calculate the aspect ratio of an image
          - text: but do not want to do the math yourself? Our free tool lets you
          - strong: find image aspect ratio online
          - text: in seconds. Whether you are resizing photos for social media, checking video dimensions for YouTube, or preparing print layouts, this
          - strong: image aspect ratio checker
          - text: gives you instant results with a live visual preview.
        - paragraph:
          - text: You can either enter width and height values to get the simplified ratio, or upload an image to auto-detect its dimensions. All processing happens locally in your browser — nothing is uploaded to any server. Use it to
          - strong: calculate aspect ratio from width and height
          - text: ", find the missing dimension from a preset ratio, or resize an image while keeping perfect proportions."
        - heading "How to Find the Aspect Ratio of an Image" [level=3]
        - list:
          - listitem:
            - strong: Dimensions → Ratio
            - text: — Enter width and height values to get the simplified ratio, decimal value (e.g., 1.78:1), orientation (landscape/portrait/square), and closest standard aspect ratio.
          - listitem:
            - strong: Ratio → Dimensions
            - text: — Pick a preset ratio like 16:9, 4:3, or 1:1, then enter either the target width or height. The calculator instantly computes the missing dimension and shows the total resolution.
          - listitem:
            - strong: Resize
            - text: — Enter original dimensions and a target width or height. The tool automatically calculates the other dimension to preserve the exact aspect ratio.
          - listitem:
            - strong: Upload an image
            - text: — Upload any image file (JPG, PNG, WebP, AVIF) to auto-detect its pixel dimensions and calculate its aspect ratio instantly.
        - heading "Features" [level=3]
        - list:
          - listitem:
            - strong: 10 common presets
            - text: — 16:9, 9:16, 4:3, 3:2, 1:1, 21:9, 4:5, 5:4, 2:1, 32:9 for instant access to popular ratios.
          - listitem:
            - strong: Custom ratio support
            - text: — Enter any width and height to calculate the exact aspect ratio.
          - listitem:
            - strong: Image upload
            - text: — Upload any image to auto-detect its dimensions and calculate its aspect ratio.
          - listitem:
            - strong: Live visual preview
            - text: — See a real-time shape visualization of your aspect ratio that updates as you change values.
          - listitem:
            - strong: Orientation detection
            - text: — Automatically detects whether your dimensions are landscape, portrait, or square.
          - listitem:
            - strong: Closest standard ratio
            - text: — Shows the nearest common aspect ratio when your dimensions don't exactly match a standard preset.
          - listitem:
            - strong: Three calculation modes
            - text: — Dimensions to ratio, ratio to dimensions, and resize while preserving proportions.
          - listitem:
            - strong: Pixel count
            - text: — Displays total megapixels for any calculated resolution.
        - heading "Common Aspect Ratios Reference" [level=3]
        - table:
          - rowgroup:
            - row "Ratio Decimal Common Uses":
              - columnheader "Ratio"
              - columnheader "Decimal"
              - columnheader "Common Uses"
          - rowgroup:
            - row "16:9 1.78 YouTube, HDTV, monitors, streaming":
              - cell "16:9"
              - cell "1.78"
              - cell "YouTube, HDTV, monitors, streaming"
            - row "9:16 0.56 TikTok, Instagram Reels, YouTube Shorts":
              - cell "9:16"
              - cell "0.56"
              - cell "TikTok, Instagram Reels, YouTube Shorts"
            - row "4:3 1.33 Presentations, tablets, classic TV":
              - cell "4:3"
              - cell "1.33"
              - cell "Presentations, tablets, classic TV"
            - row "3:2 1.50 DSLR photography, 35mm film":
              - cell "3:2"
              - cell "1.50"
              - cell "DSLR photography, 35mm film"
            - row "1:1 1.00 Instagram feed, profile pictures":
              - cell "1:1"
              - cell "1.00"
              - cell "Instagram feed, profile pictures"
            - row "21:9 2.33 Ultrawide monitors, cinematic video":
              - cell "21:9"
              - cell "2.33"
              - cell "Ultrawide monitors, cinematic video"
            - row "4:5 0.80 Instagram portrait posts":
              - cell "4:5"
              - cell "0.80"
              - cell "Instagram portrait posts"
            - row "5:4 1.25 8×10 prints, medium format":
              - cell "5:4"
              - cell "1.25"
              - cell "8×10 prints, medium format"
        - heading "Why You Need to Calculate Image Aspect Ratio Correctly" [level=3]
        - paragraph:
          - text: Whether you are creating YouTube thumbnails, Instagram posts, TikTok videos, or print layouts, using the correct aspect ratio is essential. A wrong ratio causes stretched images, black bars, or awkward cropping. Our tool helps you
          - strong: find the aspect ratio of any image
          - text: and resize it while keeping perfect proportions — whether you need 16:9 for YouTube, 9:16 for TikTok, 4:5 for Instagram portrait, or 1:1 for social media profiles.
        - heading "Aspect Ratio Best Practices" [level=3]
        - list:
          - listitem:
            - strong: Consistency
            - text: — Use the same aspect ratio for all images in a gallery or website to maintain visual harmony.
          - listitem:
            - strong: Platform specs
            - text: — Always check each platform's recommended aspect ratio before creating content.
          - listitem:
            - strong: Cropping vs padding
            - text: — Crop images to fill the frame when the center content is most important; use padding (black bars) when you cannot lose any content.
          - listitem:
            - strong: Print preparation
            - text: — Match the aspect ratio to your print size to avoid awkward cropping or borders.
        - navigation:
          - link "Image Resizer":
            - /url: /tools/resizer/
          - link "Image Cropper":
            - /url: /tools/cropper/
          - link "Color Picker":
            - /url: /tools/color-picker/
          - link "Color Extractor":
            - /url: /tools/dominant-color-extractor/
          - link "All Image Tools":
            - /url: /image-tools/
        - paragraph: Aspect Ratio Calculator
        - heading "Frequently Asked Questions" [level=2]
        - list:
          - listitem:
            - group: How do I calculate the aspect ratio of an image?
          - listitem:
            - group: How to find aspect ratio of an image without a calculator?
          - listitem:
            - group: What is 16:9 aspect ratio used for?
          - listitem:
            - group: What is 9:16 aspect ratio?
          - listitem:
            - group: How do I find the aspect ratio of an image online?
          - listitem:
            - group: What is the difference between aspect ratio and resolution?
          - listitem:
            - group: How to resize an image without changing aspect ratio?
          - listitem:
            - group: What aspect ratio should I use for social media posts?
        - complementary:
          - paragraph: Related Tools
          - heading "More Image Tools" [level=2]
          - link "Image Resizer Resize images for any platform":
            - /url: /tools/resizer/
            - strong: Image Resizer
            - text: Resize images for any platform
          - link "Image Cropper Crop images with preset ratios":
            - /url: /tools/cropper/
            - strong: Image Cropper
            - text: Crop images with preset ratios
          - link "Color Picker Pick colors from any image":
            - /url: /tools/color-picker/
            - strong: Color Picker
            - text: Pick colors from any image
          - link "All Image Tools Browse our complete toolkit":
            - /url: /image-tools/
            - strong: All Image Tools
            - text: Browse our complete toolkit
- contentinfo:
  - link "ToolBox Image — Home":
    - /url: /
    - text: ToolBox Image
  - paragraph: Fast image tools that run entirely in your browser. No uploads. No compromises.
  - heading "Tools" [level=4]
  - list:
    - listitem:
      - link "Compressor":
        - /url: /compressor/
    - listitem:
      - link "Rotate Image":
        - /url: /rotator/
    - listitem:
      - link "Format Converter":
        - /url: /converter/
    - listitem:
      - link "Image Resizer":
        - /url: /resizer/
    - listitem:
      - link "Image Cropper":
        - /url: /cropper/
    - listitem:
      - link "All Image Tools":
        - /url: /image-tools/
  - heading "Resources" [level=4]
  - list:
    - listitem:
      - link "Blog":
        - /url: /blog/
    - listitem:
      - link "FAQ":
        - /url: /faq/
  - heading "Company" [level=4]
  - list:
    - listitem:
      - link "About":
        - /url: /about/
    - listitem:
      - link "Support":
        - /url: /support/
    - listitem:
      - link "Contact":
        - /url: /contact/
    - listitem:
      - link "Privacy":
        - /url: /legal/privacy/
    - listitem:
      - link "Terms":
        - /url: /legal/terms/
  - paragraph: © 2026 ToolBox Image. All rights reserved.
  - button "Select language": EN
  - paragraph: All systems operational
- link:
  - /url: //
- text: Find a girl! 100% Free website!
- link:
  - /url: //
- text: "Backrooms: Watch now horror you can’t escape"
- link:
  - /url: //
- text: Monaco GP — Live tonight!
- link:
  - /url: //
- text: Browse like no one's watching. Click to protect
- region "Notifications"
```

# Test source

```ts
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
> 1729 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
       |                                                      ^ Error: expect(locator).toBeVisible() failed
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