# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Color Picker tool >> no console errors on load
- Location: e2e/tools.spec.ts:792:3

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
              - generic [ref=e57]: Color Picker
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Color Picker" [level=1] [ref=e63]
          - paragraph [ref=e64]: Click on any pixel in your image to instantly get its HEX, RGB, and HSL color values. Features a 3× magnifier lens for precise pixel selection, color history, and one-click copy. All processing happens in your browser — no uploads.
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
                - group "Magnifier" [ref=e85]:
                  - generic [ref=e86]: Magnifier
                  - generic [ref=e87]:
                    - generic [ref=e88] [cursor=pointer]:
                      - checkbox [checked]
                    - generic [ref=e90]: Zoom 3×
            - generic [ref=e92]:
              - navigation "Breadcrumb" [ref=e93]:
                - list [ref=e94]:
                  - listitem [ref=e95]:
                    - link "Home" [ref=e96] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e97]:
                    - text: /
                    - link "Image Tools" [ref=e98] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e99]: / Color Picker from Image
              - generic [ref=e100]:
                - heading "Pick Colors from Images Without Uploading — Browser-Based Color Picker with HEX, RGB & HSL Values" [level=2] [ref=e101]
                - paragraph [ref=e102]:
                  - text: ToolBox Image
                  - strong [ref=e103]: Color Picker from Image
                  - text: is a fast browser-based tool for
                  - strong [ref=e104]: picking colors from any image
                  - text: with pixel-perfect precision. Whether you need to
                  - strong [ref=e105]: extract colors from a photo
                  - text: ","
                  - strong [ref=e106]: find the HEX code of a specific pixel
                  - text: ", or"
                  - strong [ref=e107]: identify colors in an image for design work
                  - text: ", this free online color picker handles it instantly — with no uploads, no sign-up, and no file size limits."
                - paragraph [ref=e108]:
                  - text: Unlike online color pickers that send your images to a remote server, ToolBox Image Color Picker processes everything locally using the
                  - strong [ref=e109]: HTML5 Canvas API
                  - text: . Your images never leave your device, making this one of the most secure
                  - strong [ref=e110]: color picking tools
                  - text: available online. Upload any image, click on any pixel, and get instant
                  - strong [ref=e111]: HEX, RGB, and HSL values
                  - text: displayed alongside a color swatch. A
                  - strong [ref=e112]: 3× magnifier lens
                  - text: helps you pick the exact pixel you need with precision.
                - heading "Why Use ToolBox Image Color Picker?" [level=3] [ref=e113]
                - list [ref=e114]:
                  - listitem [ref=e115]:
                    - strong [ref=e116]: "100% Private:"
                    - text: No uploads, no servers. All color picking happens in your browser using the Canvas API.
                  - listitem [ref=e117]:
                    - strong [ref=e118]: "Pixel-Perfect Precision:"
                    - text: Click on any pixel in your image to instantly get its exact color values. The 3× magnifier lens helps you target the exact pixel you want, even in small or detailed areas.
                  - listitem [ref=e119]:
                    - strong [ref=e120]: "Multiple Color Formats:"
                    - text: See HEX, RGB, and HSL values simultaneously. No need to convert between formats — all three are displayed the moment you click.
                  - listitem [ref=e121]:
                    - strong [ref=e122]: "One-Click Copy:"
                    - text: Copy any color value to your clipboard with a single click. The copy buttons next to each format make it effortless to paste colors into your design tools.
                  - listitem [ref=e123]:
                    - strong [ref=e124]: "Color History:"
                    - text: Every color you pick is saved to your history panel. Click on any previous color in the history to re-select it. Clear the history when you start a new project.
                  - listitem [ref=e125]:
                    - strong [ref=e126]: "Free Forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited color picking.
                - heading "How to Pick Colors from an Image Online" [level=3] [ref=e127]
                - paragraph [ref=e128]: "Picking colors from images with ToolBox Image is quick and straightforward:"
                - list [ref=e129]:
                  - listitem [ref=e130]:
                    - strong [ref=e131]: Upload your image
                    - text: — Click the upload area or drag and drop an image file. Supports JPG, PNG, WebP, AVIF, and GIF.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: Toggle the magnifier
                    - text: — The 3× magnifier lens is enabled by default. Move your cursor over the image to see a zoomed view of the pixels under your cursor for precise targeting.
                  - listitem [ref=e134]:
                    - strong [ref=e135]: Click a pixel
                    - text: — Click anywhere on the image to pick the color at that exact pixel. The HEX, RGB, and HSL values appear instantly along with a color swatch.
                  - listitem [ref=e136]:
                    - strong [ref=e137]: Copy the color value
                    - text: — Click the copy button next to any format (HEX, RGB, or HSL) to copy it to your clipboard. Paste it directly into your design tool, code editor, or style sheet.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: Pick more colors
                    - text: — Continue clicking on different pixels to build your color palette. Each picked color is saved to the history panel for easy reference.
                - heading "Color Values Explained" [level=3] [ref=e140]
                - paragraph [ref=e141]: "When you pick a color from an image, ToolBox Image Color Picker displays it in three standard color formats:"
                - list [ref=e142]:
                  - listitem [ref=e143]:
                    - strong [ref=e144]: "HEX (#RRGGBB):"
                    - text: A hexadecimal color code that represents the Red, Green, and Blue components as two-digit hex values. This is the most common format for web design, CSS, and HTML. For example,
                    - code [ref=e145]: "#FF6B35"
                    - text: represents a vibrant orange.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "RGB (Red, Green, Blue):"
                    - text: Each color component is represented as a value from 0 to 255. For example,
                    - code [ref=e148]: rgb(255, 107, 53)
                    - text: is the same orange in RGB notation. This format is used in CSS, image processing libraries, and design software.
                  - listitem [ref=e149]:
                    - strong [ref=e150]: "HSL (Hue, Saturation, Lightness):"
                    - text: A cylindrical-coordinate representation of color. Hue is the angle on the color wheel (0-360°), Saturation is the intensity (0-100%), and Lightness is the brightness (0-100%). HSL is often more intuitive for creating color palettes and gradients because you can adjust hue and saturation independently.
                - heading "Common Use Cases" [level=3] [ref=e151]
                - list [ref=e152]:
                  - listitem [ref=e153]:
                    - strong [ref=e154]: "Extract brand colors from a logo:"
                    - text: Upload a company logo image and pick the exact brand colors for use in websites, marketing materials, and design projects. Ensure brand consistency by using the precise HEX or RGB values.
                  - listitem [ref=e155]:
                    - strong [ref=e156]: "Create color palettes from photographs:"
                    - text: Upload a photo with beautiful colors — a sunset, a landscape, or a product shot — and pick individual colors to build a harmonious color palette for your next design project.
                  - listitem [ref=e157]:
                    - strong [ref=e158]: "Match colors for web design:"
                    - text: When you see a color on any website or image that you want to use, take a screenshot, upload it to the color picker, and get the exact HEX code. No more guessing or using color matching tools.
                  - listitem [ref=e159]:
                    - strong [ref=e160]: "Identify colors for digital art:"
                    - text: Digital artists can upload reference images and pick specific colors to use in their artwork. The magnifier lens ensures pixel-perfect color selection even from detailed areas.
                  - listitem [ref=e161]:
                    - strong [ref=e162]: "Accessibility color checking:"
                    - text: Pick foreground and background colors from an image to check their contrast ratio. Use the HEX or RGB values with contrast checkers to ensure your color combinations meet WCAG accessibility standards.
                  - listitem [ref=e163]:
                    - strong [ref=e164]: "Interior design and decorating:"
                    - text: Upload a photo of a room, fabric, or paint swatch and pick colors that match. Use the picked HEX codes to find matching paint colors or coordinate decorating schemes.
              - generic [ref=e165]:
                - generic [ref=e166]:
                  - paragraph [ref=e167]: Rotate Image
                  - heading "Frequently Asked Questions" [level=2] [ref=e168]
                - list [ref=e169]:
                  - listitem [ref=e170]:
                    - group [ref=e171]:
                      - generic "How do I pick a color from an image online for free?" [ref=e172] [cursor=pointer]:
                        - generic [ref=e173]:
                          - generic [ref=e174]: "01"
                          - generic [ref=e175]: How do I pick a color from an image online for free?
                        - img [ref=e177]
                  - listitem [ref=e178]:
                    - group [ref=e179]:
                      - generic "What is a color picker from image tool used for?" [ref=e180] [cursor=pointer]:
                        - generic [ref=e181]:
                          - generic [ref=e182]: "02"
                          - generic [ref=e183]: What is a color picker from image tool used for?
                        - img [ref=e185]
                  - listitem [ref=e186]:
                    - group [ref=e187]:
                      - generic "What color formats does the color picker support?" [ref=e188] [cursor=pointer]:
                        - generic [ref=e189]:
                          - generic [ref=e190]: "03"
                          - generic [ref=e191]: What color formats does the color picker support?
                        - img [ref=e193]
                  - listitem [ref=e194]:
                    - group [ref=e195]:
                      - generic "Is my image uploaded to a server during color picking?" [ref=e196] [cursor=pointer]:
                        - generic [ref=e197]:
                          - generic [ref=e198]: "04"
                          - generic [ref=e199]: Is my image uploaded to a server during color picking?
                        - img [ref=e201]
                  - listitem [ref=e202]:
                    - group [ref=e203]:
                      - generic "What image formats are supported for color picking?" [ref=e204] [cursor=pointer]:
                        - generic [ref=e205]:
                          - generic [ref=e206]: "05"
                          - generic [ref=e207]: What image formats are supported for color picking?
                        - img [ref=e209]
                  - listitem [ref=e210]:
                    - group [ref=e211]:
                      - generic "How accurate is the color picker?" [ref=e212] [cursor=pointer]:
                        - generic [ref=e213]:
                          - generic [ref=e214]: "06"
                          - generic [ref=e215]: How accurate is the color picker?
                        - img [ref=e217]
              - complementary [ref=e218]:
                - generic [ref=e219]:
                  - paragraph [ref=e220]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e221]
                - generic [ref=e222]:
                  - link "Image Compressor Compress images without losing quality" [ref=e223] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e224]: Image Compressor
                    - generic [ref=e225]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e226] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e227]: Image Converter
                    - generic [ref=e228]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e229] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e230]: Image Resizer
                    - generic [ref=e231]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e232] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e233]: Image Cropper
                    - generic [ref=e234]: Crop images with preset ratios
  - contentinfo [ref=e235]:
    - generic [ref=e236]:
      - generic [ref=e237]:
        - link "ToolBox Image — Home" [ref=e238] [cursor=pointer]:
          - /url: /
          - img [ref=e239]
          - generic [ref=e242]: ToolBox Image
        - paragraph [ref=e243]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e244]:
        - generic [ref=e245]:
          - heading "Tools" [level=4] [ref=e246]
          - list [ref=e247]:
            - listitem [ref=e248]:
              - link "Compressor" [ref=e249] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e250]:
              - link "Rotate Image" [ref=e251] [cursor=pointer]:
                - /url: /tools/rotator/
            - listitem [ref=e252]:
              - link "Format Converter" [ref=e253] [cursor=pointer]:
                - /url: /tools/converter/
            - listitem [ref=e254]:
              - link "Image Resizer" [ref=e255] [cursor=pointer]:
                - /url: /tools/resizer/
            - listitem [ref=e256]:
              - link "Image Cropper" [ref=e257] [cursor=pointer]:
                - /url: /tools/cropper/
            - listitem [ref=e258]:
              - link "All Image Tools" [ref=e259] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e260]:
          - heading "Resources" [level=4] [ref=e261]
          - list [ref=e262]:
            - listitem [ref=e263]:
              - link "Blog" [ref=e264] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e265]:
              - link "FAQ" [ref=e266] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e267]:
          - heading "Company" [level=4] [ref=e268]
          - list [ref=e269]:
            - listitem [ref=e270]:
              - link "About" [ref=e271] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e272]:
              - link "Support" [ref=e273] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e274]:
              - link "Contact" [ref=e275] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e276]:
              - link "Privacy" [ref=e277] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e278]:
              - link "Terms" [ref=e279] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e280]:
      - paragraph [ref=e281]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e282]:
        - button "Select language" [ref=e284] [cursor=pointer]:
          - img [ref=e285]
          - generic [ref=e288]: EN
          - img [ref=e289]
        - paragraph [ref=e291]: All systems operational
  - region "Notifications"
