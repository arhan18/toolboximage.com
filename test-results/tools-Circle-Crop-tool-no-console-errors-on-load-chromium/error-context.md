# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Circle Crop tool >> no console errors on load
- Location: e2e/tools.spec.ts:613:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/financeskipper/message_redcircle2/16/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: Circle Crop
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Circle Crop" [level=1] [ref=e63]
          - paragraph [ref=e64]: Crop any image into a perfect circle with a live preview. Adjust the circle position and size, add optional borders, and download as PNG with transparency or JPEG with a solid background. All processing happens in your browser — no uploads, no sign-up.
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
                - generic [ref=e84]:
                  - group "Format" [ref=e85]:
                    - generic [ref=e86]: Format
                    - generic [ref=e87]:
                      - button "PNG (transparent background)" [ref=e88] [cursor=pointer]
                      - button "JPEG (white background)" [ref=e89] [cursor=pointer]
                  - group "Border" [ref=e90]:
                    - generic [ref=e91]: Border
                    - generic [ref=e93] [cursor=pointer]:
                      - checkbox
                  - group "Zoom" [ref=e95]:
                    - generic [ref=e96]: Zoom
                    - generic [ref=e97]:
                      - button "Zoom out" [ref=e98] [cursor=pointer]:
                        - img [ref=e99]
                      - slider [ref=e100] [cursor=pointer]: "1"
                      - button "Zoom in" [ref=e101] [cursor=pointer]:
                        - img [ref=e102]
                      - generic [ref=e103]: 100%
                  - group "Output Size" [ref=e104]:
                    - generic [ref=e105]: Output Size
                    - generic [ref=e106]:
                      - button "Original" [ref=e107] [cursor=pointer]
                      - button "128×128 px (Small Avatar)" [ref=e108] [cursor=pointer]
                      - button "256×256 px (Avatar)" [ref=e109] [cursor=pointer]
                      - button "400×400 px (Profile Photo)" [ref=e110] [cursor=pointer]
                      - button "512×512 px (High Res)" [ref=e111] [cursor=pointer]
                      - button "1024×1024 px (Max)" [ref=e112] [cursor=pointer]
            - generic [ref=e114]:
              - navigation "Breadcrumb" [ref=e115]:
                - list [ref=e116]:
                  - listitem [ref=e117]:
                    - link "Home" [ref=e118] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e119]:
                    - text: /
                    - link "Image Tools" [ref=e120] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e121]: / Circle Crop
              - generic [ref=e122]:
                - heading "Crop Images into Circles Without Uploading — Browser-Based Circular Avatar & Profile Picture Maker" [level=2] [ref=e123]
                - paragraph [ref=e124]:
                  - text: ToolBox Image
                  - strong [ref=e125]: Circle Crop
                  - text: is a fast browser-based tool for
                  - strong [ref=e126]: cropping images into perfect circles
                  - text: with a drag-and-drop overlay. Whether you need
                  - strong [ref=e127]: circular profile pictures
                  - text: ","
                  - strong [ref=e128]: round avatars
                  - text: ","
                  - strong [ref=e129]: circular thumbnails
                  - text: ", or"
                  - strong [ref=e130]: circle-shaped product photos
                  - text: ", this free online circle crop tool lets you create perfectly round images instantly — with no uploads, no sign-up, and no watermarks."
                - paragraph [ref=e131]:
                  - text: Unlike online circle crop tools that send your images to a remote server, ToolBox Image Circle Crop processes everything locally using the
                  - strong [ref=e132]: HTML5 Canvas API
                  - text: . Your images never leave your device, making this one of the most secure
                  - strong [ref=e133]: circle image croppers
                  - text: available online. Upload your image, drag the circle overlay to frame the perfect crop, and download a circular PNG with a transparent background or a JPEG with a white background — all from your browser.
                - heading "Why Use ToolBox Image Circle Crop?" [level=3] [ref=e134]
                - list [ref=e135]:
                  - listitem [ref=e136]:
                    - strong [ref=e137]: "100% Private:"
                    - text: No uploads, no servers. All circle cropping happens in your browser using the Canvas API.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "Draggable Circle Overlay:"
                    - text: Drag the circle to position it exactly where you want. Use corner handles to resize the circle while maintaining its perfect round shape.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "Transparent PNG Output:"
                    - text: Export your circular image with a transparent background for use on any colored background — perfect for profile pictures and logos.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Custom Border:"
                    - text: Add a border around your circle crop with adjustable color and width. Great for social media avatars and circular frames.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Side-by-Side Preview:"
                    - text: See the original and cropped image side by side before downloading, so you can fine-tune the circle position.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Free Forever:"
                    - text: No sign-up, no paywall, no watermarks, no hidden charges. Unlimited circle crops.
                - heading "Supported Formats" [level=3] [ref=e148]
                - paragraph [ref=e149]:
                  - text: The Circle Crop tool accepts
                  - strong [ref=e150]: JPG, PNG, WebP, and AVIF
                  - text: images as input. Output is available in
                  - strong [ref=e151]: PNG
                  - text: (with transparent background, ideal for overlays) or
                  - strong [ref=e152]: JPEG
                  - text: (with white background, ideal for social media and general use).
                - heading "Common Use Cases for Circle Cropping" [level=3] [ref=e153]
                - list [ref=e154]:
                  - listitem [ref=e155]:
                    - strong [ref=e156]: "Profile pictures for social media:"
                    - text: Most social platforms display profile photos as circles. Use the Circle Crop tool to see exactly how your photo will look as a circular avatar on Twitter, LinkedIn, Facebook, and Instagram before uploading.
                  - listitem [ref=e157]:
                    - strong [ref=e158]: "Team member photos:"
                    - text: Create consistent circular headshots for your company website, team page, or email signatures. Circle cropping creates a uniform, professional look.
                  - listitem [ref=e159]:
                    - strong [ref=e160]: "App icons and logos:"
                    - text: Many app stores and website themes display icons as circles. Crop your app icon or logo into a perfect circle for iOS, Android, or favicon use.
                  - listitem [ref=e161]:
                    - strong [ref=e162]: "YouTube and gaming thumbnails:"
                    - text: Add circular profile overlays to video thumbnails for a polished, professional appearance that matches platform conventions.
                  - listitem [ref=e163]:
                    - strong [ref=e164]: "Circular product badges:"
                    - text: Crop product photos into circles for sale badges, discount tags, or feature highlights on e-commerce product pages.
                - heading "Recommended Avatar Sizes by Platform" [level=3] [ref=e165]
                - paragraph [ref=e166]: "Different platforms display circular profile photos at different sizes. Use the preset output sizes in the Circle Crop tool to match each platform's recommended dimensions:"
                - list [ref=e167]:
                  - listitem [ref=e168]:
                    - strong [ref=e169]: "LinkedIn profile photo:"
                    - text: 400×400 pixels. LinkedIn displays profile pictures as circles at up to 400px on desktop. Use the 400×400 preset for a crisp professional headshot.
                  - listitem [ref=e170]:
                    - strong [ref=e171]: "Twitter / X profile photo:"
                    - text: 400×400 pixels. Displayed at 48px in the feed and up to 400px on the profile page. The 400×400 preset ensures sharpness at all sizes.
                  - listitem [ref=e172]:
                    - strong [ref=e173]: "Instagram profile photo:"
                    - text: 320×320 pixels. Use the 256×256 or 400×400 preset — Instagram resizes and masks your upload to a circle. Output as JPEG since Instagram fills transparency with white.
                  - listitem [ref=e174]:
                    - strong [ref=e175]: "Facebook profile photo:"
                    - text: 180×180 pixels minimum, 400×400 recommended. Facebook auto-masks square uploads to circles on profiles.
                  - listitem [ref=e176]:
                    - strong [ref=e177]: "Discord avatar:"
                    - text: 128×128 pixels for standard, up to 256×256 for high quality. Nitro users can use animated PNGs.
                  - listitem [ref=e178]:
                    - strong [ref=e179]: "YouTube channel icon:"
                    - text: 800×800 pixels. YouTube recommends square images at 800px — your upload will be displayed as a circle on the channel page.
                  - listitem [ref=e180]:
                    - strong [ref=e181]: "Slack and messaging apps:"
                    - text: 256×256 pixels. Most messaging platforms display profile photos as small circles (96-256px).
                  - listitem [ref=e182]:
                    - strong [ref=e183]: "Email signature photo:"
                    - text: 64×128 pixels. Keep it small for email clients — use the 128×128 preset or choose Original for a smaller custom crop.
              - generic [ref=e184]:
                - generic [ref=e185]:
                  - paragraph [ref=e186]: Circle Crop
                  - heading "Frequently Asked Questions" [level=2] [ref=e187]
                - list [ref=e188]:
                  - listitem [ref=e189]:
                    - group [ref=e190]:
                      - generic "How do I crop an image into a circle online?" [ref=e191] [cursor=pointer]:
                        - generic [ref=e192]:
                          - generic [ref=e193]: "01"
                          - generic [ref=e194]: How do I crop an image into a circle online?
                        - img [ref=e196]
                  - listitem [ref=e197]:
                    - group [ref=e198]:
                      - generic "Can I make a transparent circular image?" [ref=e199] [cursor=pointer]:
                        - generic [ref=e200]:
                          - generic [ref=e201]: "02"
                          - generic [ref=e202]: Can I make a transparent circular image?
                        - img [ref=e204]
                  - listitem [ref=e205]:
                    - group [ref=e206]:
                      - generic "What file formats are supported for circle cropping?" [ref=e207] [cursor=pointer]:
                        - generic [ref=e208]:
                          - generic [ref=e209]: "03"
                          - generic [ref=e210]: What file formats are supported for circle cropping?
                        - img [ref=e212]
                  - listitem [ref=e213]:
                    - group [ref=e214]:
                      - generic "Is it safe to use this circle crop tool?" [ref=e215] [cursor=pointer]:
                        - generic [ref=e216]:
                          - generic [ref=e217]: "04"
                          - generic [ref=e218]: Is it safe to use this circle crop tool?
                        - img [ref=e220]
              - complementary [ref=e221]:
                - generic [ref=e222]:
                  - paragraph [ref=e223]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e224]
                - generic [ref=e225]:
                  - link "Image Compressor Compress images without losing quality" [ref=e226] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e227]: Image Compressor
                    - generic [ref=e228]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e229] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e230]: Image Converter
                    - generic [ref=e231]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e232] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e233]: Image Resizer
                    - generic [ref=e234]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e235] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e236]: Image Cropper
                    - generic [ref=e237]: Crop images with preset ratios
  - contentinfo [ref=e238]:
    - generic [ref=e239]:
      - generic [ref=e240]:
        - link "ToolBox Image — Home" [ref=e241] [cursor=pointer]:
          - /url: /
          - img [ref=e242]
          - generic [ref=e245]: ToolBox Image
        - paragraph [ref=e246]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e247]:
        - generic [ref=e248]:
          - heading "Tools" [level=4] [ref=e249]
          - list [ref=e250]:
            - listitem [ref=e251]:
              - link "Compressor" [ref=e252] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e253]:
              - link "Rotate Image" [ref=e254] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e255]:
              - link "Format Converter" [ref=e256] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e257]:
              - link "Image Resizer" [ref=e258] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e259]:
              - link "Image Cropper" [ref=e260] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e261]:
              - link "All Image Tools" [ref=e262] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e263]:
          - heading "Resources" [level=4] [ref=e264]
          - list [ref=e265]:
            - listitem [ref=e266]:
              - link "Blog" [ref=e267] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e268]:
              - link "FAQ" [ref=e269] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e270]:
          - heading "Company" [level=4] [ref=e271]
          - list [ref=e272]:
            - listitem [ref=e273]:
              - link "About" [ref=e274] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e275]:
              - link "Support" [ref=e276] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e277]:
              - link "Contact" [ref=e278] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e279]:
              - link "Privacy" [ref=e280] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e281]:
              - link "Terms" [ref=e282] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e283]:
      - paragraph [ref=e284]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e285]:
        - button "Select language" [ref=e287] [cursor=pointer]:
          - img [ref=e288]
          - generic [ref=e291]: EN
          - img [ref=e292]
        - paragraph [ref=e294]: All systems operational
  - generic [ref=e297]:
    - generic [ref=e299]:
      - link [ref=e300] [cursor=pointer]:
        - /url: //
      - generic [ref=e303]: "Wuthering Heights: Watch Online"
    - generic [ref=e305]:
      - link [ref=e306] [cursor=pointer]:
        - /url: //
      - generic [ref=e309]: Real win. No streamer fake. Spin
    - generic [ref=e311]:
      - link [ref=e312] [cursor=pointer]:
        - /url: //
      - generic [ref=e315]: Kate is online🔥 Text her!
    - generic [ref=e317]:
      - link [ref=e318] [cursor=pointer]:
        - /url: //
      - generic [ref=e321]: Slots with 98% RTP. Confirmed. Spin
  - region "Notifications"
