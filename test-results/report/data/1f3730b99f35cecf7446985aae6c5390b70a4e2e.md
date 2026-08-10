# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Text to Image Generator >> generate button is visible
- Location: e2e/tools.spec.ts:1655:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[data-tti-generate]')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('[data-tti-generate]')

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
        - listitem: Text to Image Generator
    - text: Live Live
    - heading "Text to Image Generator" [level=1]
    - paragraph: Turn your words into images with AI-powered generation. Describe any scene, concept, or idea, and our tool creates a unique image using the FLUX model via Pollinations.ai. Choose from multiple aspect ratios, adjust the seed for reproducible results, and download your creations in PNG format. No sign-up, no API keys, no server-side processing — just type and generate.
    - main:
      - article:
        - heading "Text to Image Generator" [level=2]
        - paragraph: textToImage.subtitle
        - textbox "textToImage.prompt"
        - text: textToImage.model
        - combobox "textToImage.model":
          - option "FLUX" [selected]
          - option "FLUX-Realism"
          - option "FLUX-Anime"
          - option "Any-Dark"
        - text: textToImage.size
        - combobox "textToImage.size":
          - option "textToImage.square" [selected]
          - option "textToImage.landscape"
          - option "textToImage.portrait"
          - option "textToImage.wide"
        - text: textToImage.seed
        - spinbutton "textToImage.seed textToImage.random" [disabled]
        - checkbox "textToImage.random" [checked]
        - text: textToImage.random
        - radiogroup:
          - radio "textToImage.cloudflare textToImage.limited 10 left today" [checked]
          - radio "textToImage.pollinations textToImage.unlimited"
        - button "textToImage.generate"
        - navigation "Breadcrumb":
          - list:
            - listitem:
              - link "Home":
                - /url: /
            - listitem:
              - text: /
              - link "Image Tools":
                - /url: /image-tools/
            - listitem: / Text to Image Generator — Create AI Images from Text
        - heading "Free Text to Image Generator — Create AI Images Online" [level=2]
        - paragraph: Our free text-to-image generator transforms your words into stunning AI-generated images in seconds. Powered by the FLUX model via Pollinations.ai, this tool lets you create unique images from any text description without signing up, installing software, or providing API keys.
        - heading "How It Works" [level=3]
        - list:
          - listitem:
            - strong: Describe your image
            - text: — Type a detailed description of what you want to see. Be specific about subjects, styles, colors, lighting, and composition for the best results.
          - listitem:
            - strong: Choose settings
            - text: — Select your preferred image size (square, landscape, portrait, or wide), choose from multiple AI models, and optionally set a seed for reproducible results.
          - listitem:
            - strong: Generate
            - text: — Click the Generate button and the AI creates your image in seconds. The more detailed your prompt, the better the results.
          - listitem:
            - strong: Download or refine
            - text: — Download your image as PNG, or tweak your prompt and generate again until you get the perfect result.
        - heading "Features" [level=3]
        - list:
          - listitem:
            - strong: Multiple AI models
            - text: — Choose from FLUX, FLUX-Realism, FLUX-Anime, and more for different artistic styles.
          - listitem:
            - strong: Adjustable sizes
            - text: — Generate images in Square (1024×1024), Landscape (1280×720), Portrait (720×1280), or Wide (1920×1080).
          - listitem:
            - strong: Seed control
            - text: — Use a specific seed value to get reproducible results. The same prompt + same seed = same image every time.
          - listitem:
            - strong: No sign-up required
            - text: — Start generating immediately. No accounts, no API keys, no hidden costs.
          - listitem:
            - strong: Download as PNG
            - text: — Save your generated images in high-quality PNG format.
        - heading "Tips for Better Prompts" [level=3]
        - list:
          - listitem:
            - strong: Be specific
            - text: — Instead of "a cat", try "a fluffy orange cat sitting on a windowsill with sunlight streaming in"
          - listitem:
            - strong: Include style cues
            - text: — Add words like "photorealistic", "oil painting", "digital art", "cinematic lighting" to guide the AI
          - listitem:
            - strong: Describe composition
            - text: — Mention camera angles, perspective, foreground/background elements
          - listitem:
            - strong: Add mood and atmosphere
            - text: — Words like "serene", "dramatic", "misty", "vibrant" help set the tone
          - listitem:
            - strong: Experiment
            - text: — Try different variations of the same prompt to explore creative possibilities
        - heading "Common Use Cases" [level=3]
        - list:
          - listitem:
            - strong: Social media content
            - text: — Create unique images for Instagram, Twitter, and other platforms
          - listitem:
            - strong: Blog illustrations
            - text: — Generate custom visuals for blog posts and articles
          - listitem:
            - strong: Concept art
            - text: — Visualize ideas for design projects, marketing campaigns, or creative work
          - listitem:
            - strong: Presentation visuals
            - text: — Create eye-catching slides and presentation backgrounds
          - listitem:
            - strong: Personal projects
            - text: — Generate artwork, wallpapers, and creative images for personal use
        - heading "Supported Formats" [level=3]
        - list:
          - listitem:
            - strong: "Output:"
            - text: PNG format with high-quality image generation
          - listitem:
            - strong: "Sizes:"
            - text: 1024×1024, 1280×720, 720×1280, 1920×1080
        - heading "Related Tools" [level=3]
        - navigation:
          - link "AI Art Filter":
            - /url: /tools/art-filter/
          - link "Image Sharpen":
            - /url: /tools/sharpen/
          - link "Color Correction":
            - /url: /tools/color-correction/
          - link "All Image Tools":
            - /url: /image-tools/
        - paragraph: Text to Image Generator
        - heading "Frequently Asked Questions" [level=2]
        - list:
          - listitem:
            - group: What is a text-to-image generator?
          - listitem:
            - group: Is this text-to-image generator really free?
          - listitem:
            - group: What model does this tool use?
          - listitem:
            - group: Can I use the generated images commercially?
          - listitem:
            - group: Why does it say "Rate limited" when I generate?
          - listitem:
            - group: Can I control the image size?
          - listitem:
            - group: How do I get the same image again?
          - listitem:
            - group: Is my privacy protected when using this tool?
        - complementary:
          - paragraph: Related Tools
          - heading "More Image Tools" [level=2]
          - link "AI Art Filter Apply artistic effects to photos":
            - /url: /tools/art-filter/
            - strong: AI Art Filter
            - text: Apply artistic effects to photos
          - link "Image Sharpen Enhance image details and clarity":
            - /url: /tools/sharpen/
            - strong: Image Sharpen
            - text: Enhance image details and clarity
          - link "Image Resizer Resize images for any platform":
            - /url: /tools/resizer/
            - strong: Image Resizer
            - text: Resize images for any platform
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
        - /url: /tools/rotator/
    - listitem:
      - link "Format Converter":
        - /url: /tools/converter/
    - listitem:
      - link "Image Resizer":
        - /url: /tools/resizer/
    - listitem:
      - link "Image Cropper":
        - /url: /tools/cropper/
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
- text: Real women. Real photos. Real chats!
- link:
  - /url: //