```

# Test source

```ts
  695 |     expect(buffer.length).toBeGreaterThan(500);
  696 |   });
  697 | 
  698 |   test('border toggle controls options visibility', async ({ page }) => {
  699 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  700 | 
  701 |     const switchLabel = page.locator('.cc-switch');
  702 |     await expect(switchLabel).toBeVisible({ timeout: 10000 });
  703 | 
  704 |     const borderOptions = page.locator('[data-cc-border-options]');
  705 |     await expect(borderOptions).toBeHidden();
  706 | 
  707 |     await switchLabel.click();
  708 |     await expect(borderOptions).toBeVisible({ timeout: 5000 });
  709 | 
  710 |     await switchLabel.click();
  711 |     await expect(borderOptions).toBeHidden();
  712 |   });
  713 | });
  714 | 
  715 | test.describe('Passport Photo Maker tool', () => {
  716 |   test('upload zone visible on load', async ({ page }) => {
  717 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  718 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  719 |   });
  720 | 
  721 |   test('no console errors on load', async ({ page }) => {
  722 |     const errors = await collectErrors(page);
  723 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  724 |     expect(errors).toEqual([]);
  725 |   });
  726 | 
  727 |   test('uploads image and shows crop area', async ({ page }) => {
  728 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  729 |     await uploadViaInput(page, TEST_IMAGE);
  730 | 
  731 |     const cropArea = page.locator('[data-passport-preview]');
  732 |     await expect(cropArea).not.toBeHidden({ timeout: 15000 });
  733 | 
  734 |     const cropWindow = page.locator('[data-passport-window]');
  735 |     await expect(cropWindow).toBeVisible({ timeout: 5000 });
  736 |   });
  737 | 
  738 |   test('generates passport photo and shows result', async ({ page }) => {
  739 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  740 |     await uploadViaInput(page, TEST_IMAGE);
  741 | 
  742 |     const generateBtn = page.locator('[data-passport-generate]');
  743 |     await expect(generateBtn).toBeVisible({ timeout: 10000 });
  744 |     await generateBtn.click();
  745 | 
  746 |     const resultSection = page.locator('[data-passport-result]');
  747 |     await expect(resultSection).not.toBeHidden({ timeout: 15000 });
  748 | 
  749 |     const singleImg = page.locator('[data-passport-single]');
  750 |     await expect(singleImg).not.toBeHidden({ timeout: 5000 });
  751 |   });
  752 | 
  753 |   test('generates and downloads single photo', async ({ page }) => {
  754 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  755 |     await uploadViaInput(page, TEST_IMAGE);
  756 | 
  757 |     await page.locator('[data-passport-generate]').click();
  758 |     await page.locator('[data-passport-result]').waitFor({ state: 'visible', timeout: 15000 });
  759 | 
  760 |     const { suggestedName, buffer } = await captureDownload(
  761 |       page,
  762 |       page.locator('[data-passport-download]')
  763 |     );
  764 |     expect(suggestedName).toMatch(/demo-before_passport\.jpe?g$/i);
  765 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  766 |     expect(buffer.length).toBeGreaterThan(500);
  767 |   });
  768 | 
  769 |   test('generates and downloads print layout', async ({ page }) => {
  770 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  771 |     await uploadViaInput(page, TEST_IMAGE);
  772 | 
  773 |     await page.locator('[data-passport-generate]').click();
  774 |     await page.locator('[data-passport-result]').waitFor({ state: 'visible', timeout: 15000 });
  775 | 
  776 |     const { suggestedName, buffer } = await captureDownload(
  777 |       page,
  778 |       page.locator('[data-passport-download-layout]')
  779 |     );
  780 |     expect(suggestedName).toMatch(/demo-before_passport_layout\.jpe?g$/i);
  781 |     expect(checkMagic(buffer, 'jpeg')).toBe(true);
  782 |     expect(buffer.length).toBeGreaterThan(500);
  783 |   });
  784 | });
  785 | 
  786 | test.describe('Color Picker tool', () => {
  787 |   test('upload zone is visible', async ({ page }) => {
  788 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  789 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  790 |   });
  791 | 
  792 |   test('no console errors on load', async ({ page }) => {
  793 |     const errors = await collectErrors(page);
  794 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
> 795 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
  796 |   });
  797 | 
  798 |   test('uploads image and shows canvas area', async ({ page }) => {
  799 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  800 |     await page.locator('[data-cp-file-input]').setInputFiles(TEST_IMAGE);
  801 | 
  802 |     const canvasArea = page.locator('[data-cp-canvas-area]');
  803 |     await expect(canvasArea).not.toBeHidden({ timeout: 10000 });
  804 |   });
  805 | 
  806 |   test('click on canvas shows color values', async ({ page }) => {
  807 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  808 |     await page.locator('[data-cp-file-input]').setInputFiles(TEST_IMAGE);
  809 | 
  810 |     const canvas = page.locator('[data-cp-canvas]');
  811 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  812 | 
  813 |     // Wait for canvas to have content
  814 |     await page.waitForFunction(() => {
  815 |       const c = document.querySelector<HTMLCanvasElement>('[data-cp-canvas]');
  816 |       return c && c.width > 0 && c.height > 0;
  817 |     }, { timeout: 10000 });
  818 | 
  819 |     // Click in the center of the canvas
  820 |     await canvas.click({ position: { x: 100, y: 100 } });
  821 | 
  822 |     const colorDisplay = page.locator('[data-cp-color]');
  823 |     await expect(colorDisplay).not.toBeHidden({ timeout: 5000 });
  824 | 
  825 |     const hexEl = page.locator('[data-cp-hex]').first();
  826 |     await expect(hexEl).not.toBeEmpty({ timeout: 3000 });
  827 | 
  828 |     const rgbEl = page.locator('[data-cp-rgb]').first();
  829 |     await expect(rgbEl).not.toBeEmpty({ timeout: 3000 });
  830 |   });
  831 | 
  832 |   test('magnifier toggle is visible and checked by default', async ({ page }) => {
  833 |     await page.goto('/tools/color-picker/', { waitUntil: 'load' });
  834 | 
  835 |     const magSwitch = page.locator('.cp-switch');
  836 |     await expect(magSwitch).toBeVisible({ timeout: 10000 });
  837 | 
  838 |     const magToggle = page.locator('[data-cp-mag-toggle]');
  839 |     await expect(magToggle).toBeChecked();
  840 |   });
  841 | });
  842 | 
  843 | test.describe('Image Redactor tool', () => {
  844 |   test('upload zone is visible', async ({ page }) => {
  845 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  846 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  847 |   });
  848 | 
  849 |   test('no console errors on load', async ({ page }) => {
  850 |     const errors = await collectErrors(page);
  851 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  852 |     expect(errors).toEqual([]);
  853 |   });
  854 | 
  855 |   test('uploads image and shows preview area', async ({ page }) => {
  856 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  857 |     await uploadViaInput(page, TEST_IMAGE);
  858 | 
  859 |     const previewArea = page.locator('[data-ir-preview]');
  860 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  861 | 
  862 |     const origImg = page.locator('[data-ir-original-img]');
  863 |     await expect(origImg).not.toHaveAttribute('src', '', { timeout: 5000 });
  864 | 
  865 |     const sizeText = page.locator('[data-ir-original-size]');
  866 |     await expect(sizeText).not.toBeEmpty({ timeout: 5000 });
  867 |   });
  868 | 
  869 |   test('mode buttons are present and clickable', async ({ page }) => {
  870 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  871 |     await uploadViaInput(page, TEST_IMAGE);
  872 | 
  873 |     const blurBtn = page.locator('[data-ir-mode="blur"]');
  874 |     const pxBtn = page.locator('[data-ir-mode="pixelate"]');
  875 |     const boBtn = page.locator('[data-ir-mode="blackout"]');
  876 | 
  877 |     await expect(blurBtn).toBeVisible({ timeout: 10000 });
  878 |     await expect(pxBtn).toBeVisible();
  879 |     await expect(boBtn).toBeVisible();
  880 | 
  881 |     // Click pixelate, then blackout
  882 |     await pxBtn.click();
  883 |     await expect(pxBtn).toHaveAttribute('data-active', 'true');
  884 |     await expect(blurBtn).toHaveAttribute('data-active', 'false');
  885 | 
  886 |     await boBtn.click();
  887 |     await expect(boBtn).toHaveAttribute('data-active', 'true');
  888 |     await expect(pxBtn).toHaveAttribute('data-active', 'false');
  889 |   });
  890 | 
  891 |   test('drawing on canvas reveals result and download sections', async ({ page }) => {
  892 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  893 |     await uploadViaInput(page, TEST_IMAGE);
  894 | 
  895 |     const canvas = page.locator('[data-ir-result-canvas]');
```