```

# Test source

```ts
  516 |   });
  517 | 
  518 |   test('background buttons are visible', async ({ page }) => {
  519 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  520 |     await expect(page.locator('[data-sig-bg]')).toHaveCount(2);
  521 |   });
  522 | 
  523 |   test('uploads image and shows preset options', async ({ page }) => {
  524 |     await page.goto('/tools/signature/', { waitUntil: 'load' });
  525 |     await uploadViaInput(page, TEST_IMAGE);
  526 |     await expect(page.locator('[data-sig-preset]').first()).toBeVisible({ timeout: 10000 });
  527 |   });
  528 | });
  529 | 
  530 | test.describe('HEIC Converter tool', () => {
  531 |   test('upload zone is visible', async ({ page }) => {
  532 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  533 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  534 |   });
  535 | 
  536 |   test('no console errors on load', async ({ page }) => {
  537 |     const errors = await collectErrors(page);
  538 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  539 |     expect(errors).toEqual([]);
  540 |   });
  541 | 
  542 |   test('format buttons are visible', async ({ page }) => {
  543 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  544 |     const formatBtns = page.locator('[data-heic-format]');
  545 |     await expect(formatBtns).toHaveCount(3);
  546 |   });
  547 | 
  548 |   test('quality slider is visible', async ({ page }) => {
  549 |     await page.goto('/tools/heic-converter/', { waitUntil: 'load' });
  550 |     await expect(page.locator('[data-heic-quality]')).toBeVisible({ timeout: 5000 });
  551 |   });
  552 | });
  553 | 
  554 | test.describe('Image to PDF tool', () => {
  555 |   test('upload zone is visible', async ({ page }) => {
  556 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  557 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  558 |   });
  559 | 
  560 |   test('no console errors on load', async ({ page }) => {
  561 |     const errors = await collectErrors(page);
  562 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  563 |     expect(errors).toEqual([]);
  564 |   });
  565 | 
  566 |   test('page size options are visible', async ({ page }) => {
  567 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  568 |     const opts = page.locator('[data-pdf-page-size] [data-pdf-opt]');
  569 |     await expect(opts).toHaveCount(3);
  570 |   });
  571 | 
  572 |   test('uploads image and shows thumbnail', async ({ page }) => {
  573 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  574 |     await uploadViaInput(page, TEST_IMAGE);
  575 | 
  576 |     const thumbGrid = page.locator('[data-pdf-thumb-grid]');
  577 |     await expect(thumbGrid).not.toBeHidden({ timeout: 10000 });
  578 | 
  579 |     const thumbImg = thumbGrid.locator('img');
  580 |     await expect(thumbImg).toHaveCount(1);
  581 | 
  582 |     const downloadSection = page.locator('[data-pdf-download]');
  583 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  584 |   });
  585 | 
  586 |   test('uploads image, generates PDF, and downloads', async ({ page }) => {
  587 |     await page.goto('/tools/image-to-pdf/', { waitUntil: 'load' });
  588 |     await uploadViaInput(page, TEST_IMAGE);
  589 | 
  590 |     await page.locator('[data-pdf-thumb-grid]').waitFor({ state: 'visible', timeout: 10000 });
  591 |     await page.locator('[data-pdf-download]').waitFor({ state: 'visible', timeout: 15000 });
  592 | 
  593 |     const { suggestedName, buffer } = await captureDownload(
  594 |       page,
  595 |       page.locator('[data-pdf-download-btn]')
  596 |     );
  597 |     expect(suggestedName).toMatch(/\.pdf$/i);
  598 |     // PDF magic bytes: %PDF
  599 |     expect(buffer[0]).toBe(0x25);
  600 |     expect(buffer[1]).toBe(0x50);
  601 |     expect(buffer[2]).toBe(0x44);
  602 |     expect(buffer[3]).toBe(0x46);
  603 |     expect(buffer.length).toBeGreaterThan(500);
  604 |   });
  605 | });
  606 | 
  607 | test.describe('Circle Crop tool', () => {
  608 |   test('upload zone is visible', async ({ page }) => {
  609 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  610 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  611 |   });
  612 | 
  613 |   test('no console errors on load', async ({ page }) => {
  614 |     const errors = await collectErrors(page);
  615 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
> 616 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
  617 |   });
  618 | 
  619 |   test('uploads image and shows preview area', async ({ page }) => {
  620 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  621 |     await uploadViaInput(page, TEST_IMAGE);
  622 | 
  623 |     const previewArea = page.locator('section[data-cc-preview]');
  624 |     await expect(previewArea).not.toBeHidden({ timeout: 10000 });
  625 | 
  626 |     const fileName = page.locator('[data-cc-file-name]');
  627 |     await expect(fileName).not.toBeEmpty({ timeout: 5000 });
  628 |   });
  629 | 
  630 |   test('uploads image and shows file info', async ({ page }) => {
  631 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  632 |     await uploadViaInput(page, TEST_IMAGE);
  633 | 
  634 |     const fileName = page.locator('[data-cc-file-name]');
  635 |     await expect(fileName).not.toBeEmpty({ timeout: 10000 });
  636 | 
  637 |     const formatBtns = page.locator('[data-cc-format] [data-cc-opt]');
  638 |     await expect(formatBtns).toHaveCount(2);
  639 | 
  640 |     const applyBtn = page.locator('[data-cc-apply]');
  641 |     await expect(applyBtn).toBeVisible({ timeout: 5000 });
  642 |   });
  643 | 
  644 |   test('can apply circle crop and download result', async ({ page }) => {
  645 |     await page.goto('/tools/circle-crop/', { waitUntil: 'load' });
  646 |     await uploadViaInput(page, TEST_IMAGE);
  647 | 
  648 |     const applyBtn = page.locator('[data-cc-apply]');
  649 |     await expect(applyBtn).toBeVisible({ timeout: 10000 });
  650 | 
  651 |     await applyBtn.click();
  652 | 
  653 |     const resultArea = page.locator('section[data-cc-result]');
  654 |     await expect(resultArea).not.toBeHidden({ timeout: 10000 });
  655 | 
  656 |     await page.waitForFunction(
  657 |       () => {
  658 |         const img = document.querySelector('img[data-cc-result]') as HTMLImageElement | null;
  659 |         return img && img.naturalWidth > 0 && img.naturalHeight > 0;
  660 |       },
  661 |       { timeout: 15000 }
  662 |     );
  663 | 
  664 |     const resultSection = page.locator('section[data-cc-result]');
  665 |     await expect(resultSection).not.toBeHidden({ timeout: 5000 });
  666 | 
  667 |     // Verify result has actual content (not blank)
  668 |     const hasContent = await page.evaluate(() => {
  669 |       const img = document.querySelector('img[data-cc-result]') as HTMLImageElement;
  670 |       if (!img || !img.naturalWidth) return false;
  671 |       const c = document.createElement('canvas');
  672 |       c.width = img.naturalWidth;
  673 |       c.height = img.naturalHeight;
  674 |       const ctx = c.getContext('2d')!;
  675 |       ctx.drawImage(img, 0, 0);
  676 |       const data = ctx.getImageData(0, 0, c.width, c.height).data;
  677 |       let nonTransparent = 0;
  678 |       const total = data.length / 4;
  679 |       for (let i = 3; i < data.length; i += 4) {
  680 |         if (data[i] > 10) nonTransparent++;
  681 |       }
  682 |       return nonTransparent / total > 0.1;
  683 |     });
  684 |     expect(hasContent).toBe(true);
  685 | 
  686 |     const downloadSection = page.locator('[data-cc-download]');
  687 |     await expect(downloadSection).not.toBeHidden({ timeout: 10000 });
  688 | 
  689 |     const { suggestedName, buffer } = await captureDownload(
  690 |       page,
  691 |       page.locator('[data-cc-download-btn]')
  692 |     );
  693 |     expect(suggestedName).toMatch(/demo-before_circle\.(png|jpe?g)$/i);
  694 |     expect(checkMagic(buffer, 'png')).toBe(true);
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
```