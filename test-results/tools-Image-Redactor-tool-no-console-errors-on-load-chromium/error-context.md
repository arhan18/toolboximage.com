# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Redactor tool >> no console errors on load
- Location: e2e/tools.spec.ts:849:3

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
              - generic [ref=e57]: Image Redactor
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Redactor" [level=1] [ref=e63]
          - paragraph [ref=e64]: Anonymize screenshots by blurring faces, pixelating text, or blacking out sensitive information. Perfect for preparing images for public sharing, bug reports, and social media. All processing is local — no uploads.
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
                  - generic [ref=e86]:
                    - button "Blur" [ref=e87] [cursor=pointer]:
                      - img [ref=e88]
                      - generic [ref=e91]: Blur
                    - button "Pixelate" [ref=e92] [cursor=pointer]:
                      - img [ref=e93]
                      - generic [ref=e95]: Pixelate
                    - button "Blackout" [ref=e96] [cursor=pointer]:
                      - img [ref=e97]
                      - generic [ref=e99]: Blackout
                  - generic [ref=e100]:
                    - generic [ref=e101]:
                      - generic [ref=e102]: Brush Size
                      - slider "Brush Size 50" [ref=e103]: "50"
                      - generic [ref=e104]: "50"
                    - generic [ref=e105]:
                      - generic [ref=e106]: Intensity
                      - slider "Intensity 12" [ref=e107]: "12"
                      - generic [ref=e108]: "12"
                  - generic [ref=e109]:
                    - button "Undo" [disabled] [ref=e110]:
                      - img [ref=e111]
                      - generic [ref=e114]: Undo
                    - button "Clear" [disabled] [ref=e115]:
                      - img [ref=e116]
                      - generic [ref=e118]: Clear
            - generic [ref=e120]:
              - navigation "Breadcrumb" [ref=e121]:
                - list [ref=e122]:
                  - listitem [ref=e123]:
                    - link "Home" [ref=e124] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e125]:
                    - text: /
                    - link "Image Tools" [ref=e126] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e127]: / Image Redactor
              - generic [ref=e128]:
                - heading "Blur Faces and Pixelate Text in Screenshots Without Uploading — Browser-Based Privacy Redaction Tool" [level=2] [ref=e129]
                - paragraph [ref=e130]:
                  - text: ToolBox Image
                  - strong [ref=e131]: Redactor
                  - text: is a fast browser-based tool for
                  - strong [ref=e132]: redacting sensitive information from images
                  - text: by applying blur, pixelation, or blackout effects. Whether you need to
                  - strong [ref=e133]: blur faces in photos
                  - text: ","
                  - strong [ref=e134]: pixelate license plates
                  - text: ","
                  - strong [ref=e135]: black out text
                  - text: ", or"
                  - strong [ref=e136]: censor confidential data in screenshots
                  - text: ", this free online image redactor handles it instantly — with no uploads, no sign-up, and no watermarks."
                - paragraph [ref=e137]:
                  - text: Unlike online image redaction tools that send your images to a remote server, ToolBox Image Redactor processes everything locally using the
                  - strong [ref=e138]: HTML5 Canvas API
                  - text: . Your images never leave your device, making this one of the most secure
                  - strong [ref=e139]: image redaction tools
                  - text: available online. The redacted pixels are permanently modified in the output — there is no way to recover the original content from the downloaded file.
                - heading "Three Redaction Modes" [level=3] [ref=e140]
                - list [ref=e141]:
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Blur (Gaussian Blur):"
                    - text: Applies a smooth, natural-looking blur over the selected area. Best for hiding text, email addresses, and personal details in screenshots while maintaining a clean appearance.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Pixelate (Mosaic Effect):"
                    - text: Replaces groups of pixels with an averaged color block, creating a chunky mosaic effect. More secure than blur for hiding sensitive information. Best for faces, license plates, and identifiable details.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Blackout (Solid Black Fill):"
                    - text: Completely replaces pixels with solid black. The most secure redaction method — original content is entirely destroyed. Best for highly sensitive information like social security numbers, credit card details, and passwords.
                - heading "Why Use ToolBox Image Redactor?" [level=3] [ref=e148]
                - list [ref=e149]:
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "100% Private:"
                    - text: No uploads, no servers. All redaction happens in your browser using the Canvas API.
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "Permanent Redaction:"
                    - text: The original pixel data is destroyed in the output. Unlike visual overlays, the redacted pixels cannot be separated or removed.
                  - listitem [ref=e154]:
                    - strong [ref=e155]: "Adjustable Brush:"
                    - text: Control the brush size for precise redaction of small text or broad coverage of large areas.
                  - listitem [ref=e156]:
                    - strong [ref=e157]: "Undo Support:"
                    - text: Made a mistake? Undo individual strokes or clear all redactions and start over.
                  - listitem [ref=e158]:
                    - strong [ref=e159]: "Free Forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited image redactions.
                - heading "How to Redact Images Online" [level=3] [ref=e160]
                - paragraph [ref=e161]: "Redacting images with ToolBox Image is quick and easy:"
                - list [ref=e162]:
                  - listitem [ref=e163]:
                    - strong [ref=e164]: Upload
                    - text: — Click the upload area or drag and drop an image file onto this page.
                  - listitem [ref=e165]:
                    - strong [ref=e166]: Choose Redaction Mode
                    - text: — Select Blur, Pixelate, or Blackout depending on the level of security you need.
                  - listitem [ref=e167]:
                    - strong [ref=e168]: Adjust Brush
                    - text: — Set the brush size for your redaction. Use a smaller brush for precise text, a larger one for broad areas.
                  - listitem [ref=e169]:
                    - strong [ref=e170]: Paint Over Sensitive Areas
                    - text: — Click and drag on the canvas to redact. Each stroke applies the effect in real time.
                  - listitem [ref=e171]:
                    - strong [ref=e172]: Undo or Clear
                    - text: — Use Undo to revert the last stroke, or Clear to remove all redactions and start fresh.
                  - listitem [ref=e173]:
                    - strong [ref=e174]: Download
                    - text: — Click download to save your redacted image as a PNG. Your original file is never modified.
                - heading "Common Use Cases" [level=3] [ref=e175]
                - list [ref=e176]:
                  - listitem [ref=e177]:
                    - strong [ref=e178]: "Anonymize screenshots:"
                    - text: Blur or black out email addresses, names, phone numbers, and account details before sharing screenshots on social media, in bug reports, or with support teams.
                  - listitem [ref=e179]:
                    - strong [ref=e180]: "Blur faces in photos:"
                    - text: Protect privacy by blurring or pixelating faces in group photos, event coverage, and street photography before publishing online.
                  - listitem [ref=e181]:
                    - strong [ref=e182]: "Redact documents:"
                    - text: Censor sensitive fields in scanned documents, invoices, contracts, and medical records. Blackout mode ensures complete information removal.
                  - listitem [ref=e183]:
                    - strong [ref=e184]: "Hide API keys and credentials:"
                    - text: Pixelate or black out API keys, database credentials, environment variables, and tokens in code screenshots before sharing with colleagues or in public forums.
                  - listitem [ref=e185]:
                    - strong [ref=e186]: "GDPR and privacy compliance:"
                    - text: Redact personally identifiable information (PII) from images to comply with data protection regulations. All processing is local, avoiding data transfer concerns.
              - generic [ref=e187]:
                - generic [ref=e188]:
                  - paragraph [ref=e189]: Image Redactor
                  - heading "Frequently Asked Questions" [level=2] [ref=e190]
                - list [ref=e191]:
                  - listitem [ref=e192]:
                    - group [ref=e193]:
                      - generic "What is image redaction and how does it work?" [ref=e194] [cursor=pointer]:
                        - generic [ref=e195]:
                          - generic [ref=e196]: "01"
                          - generic [ref=e197]: What is image redaction and how does it work?
                        - img [ref=e199]
                  - listitem [ref=e200]:
                    - group [ref=e201]:
                      - generic "Is blur or pixelation better for redacting sensitive information?" [ref=e202] [cursor=pointer]:
                        - generic [ref=e203]:
                          - generic [ref=e204]: "02"
                          - generic [ref=e205]: Is blur or pixelation better for redacting sensitive information?
                        - img [ref=e207]
                  - listitem [ref=e208]:
                    - group [ref=e209]:
                      - generic "Can someone undo the redaction on a downloaded image?" [ref=e210] [cursor=pointer]:
                        - generic [ref=e211]:
                          - generic [ref=e212]: "03"
                          - generic [ref=e213]: Can someone undo the redaction on a downloaded image?
                        - img [ref=e215]
                  - listitem [ref=e216]:
                    - group [ref=e217]:
                      - generic "Are my images uploaded to a server during redaction?" [ref=e218] [cursor=pointer]:
                        - generic [ref=e219]:
                          - generic [ref=e220]: "04"
                          - generic [ref=e221]: Are my images uploaded to a server during redaction?
                        - img [ref=e223]
                  - listitem [ref=e224]:
                    - group [ref=e225]:
                      - generic "What file formats are supported for image redaction?" [ref=e226] [cursor=pointer]:
                        - generic [ref=e227]:
                          - generic [ref=e228]: "05"
                          - generic [ref=e229]: What file formats are supported for image redaction?
                        - img [ref=e231]
              - complementary [ref=e232]:
                - generic [ref=e233]:
                  - paragraph [ref=e234]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e235]
                - generic [ref=e236]:
                  - link "Image Compressor Compress images without losing quality" [ref=e237] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e238]: Image Compressor
                    - generic [ref=e239]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e240] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e241]: Image Converter
                    - generic [ref=e242]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e243] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e244]: Image Resizer
                    - generic [ref=e245]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e246] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e247]: Image Cropper
                    - generic [ref=e248]: Crop images with preset ratios
  - contentinfo [ref=e249]:
    - generic [ref=e250]:
      - generic [ref=e251]:
        - link "ToolBox Image — Home" [ref=e252] [cursor=pointer]:
          - /url: /
          - img [ref=e253]
          - generic [ref=e256]: ToolBox Image
        - paragraph [ref=e257]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e258]:
        - generic [ref=e259]:
          - heading "Tools" [level=4] [ref=e260]
          - list [ref=e261]:
            - listitem [ref=e262]:
              - link "Compressor" [ref=e263] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e264]:
              - link "Rotate Image" [ref=e265] [cursor=pointer]:
                - /url: /tools/rotator/
            - listitem [ref=e266]:
              - link "Format Converter" [ref=e267] [cursor=pointer]:
                - /url: /tools/converter/
            - listitem [ref=e268]:
              - link "Image Resizer" [ref=e269] [cursor=pointer]:
                - /url: /tools/resizer/
            - listitem [ref=e270]:
              - link "Image Cropper" [ref=e271] [cursor=pointer]:
                - /url: /tools/cropper/
            - listitem [ref=e272]:
              - link "All Image Tools" [ref=e273] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e274]:
          - heading "Resources" [level=4] [ref=e275]
          - list [ref=e276]:
            - listitem [ref=e277]:
              - link "Blog" [ref=e278] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e279]:
              - link "FAQ" [ref=e280] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e281]:
          - heading "Company" [level=4] [ref=e282]
          - list [ref=e283]:
            - listitem [ref=e284]:
              - link "About" [ref=e285] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e286]:
              - link "Support" [ref=e287] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e288]:
              - link "Contact" [ref=e289] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e290]:
              - link "Privacy" [ref=e291] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e292]:
              - link "Terms" [ref=e293] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e294]:
      - paragraph [ref=e295]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e296]:
        - button "Select language" [ref=e298] [cursor=pointer]:
          - img [ref=e299]
          - generic [ref=e302]: EN
          - img [ref=e303]
        - paragraph [ref=e305]: All systems operational
  - region "Notifications"
