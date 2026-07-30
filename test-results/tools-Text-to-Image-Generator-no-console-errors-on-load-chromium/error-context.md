# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Text to Image Generator >> no console errors on load
- Location: e2e/tools.spec.ts:1660:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/9/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/9/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/9/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: Text to Image Generator
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Text to Image Generator" [level=1] [ref=e63]
          - paragraph [ref=e64]: Turn your words into images with AI-powered generation. Describe any scene, concept, or idea, and our tool creates a unique image using the FLUX model via Pollinations.ai. Choose from multiple aspect ratios, adjust the seed for reproducible results, and download your creations in PNG format. No sign-up, no API keys, no server-side processing — just type and generate.
        - main [ref=e65]:
          - article [ref=e66]:
            - generic [ref=e67]:
              - generic [ref=e68]:
                - heading "Text to Image Generator" [level=2] [ref=e69]
                - paragraph [ref=e70]: textToImage.subtitle
              - generic [ref=e71]:
                - textbox "textToImage.prompt" [ref=e73]
                - generic [ref=e74]:
                  - generic [ref=e75]:
                    - generic [ref=e76]: textToImage.model
                    - combobox "textToImage.model" [ref=e77] [cursor=pointer]:
                      - option "FLUX" [selected]
                      - option "FLUX-Realism"
                      - option "FLUX-Anime"
                      - option "Any-Dark"
                  - generic [ref=e78]:
                    - generic [ref=e79]: textToImage.size
                    - combobox "textToImage.size" [ref=e80] [cursor=pointer]:
                      - option "textToImage.square" [selected]
                      - option "textToImage.landscape"
                      - option "textToImage.portrait"
                      - option "textToImage.wide"
                  - generic [ref=e81]:
                    - generic [ref=e82]: textToImage.seed
                    - generic [ref=e83]:
                      - spinbutton "textToImage.seed textToImage.random" [disabled] [ref=e84]
                      - generic [ref=e85] [cursor=pointer]:
                        - checkbox "textToImage.random" [checked] [ref=e86]
                        - generic [ref=e87]: textToImage.random
                - radiogroup [ref=e89]:
                  - radio "textToImage.cloudflare textToImage.limited 10 left today" [checked] [ref=e90] [cursor=pointer]:
                    - text: textToImage.cloudflare
                    - generic [ref=e91]: textToImage.limited
                    - generic [ref=e92]: 10 left today
                  - radio "textToImage.pollinations textToImage.unlimited" [ref=e93] [cursor=pointer]:
                    - text: textToImage.pollinations
                    - generic [ref=e94]: textToImage.unlimited
                - button "textToImage.generate" [ref=e95] [cursor=pointer]:
                  - img [ref=e96]
                  - text: textToImage.generate
            - generic [ref=e101]:
              - navigation "Breadcrumb" [ref=e102]:
                - list [ref=e103]:
                  - listitem [ref=e104]:
                    - link "Home" [ref=e105] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e106]:
                    - text: /
                    - link "Image Tools" [ref=e107] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e108]: / Text to Image Generator — Create AI Images from Text
              - generic [ref=e109]:
                - heading "Free Text to Image Generator — Create AI Images Online" [level=2] [ref=e110]
                - paragraph [ref=e111]: Our free text-to-image generator transforms your words into stunning AI-generated images in seconds. Powered by the FLUX model via Pollinations.ai, this tool lets you create unique images from any text description without signing up, installing software, or providing API keys.
                - heading "How It Works" [level=3] [ref=e112]
                - list [ref=e113]:
                  - listitem [ref=e114]:
                    - strong [ref=e115]: Describe your image
                    - text: — Type a detailed description of what you want to see. Be specific about subjects, styles, colors, lighting, and composition for the best results.
                  - listitem [ref=e116]:
                    - strong [ref=e117]: Choose settings
                    - text: — Select your preferred image size (square, landscape, portrait, or wide), choose from multiple AI models, and optionally set a seed for reproducible results.
                  - listitem [ref=e118]:
                    - strong [ref=e119]: Generate
                    - text: — Click the Generate button and the AI creates your image in seconds. The more detailed your prompt, the better the results.
                  - listitem [ref=e120]:
                    - strong [ref=e121]: Download or refine
                    - text: — Download your image as PNG, or tweak your prompt and generate again until you get the perfect result.
                - heading "Features" [level=3] [ref=e122]
                - list [ref=e123]:
                  - listitem [ref=e124]:
                    - strong [ref=e125]: Multiple AI models
                    - text: — Choose from FLUX, FLUX-Realism, FLUX-Anime, and more for different artistic styles.
                  - listitem [ref=e126]:
                    - strong [ref=e127]: Adjustable sizes
                    - text: — Generate images in Square (1024×1024), Landscape (1280×720), Portrait (720×1280), or Wide (1920×1080).
                  - listitem [ref=e128]:
                    - strong [ref=e129]: Seed control
                    - text: — Use a specific seed value to get reproducible results. The same prompt + same seed = same image every time.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: No sign-up required
                    - text: — Start generating immediately. No accounts, no API keys, no hidden costs.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: Download as PNG
                    - text: — Save your generated images in high-quality PNG format.
                - heading "Tips for Better Prompts" [level=3] [ref=e134]
                - list [ref=e135]:
                  - listitem [ref=e136]:
                    - strong [ref=e137]: Be specific
                    - text: — Instead of "a cat", try "a fluffy orange cat sitting on a windowsill with sunlight streaming in"
                  - listitem [ref=e138]:
                    - strong [ref=e139]: Include style cues
                    - text: — Add words like "photorealistic", "oil painting", "digital art", "cinematic lighting" to guide the AI
                  - listitem [ref=e140]:
                    - strong [ref=e141]: Describe composition
                    - text: — Mention camera angles, perspective, foreground/background elements
                  - listitem [ref=e142]:
                    - strong [ref=e143]: Add mood and atmosphere
                    - text: — Words like "serene", "dramatic", "misty", "vibrant" help set the tone
                  - listitem [ref=e144]:
                    - strong [ref=e145]: Experiment
                    - text: — Try different variations of the same prompt to explore creative possibilities
                - heading "Common Use Cases" [level=3] [ref=e146]
                - list [ref=e147]:
                  - listitem [ref=e148]:
                    - strong [ref=e149]: Social media content
                    - text: — Create unique images for Instagram, Twitter, and other platforms
                  - listitem [ref=e150]:
                    - strong [ref=e151]: Blog illustrations
                    - text: — Generate custom visuals for blog posts and articles
                  - listitem [ref=e152]:
                    - strong [ref=e153]: Concept art
                    - text: — Visualize ideas for design projects, marketing campaigns, or creative work
                  - listitem [ref=e154]:
                    - strong [ref=e155]: Presentation visuals
                    - text: — Create eye-catching slides and presentation backgrounds
                  - listitem [ref=e156]:
                    - strong [ref=e157]: Personal projects
                    - text: — Generate artwork, wallpapers, and creative images for personal use
                - heading "Supported Formats" [level=3] [ref=e158]
                - list [ref=e159]:
                  - listitem [ref=e160]:
                    - strong [ref=e161]: "Output:"
                    - text: PNG format with high-quality image generation
                  - listitem [ref=e162]:
                    - strong [ref=e163]: "Sizes:"
                    - text: 1024×1024, 1280×720, 720×1280, 1920×1080
                - heading "Related Tools" [level=3] [ref=e164]
                - navigation [ref=e165]:
                  - link "AI Art Filter" [ref=e166] [cursor=pointer]:
                    - /url: /tools/art-filter/
                  - link "Image Sharpen" [ref=e167] [cursor=pointer]:
                    - /url: /tools/sharpen/
                  - link "Color Correction" [ref=e168] [cursor=pointer]:
                    - /url: /tools/color-correction/
                  - link "All Image Tools" [ref=e169] [cursor=pointer]:
                    - /url: /image-tools/
              - generic [ref=e170]:
                - generic [ref=e171]:
                  - paragraph [ref=e172]: Text to Image Generator
                  - heading "Frequently Asked Questions" [level=2] [ref=e173]
                - list [ref=e174]:
                  - listitem [ref=e175]:
                    - group [ref=e176]:
                      - generic "What is a text-to-image generator?" [ref=e177] [cursor=pointer]:
                        - generic [ref=e178]:
                          - generic [ref=e179]: "01"
                          - generic [ref=e180]: What is a text-to-image generator?
                        - img [ref=e182]
                  - listitem [ref=e183]:
                    - group [ref=e184]:
                      - generic "Is this text-to-image generator really free?" [ref=e185] [cursor=pointer]:
                        - generic [ref=e186]:
                          - generic [ref=e187]: "02"
                          - generic [ref=e188]: Is this text-to-image generator really free?
                        - img [ref=e190]
                  - listitem [ref=e191]:
                    - group [ref=e192]:
                      - generic "What model does this tool use?" [ref=e193] [cursor=pointer]:
                        - generic [ref=e194]:
                          - generic [ref=e195]: "03"
                          - generic [ref=e196]: What model does this tool use?
                        - img [ref=e198]
                  - listitem [ref=e199]:
                    - group [ref=e200]:
                      - generic "Can I use the generated images commercially?" [ref=e201] [cursor=pointer]:
                        - generic [ref=e202]:
                          - generic [ref=e203]: "04"
                          - generic [ref=e204]: Can I use the generated images commercially?
                        - img [ref=e206]
                  - listitem [ref=e207]:
                    - group [ref=e208]:
                      - generic "Why does it say \"Rate limited\" when I generate?" [ref=e209] [cursor=pointer]:
                        - generic [ref=e210]:
                          - generic [ref=e211]: "05"
                          - generic [ref=e212]: Why does it say "Rate limited" when I generate?
                        - img [ref=e214]
                  - listitem [ref=e215]:
                    - group [ref=e216]:
                      - generic "Can I control the image size?" [ref=e217] [cursor=pointer]:
                        - generic [ref=e218]:
                          - generic [ref=e219]: "06"
                          - generic [ref=e220]: Can I control the image size?
                        - img [ref=e222]
                  - listitem [ref=e223]:
                    - group [ref=e224]:
                      - generic "How do I get the same image again?" [ref=e225] [cursor=pointer]:
                        - generic [ref=e226]:
                          - generic [ref=e227]: "07"
                          - generic [ref=e228]: How do I get the same image again?
                        - img [ref=e230]
                  - listitem [ref=e231]:
                    - group [ref=e232]:
                      - generic "Is my privacy protected when using this tool?" [ref=e233] [cursor=pointer]:
                        - generic [ref=e234]:
                          - generic [ref=e235]: "08"
                          - generic [ref=e236]: Is my privacy protected when using this tool?
                        - img [ref=e238]
              - complementary [ref=e239]:
                - generic [ref=e240]:
                  - paragraph [ref=e241]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e242]
                - generic [ref=e243]:
                  - link "AI Art Filter Apply artistic effects to photos" [ref=e244] [cursor=pointer]:
                    - /url: /tools/art-filter/
                    - strong [ref=e245]: AI Art Filter
                    - generic [ref=e246]: Apply artistic effects to photos
                  - link "Image Sharpen Enhance image details and clarity" [ref=e247] [cursor=pointer]:
                    - /url: /tools/sharpen/
                    - strong [ref=e248]: Image Sharpen
                    - generic [ref=e249]: Enhance image details and clarity
                  - link "Image Resizer Resize images for any platform" [ref=e250] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e251]: Image Resizer
                    - generic [ref=e252]: Resize images for any platform
                  - link "All Image Tools Browse our complete toolkit" [ref=e253] [cursor=pointer]:
                    - /url: /image-tools/
                    - strong [ref=e254]: All Image Tools
                    - generic [ref=e255]: Browse our complete toolkit
  - contentinfo [ref=e256]:
    - generic [ref=e257]:
      - generic [ref=e258]:
        - link "ToolBox Image — Home" [ref=e259] [cursor=pointer]:
          - /url: /
          - img [ref=e260]
          - generic [ref=e263]: ToolBox Image
        - paragraph [ref=e264]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e265]:
        - generic [ref=e266]:
          - heading "Tools" [level=4] [ref=e267]
          - list [ref=e268]:
            - listitem [ref=e269]:
              - link "Compressor" [ref=e270] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e271]:
              - link "Rotate Image" [ref=e272] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e273]:
              - link "Format Converter" [ref=e274] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e275]:
              - link "Image Resizer" [ref=e276] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e277]:
              - link "Image Cropper" [ref=e278] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e279]:
              - link "All Image Tools" [ref=e280] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e281]:
          - heading "Resources" [level=4] [ref=e282]
          - list [ref=e283]:
            - listitem [ref=e284]:
              - link "Blog" [ref=e285] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e286]:
              - link "FAQ" [ref=e287] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e288]:
          - heading "Company" [level=4] [ref=e289]
          - list [ref=e290]:
            - listitem [ref=e291]:
              - link "About" [ref=e292] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e293]:
              - link "Support" [ref=e294] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e295]:
              - link "Contact" [ref=e296] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e297]:
              - link "Privacy" [ref=e298] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e299]:
              - link "Terms" [ref=e300] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e301]:
      - paragraph [ref=e302]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e303]:
        - button "Select language" [ref=e305] [cursor=pointer]:
          - img [ref=e306]
          - generic [ref=e309]: EN
          - img [ref=e310]
        - paragraph [ref=e312]: All systems operational
  - generic [ref=e315]:
    - generic [ref=e317]:
      - link [ref=e318] [cursor=pointer]:
        - /url: //
      - generic [ref=e321]: Played 10 minutes. Withdrew $4k. Join now
    - generic [ref=e323]:
      - link [ref=e324] [cursor=pointer]:
        - /url: //
      - generic [ref=e327]: Chat and flirt with real girls!
    - generic [ref=e329]:
      - link [ref=e330] [cursor=pointer]:
        - /url: //
      - generic [ref=e333]: Hey Honey! Wanna Date?
    - generic [ref=e335]:
      - link [ref=e336] [cursor=pointer]:
        - /url: //
      - generic [ref=e339]: You won’t believe who messaged you..
  - region "Notifications"
```

# Test source

```ts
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
  1657 |     await expect(page.locator('[data-tti-generate]')).toBeVisible({ timeout: 10000 });
  1658 |   });
  1659 | 
  1660 |   test('no console errors on load', async ({ page }) => {
  1661 |     const errors = await collectErrors(page);
  1662 |     await page.goto('/tools/text-to-image/', { waitUntil: 'load' });
> 1663 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  1758 | test.describe('QR Code Generator', () => {
  1759 |   test('QR type select is visible', async ({ page }) => {
  1760 |     await page.goto('/tools/qr-code-generator/', { waitUntil: 'load' });
  1761 |     await expect(page.locator('[data-qr-type]')).toBeVisible({ timeout: 10000 });
  1762 |   });
  1763 | 
```