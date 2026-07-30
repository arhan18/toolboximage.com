# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Image Dimension Checker >> no console errors on load
- Location: e2e/tools.spec.ts:1795:3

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
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/9/css/animate.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/9/css/style.css' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
+   "Failed to load resource: net::ERR_FAILED",
+   "Access to XMLHttpRequest at 'http://cdn.redgarto.com/sb/notifications/utility/default/us/blog/Progamer/message_redcircle2/9/js/script.js' from origin 'http://localhost:4321' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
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
              - generic [ref=e57]: Image Dimension Checker
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Image Dimension Checker" [level=1] [ref=e63]
          - paragraph [ref=e64]: Upload any image and instantly get its exact pixel dimensions, aspect ratio, orientation, megapixels, resolution class (HD, 4K, etc.), and file information. Compares your image against 18 standard resolutions to help you understand its quality class. All processing happens in your browser — no uploads, no servers, 100% private.
        - main [ref=e65]:
          - article [ref=e66]:
            - generic [ref=e67]:
              - paragraph [ref=e69]: Upload any image to instantly see its pixel dimensions, aspect ratio, orientation, file info, and resolution class
              - region "Drop images anywhere on this page, or click to browse" [ref=e70]:
                - button "Drop images anywhere on this page, or click to browse" [ref=e71] [cursor=pointer]:
                  - img [ref=e73]
                  - paragraph [ref=e76]: Drop images anywhere on this page, or click to browse
                  - paragraph [ref=e77]:
                    - button "Browse Files" [ref=e78]
                    - generic [ref=e79]: ·
                    - button "Paste from Clipboard" [ref=e80]
                  - paragraph [ref=e81]: JPEG, PNG, WEBP, AVIF, GIF, BMP, TIFF, SVG+XML, HEIC
            - generic [ref=e83]:
              - navigation "Breadcrumb" [ref=e84]:
                - list [ref=e85]:
                  - listitem [ref=e86]:
                    - link "Home" [ref=e87] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e88]:
                    - text: /
                    - link "Image Tools" [ref=e89] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e90]: / Image Dimension Checker — Check Image Size &amp; Resolution Online Free
              - generic [ref=e91]:
                - heading "Image Dimension Checker — Check Image Size, Resolution & Aspect Ratio Online Free" [level=2] [ref=e92]
                - paragraph [ref=e93]:
                  - text: ToolBox Image
                  - strong [ref=e94]: Image Dimension Checker
                  - text: is a free online tool for
                  - strong [ref=e95]: checking image dimensions, resolution, and properties
                  - text: instantly in your browser. Upload any image to see its
                  - strong [ref=e96]: exact pixel width and height
                  - text: ", file size, aspect ratio, orientation, megapixels, and resolution class. Compare your image against"
                  - strong [ref=e97]: 18 standard display resolutions
                  - text: — from QQVGA to 8K UHD — to understand its quality tier.
                - paragraph [ref=e98]:
                  - text: Whether you are a
                  - strong [ref=e99]: web developer
                  - text: verifying image dimensions for responsive layouts, a
                  - strong [ref=e100]: photographer
                  - text: checking resolution before printing, a
                  - strong [ref=e101]: designer
                  - text: ensuring images meet platform requirements, or a
                  - strong [ref=e102]: content creator
                  - text: preparing social media assets, this
                  - strong [ref=e103]: image size checker
                  - text: gives you all the information you need in one place. All processing happens locally in your browser — your images never leave your device.
                - heading "How to Check Image Dimensions Online" [level=3] [ref=e104]
                - list [ref=e105]:
                  - listitem [ref=e106]:
                    - strong [ref=e107]: Upload your image
                    - text: — Click the upload area or drag and drop any image file. The tool supports all common formats including JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC.
                  - listitem [ref=e108]:
                    - strong [ref=e109]: View image details
                    - text: — Instantly see the width and height in pixels, file size, file type, simplified aspect ratio, orientation (landscape/portrait/square), and megapixel count.
                  - listitem [ref=e110]:
                    - strong [ref=e111]: Check resolution class
                    - text: — The tool automatically classifies your image as Thumbnail, SD, HD, Full HD, 4K, or 8K based on its pixel dimensions.
                  - listitem [ref=e112]:
                    - strong [ref=e113]: Compare with standards
                    - text: — Review the 18-row resolution standard table to see which display standard your image matches or is closest to.
                - heading "Features" [level=3] [ref=e114]
                - list [ref=e115]:
                  - listitem [ref=e116]:
                    - strong [ref=e117]: Instant dimension detection
                    - text: — Upload any image and see width, height, and file size in milliseconds using the browser's native Image API.
                  - listitem [ref=e118]:
                    - strong [ref=e119]: Automatic aspect ratio calculation
                    - text: — The simplified ratio (e.g., 16:9, 4:3, 1:1) is calculated automatically with the greatest common divisor algorithm.
                  - listitem [ref=e120]:
                    - strong [ref=e121]: Orientation detection
                    - text: — Automatically detects landscape, portrait, or square orientation from the width-to-height relationship.
                  - listitem [ref=e122]:
                    - strong [ref=e123]: Resolution classification
                    - text: "— Images are classified into quality tiers: Thumbnail, SD, HD, Full HD, 4K UHD, and 8K UHD based on pixel count."
                  - listitem [ref=e124]:
                    - strong [ref=e125]: Standard resolution comparison
                    - text: — Compare against 18 known display standards from QQVGA (160×120) to 8K UHD (7680×4320) with exact-match highlighting.
                  - listitem [ref=e126]:
                    - strong [ref=e127]: Image preview
                    - text: — See a real preview of your uploaded image within the tool.
                  - listitem [ref=e128]:
                    - strong [ref=e129]: Copy dimensions
                    - text: — One-click copy of the pixel dimensions to your clipboard.
                  - listitem [ref=e130]:
                    - strong [ref=e131]: Megapixel count
                    - text: — See the total pixel count formatted as megapixels for easy understanding.
                  - listitem [ref=e132]:
                    - strong [ref=e133]: 100% local processing
                    - text: — Everything runs in your browser. No uploads, no servers, no data collection.
                - heading "Why Use ToolBox Image Dimension Checker?" [level=3] [ref=e134]
                - list [ref=e135]:
                  - listitem [ref=e136]:
                    - strong [ref=e137]: "100% Free:"
                    - text: No sign-up, no paywall, no usage limits. Check unlimited images.
                  - listitem [ref=e138]:
                    - strong [ref=e139]: "100% Private:"
                    - text: Your images never leave your browser. No server processing, no data storage, no tracking.
                  - listitem [ref=e140]:
                    - strong [ref=e141]: "All Formats Supported:"
                    - text: Works with JPEG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, and HEIC — any format your browser can render.
                  - listitem [ref=e142]:
                    - strong [ref=e143]: "Detailed Information:"
                    - text: More than just dimension — get aspect ratio, orientation, megapixels, resolution class, and standard comparison in one place.
                  - listitem [ref=e144]:
                    - strong [ref=e145]: "Instant Results:"
                    - text: No waiting for uploads. The tool reads dimensions from the file instantly using browser-native APIs.
                  - listitem [ref=e146]:
                    - strong [ref=e147]: "Works Everywhere:"
                    - text: Fully responsive across desktop, tablet, and mobile devices.
                - heading "Common Use Cases" [level=3] [ref=e148]
                - list [ref=e149]:
                  - listitem [ref=e150]:
                    - strong [ref=e151]: "Web development:"
                    - text: Verify image dimensions before adding them to responsive layouts. Ensure images match CSS breakpoints and srcset requirements.
                  - listitem [ref=e152]:
                    - strong [ref=e153]: "Social media content:"
                    - text: Check if your images meet platform-specific dimension requirements for Instagram, Facebook, Twitter, LinkedIn, and YouTube.
                  - listitem [ref=e154]:
                    - strong [ref=e155]: "Print preparation:"
                    - text: Verify image resolution before sending to print. Images below 300 DPI equivalent (typically Full HD+) may appear pixelated in print.
                  - listitem [ref=e156]:
                    - strong [ref=e157]: "Photography:"
                    - text: Quickly check camera output dimensions, aspect ratios, and megapixel counts to organize and categorize your photo library.
                  - listitem [ref=e158]:
                    - strong [ref=e159]: "Quality control:"
                    - text: Ensure all images in a batch, gallery, or upload have consistent dimensions and aspect ratios before publishing.
                  - listitem [ref=e160]:
                    - strong [ref=e161]: "Design workflow:"
                    - text: Check exported asset dimensions from design tools like Figma, Photoshop, or Sketch to confirm they match specifications.
                - heading "Understanding Image Resolution Standards" [level=3] [ref=e162]
                - paragraph [ref=e163]: "The tool compares your image against these common display standards to help you understand its resolution class:"
                - table [ref=e164]:
                  - rowgroup [ref=e165]:
                    - row "Standard Dimensions Aspect Ratio Typical Use" [ref=e166]:
                      - columnheader "Standard" [ref=e167]
                      - columnheader "Dimensions" [ref=e168]
                      - columnheader "Aspect Ratio" [ref=e169]
                      - columnheader "Typical Use" [ref=e170]
                  - rowgroup [ref=e171]:
                    - row "QQVGA 160×120 4:3 Very small thumbnails" [ref=e172]:
                      - cell "QQVGA" [ref=e173]
                      - cell "160×120" [ref=e174]
                      - cell "4:3" [ref=e175]
                      - cell "Very small thumbnails" [ref=e176]
                    - row "QVGA 320×240 4:3 Mobile phone screens (early)" [ref=e177]:
                      - cell "QVGA" [ref=e178]
                      - cell "320×240" [ref=e179]
                      - cell "4:3" [ref=e180]
                      - cell "Mobile phone screens (early)" [ref=e181]
                    - row "VGA 640×480 4:3 Legacy displays, thumbnails" [ref=e182]:
                      - cell "VGA" [ref=e183]
                      - cell "640×480" [ref=e184]
                      - cell "4:3" [ref=e185]
                      - cell "Legacy displays, thumbnails" [ref=e186]
                    - row "SVGA 800×600 4:3 Older monitors" [ref=e187]:
                      - cell "SVGA" [ref=e188]
                      - cell "800×600" [ref=e189]
                      - cell "4:3" [ref=e190]
                      - cell "Older monitors" [ref=e191]
                    - row "XGA 1024×768 4:3 Standard monitors, presentations" [ref=e192]:
                      - cell "XGA" [ref=e193]
                      - cell "1024×768" [ref=e194]
                      - cell "4:3" [ref=e195]
                      - cell "Standard monitors, presentations" [ref=e196]
                    - row "HD 1280×720 16:9 720p video, entry-level HD" [ref=e197]:
                      - cell "HD" [ref=e198]
                      - cell "1280×720" [ref=e199]
                      - cell "16:9" [ref=e200]
                      - cell "720p video, entry-level HD" [ref=e201]
                    - row "Full HD 1920×1080 16:9 1080p video, modern displays" [ref=e202]:
                      - cell "Full HD" [ref=e203]
                      - cell "1920×1080" [ref=e204]
                      - cell "16:9" [ref=e205]
                      - cell "1080p video, modern displays" [ref=e206]
                    - row "QHD 2560×1440 16:9 1440p monitors, high-end phones" [ref=e207]:
                      - cell "QHD" [ref=e208]
                      - cell "2560×1440" [ref=e209]
                      - cell "16:9" [ref=e210]
                      - cell "1440p monitors, high-end phones" [ref=e211]
                    - row "4K UHD 3840×2160 16:9 4K TVs and monitors" [ref=e212]:
                      - cell "4K UHD" [ref=e213]
                      - cell "3840×2160" [ref=e214]
                      - cell "16:9" [ref=e215]
                      - cell "4K TVs and monitors" [ref=e216]
                    - row "8K UHD 7680×4320 16:9 Ultra-high resolution displays" [ref=e217]:
                      - cell "8K UHD" [ref=e218]
                      - cell "7680×4320" [ref=e219]
                      - cell "16:9" [ref=e220]
                      - cell "Ultra-high resolution displays" [ref=e221]
                - paragraph [ref=e222]:
                  - text: Images below
                  - strong [ref=e223]: 480×320 pixels
                  - text: are considered thumbnail resolution and are suitable for icons, small previews, and mobile app graphics.
                  - strong [ref=e224]: HD (1280×720)
                  - text: is the minimum for modern web use.
                  - strong [ref=e225]: Full HD (1920×1080)
                  - text: is recommended for most website content and social media.
                  - strong [ref=e226]: 4K and above
                  - text: are ideal for print, high-end displays, and professional photography.
                - navigation [ref=e227]:
                  - link "Metadata Viewer" [ref=e228] [cursor=pointer]:
                    - /url: /tools/metadata/
                  - link "Aspect Ratio Calculator" [ref=e229] [cursor=pointer]:
                    - /url: /tools/aspect-ratio-calculator/
                  - link "Color Picker" [ref=e230] [cursor=pointer]:
                    - /url: /tools/color-picker/
                  - link "Image Resizer" [ref=e231] [cursor=pointer]:
                    - /url: /tools/resizer/
                  - link "All Image Tools" [ref=e232] [cursor=pointer]:
                    - /url: /image-tools/
              - generic [ref=e233]:
                - generic [ref=e234]:
                  - paragraph [ref=e235]: Image Dimension Checker
                  - heading "Frequently Asked Questions" [level=2] [ref=e236]
                - list [ref=e237]:
                  - listitem [ref=e238]:
                    - group [ref=e239]:
                      - generic "How do I check the dimensions of an image?" [ref=e240] [cursor=pointer]:
                        - generic [ref=e241]:
                          - generic [ref=e242]: "01"
                          - generic [ref=e243]: How do I check the dimensions of an image?
                        - img [ref=e245]
                  - listitem [ref=e246]:
                    - group [ref=e247]:
                      - generic "What image formats are supported?" [ref=e248] [cursor=pointer]:
                        - generic [ref=e249]:
                          - generic [ref=e250]: "02"
                          - generic [ref=e251]: What image formats are supported?
                        - img [ref=e253]
                  - listitem [ref=e254]:
                    - group [ref=e255]:
                      - generic "Is my image uploaded to a server?" [ref=e256] [cursor=pointer]:
                        - generic [ref=e257]:
                          - generic [ref=e258]: "03"
                          - generic [ref=e259]: Is my image uploaded to a server?
                        - img [ref=e261]
                  - listitem [ref=e262]:
                    - group [ref=e263]:
                      - generic "What is a resolution class?" [ref=e264] [cursor=pointer]:
                        - generic [ref=e265]:
                          - generic [ref=e266]: "04"
                          - generic [ref=e267]: What is a resolution class?
                        - img [ref=e269]
                  - listitem [ref=e270]:
                    - group [ref=e271]:
                      - generic "How does the standard resolution comparison work?" [ref=e272] [cursor=pointer]:
                        - generic [ref=e273]:
                          - generic [ref=e274]: "05"
                          - generic [ref=e275]: How does the standard resolution comparison work?
                        - img [ref=e277]
                  - listitem [ref=e278]:
                    - group [ref=e279]:
                      - generic "Can I check multiple images at once?" [ref=e280] [cursor=pointer]:
                        - generic [ref=e281]:
                          - generic [ref=e282]: "06"
                          - generic [ref=e283]: Can I check multiple images at once?
                        - img [ref=e285]
                  - listitem [ref=e286]:
                    - group [ref=e287]:
                      - generic "What does the aspect ratio tell me?" [ref=e288] [cursor=pointer]:
                        - generic [ref=e289]:
                          - generic [ref=e290]: "07"
                          - generic [ref=e291]: What does the aspect ratio tell me?
                        - img [ref=e293]
                  - listitem [ref=e294]:
                    - group [ref=e295]:
                      - generic "Can I use this tool on mobile?" [ref=e296] [cursor=pointer]:
                        - generic [ref=e297]:
                          - generic [ref=e298]: "08"
                          - generic [ref=e299]: Can I use this tool on mobile?
                        - img [ref=e301]
              - complementary [ref=e302]:
                - generic [ref=e303]:
                  - paragraph [ref=e304]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e305]
                - generic [ref=e306]:
                  - link "Metadata Viewer View and strip EXIF metadata" [ref=e307] [cursor=pointer]:
                    - /url: /tools/metadata/
                    - strong [ref=e308]: Metadata Viewer
                    - generic [ref=e309]: View and strip EXIF metadata
                  - link "Aspect Ratio Calculator Calculate aspect ratios instantly" [ref=e310] [cursor=pointer]:
                    - /url: /tools/aspect-ratio-calculator/
                    - strong [ref=e311]: Aspect Ratio Calculator
                    - generic [ref=e312]: Calculate aspect ratios instantly
                  - link "Color Picker Pick colors from any image" [ref=e313] [cursor=pointer]:
                    - /url: /tools/color-picker/
                    - strong [ref=e314]: Color Picker
                    - generic [ref=e315]: Pick colors from any image
                  - link "Image Resizer Resize images for any platform" [ref=e316] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e317]: Image Resizer
                    - generic [ref=e318]: Resize images for any platform
  - contentinfo [ref=e319]:
    - generic [ref=e320]:
      - generic [ref=e321]:
        - link "ToolBox Image — Home" [ref=e322] [cursor=pointer]:
          - /url: /
          - img [ref=e323]
          - generic [ref=e326]: ToolBox Image
        - paragraph [ref=e327]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e328]:
        - generic [ref=e329]:
          - heading "Tools" [level=4] [ref=e330]
          - list [ref=e331]:
            - listitem [ref=e332]:
              - link "Compressor" [ref=e333] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e334]:
              - link "Rotate Image" [ref=e335] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e336]:
              - link "Format Converter" [ref=e337] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e338]:
              - link "Image Resizer" [ref=e339] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e340]:
              - link "Image Cropper" [ref=e341] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e342]:
              - link "All Image Tools" [ref=e343] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e344]:
          - heading "Resources" [level=4] [ref=e345]
          - list [ref=e346]:
            - listitem [ref=e347]:
              - link "Blog" [ref=e348] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e349]:
              - link "FAQ" [ref=e350] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e351]:
          - heading "Company" [level=4] [ref=e352]
          - list [ref=e353]:
            - listitem [ref=e354]:
              - link "About" [ref=e355] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e356]:
              - link "Support" [ref=e357] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e358]:
              - link "Contact" [ref=e359] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e360]:
              - link "Privacy" [ref=e361] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e362]:
              - link "Terms" [ref=e363] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e364]:
      - paragraph [ref=e365]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e366]:
        - button "Select language" [ref=e368] [cursor=pointer]:
          - img [ref=e369]
          - generic [ref=e372]: EN
          - img [ref=e373]
        - paragraph [ref=e375]: All systems operational
  - generic [ref=e378]:
    - generic [ref=e380]:
      - link [ref=e381] [cursor=pointer]:
        - /url: //
      - generic [ref=e384]: Find a girl! 100% Free website!
    - generic [ref=e386]:
      - link [ref=e387] [cursor=pointer]:
        - /url: //
      - generic [ref=e390]: Young girls looking for love
    - generic [ref=e392]:
      - link [ref=e393] [cursor=pointer]:
        - /url: //
      - generic [ref=e396]: "Moana: Stream in HD"
    - generic [ref=e398]:
      - link [ref=e399] [cursor=pointer]:
        - /url: //
      - generic [ref=e402]: Ukrainian girls looking for men
  - region "Notifications"
```

# Test source

```ts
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
> 1798 |     expect(errors).toEqual([]);
       |                    ^ Error: expect(received).toEqual(expected) // deep equality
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