```

# Test source

```ts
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
  795 |     expect(errors).toEqual([]);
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
> 852 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  896 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  897 | 
  898 |     // Use page.evaluate to apply redaction (bypassing mouse coordinate issues)
  899 |     await page.evaluate(() => {
  900 |       const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
  901 |       if (!canvasEl) return;
  902 |       // Dispatch mousedown with valid coordinates (center of canvas)
  903 |       const rect = canvasEl.getBoundingClientRect();
  904 |       const cx = rect.left + rect.width / 2;
  905 |       const cy = rect.top + rect.height / 2;
  906 |       canvasEl.dispatchEvent(new MouseEvent('mousedown', {
  907 |         clientX: cx, clientY: cy, bubbles: true, cancelable: true
  908 |       }));
  909 |     });
  910 |     await page.waitForTimeout(300);
  911 | 
  912 |     const resultSection = page.locator('[data-ir-result]');
  913 |     await expect(resultSection).toBeVisible({ timeout: 5000 });
  914 | 
  915 |     const downloadSection = page.locator('[data-ir-download]');
  916 |     await expect(downloadSection).toBeVisible({ timeout: 5000 });
  917 | 
  918 |     // Undo button should be enabled
  919 |     const undoBtn = page.locator('[data-ir-undo]');
  920 |     await expect(undoBtn).not.toBeDisabled({ timeout: 5000 });
  921 | 
  922 |     // Clear should work
  923 |     const clearBtn = page.locator('[data-ir-clear]');
  924 |     await expect(clearBtn).not.toBeDisabled();
  925 |     await clearBtn.click();
  926 |     await expect(downloadSection).toBeHidden();
  927 |   });
  928 | 
  929 |   test('downloads redacted image as PNG', async ({ page }) => {
  930 |     await page.goto('/tools/image-redactor/', { waitUntil: 'load' });
  931 |     await uploadViaInput(page, TEST_IMAGE);
  932 | 
  933 |     const canvas = page.locator('[data-ir-result-canvas]');
  934 |     await expect(canvas).not.toBeHidden({ timeout: 10000 });
  935 | 
  936 |     // Trigger redaction to enable download
  937 |     await page.evaluate(() => {
  938 |       const canvasEl = document.querySelector<HTMLCanvasElement>('[data-ir-result-canvas]');
  939 |       if (!canvasEl) return;
  940 |       const rect = canvasEl.getBoundingClientRect();
  941 |       const cx = rect.left + rect.width / 2;
  942 |       const cy = rect.top + rect.height / 2;
  943 |       canvasEl.dispatchEvent(new MouseEvent('mousedown', {
  944 |         clientX: cx, clientY: cy, bubbles: true, cancelable: true
  945 |       }));
  946 |     });
  947 |     await page.waitForTimeout(300);
  948 | 
  949 |     const { suggestedName, buffer } = await captureDownload(
  950 |       page,
  951 |       page.locator('[data-ir-download-btn]')
  952 |     );
```