- text: "Scream VI: Watch now for free"
- link:
  - /url: //
- text: Hey You! Click for my number!
- link:
  - /url: //
- text: Ukrainian girls looking for men
- region "Notifications"
```

# Test source

```ts
  1557 |     await page.goto('/tools/blur-image/', { waitUntil: 'load' });
  1558 |     await page.locator('[data-blur-file-input]').setInputFiles([TEST_IMAGE]);
  1559 |     await page.waitForTimeout(2000);
  1560 |     await page.locator('[data-blur-strength]').fill('10');
  1561 |     await page.waitForTimeout(1000);
  1562 |     await expect(page.locator('[data-blur-download-btn]')).toBeVisible({ timeout: 15000 });
  1563 |     const { suggestedName, buffer } = await captureDownload(
  1564 |       page,
  1565 |       page.locator('[data-blur-download-btn]')
  1566 |     );
  1567 |     expect(suggestedName).toMatch(/demo-before_blurred\..+$/i);
  1568 |     expect(buffer.length).toBeGreaterThan(500);
  1569 |   });
  1570 | });
  1571 | 
  1572 | test.describe('AVIF to JPG Converter', () => {
  1573 |   test('page loads with no console errors', async ({ page }) => {
  1574 |     const errors: string[] = [];
  1575 |     page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  1576 |     await page.goto('/tools/avif-to-jpg/');
  1577 |     await page.waitForLoadState('domcontentloaded');
  1578 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  1579 |     expect(errors.length).toBe(0);
  1580 |   });
  1581 | 
  1582 |   test('converter format buttons are present', async ({ page }) => {
  1583 |     await page.goto('/tools/avif-to-jpg/');
  1584 |     await page.waitForLoadState('domcontentloaded');
  1585 |     await expect(page.locator('[data-converter-formats]')).toBeVisible({ timeout: 10000 });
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
> 1657 |     await expect(page.locator('[data-tti-generate]')).toBeVisible({ timeout: 10000 });
       |                                                       ^ Error: expect(locator).toBeVisible() failed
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
```