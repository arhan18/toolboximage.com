# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tools.spec.ts >> Passport Photo Maker tool >> no console errors on load
- Location: e2e/tools.spec.ts:721:3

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
              - generic [ref=e57]: Passport Photo Maker
        - generic [ref=e58]:
          - generic [ref=e60]:
            - generic [ref=e61]: Live
            - generic [ref=e62]: Live
          - heading "Passport Photo Maker" [level=1] [ref=e63]
          - paragraph [ref=e64]: Create passport and ID photos for US, UK, EU, India, Canada, Australia, and more. Crop to exact government dimensions, choose background color, print-ready 4x6 layout.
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
                  - group "Photo Size" [ref=e85]:
                    - generic [ref=e86]: Photo Size
                    - generic [ref=e87]:
                      - button "US Passport 51×51 mm" [ref=e88] [cursor=pointer]:
                        - generic [ref=e89]: US Passport
                        - generic [ref=e90]: 51×51 mm
                      - button "UK Passport 35×45 mm" [ref=e91] [cursor=pointer]:
                        - generic [ref=e92]: UK Passport
                        - generic [ref=e93]: 35×45 mm
                      - button "EU Passport 35×45 mm" [ref=e94] [cursor=pointer]:
                        - generic [ref=e95]: EU Passport
                        - generic [ref=e96]: 35×45 mm
                      - button "India Passport 35×45 mm" [ref=e97] [cursor=pointer]:
                        - generic [ref=e98]: India Passport
                        - generic [ref=e99]: 35×45 mm
                      - button "Canada Passport 50×70 mm" [ref=e100] [cursor=pointer]:
                        - generic [ref=e101]: Canada Passport
                        - generic [ref=e102]: 50×70 mm
                      - button "Australia Passport 35×45 mm" [ref=e103] [cursor=pointer]:
                        - generic [ref=e104]: Australia Passport
                        - generic [ref=e105]: 35×45 mm
                      - button "China Passport 33×48 mm" [ref=e106] [cursor=pointer]:
                        - generic [ref=e107]: China Passport
                        - generic [ref=e108]: 33×48 mm
                      - button "Japan Passport 35×45 mm" [ref=e109] [cursor=pointer]:
                        - generic [ref=e110]: Japan Passport
                        - generic [ref=e111]: 35×45 mm
                      - button "China 1-inch (ID) 25×35 mm" [ref=e112] [cursor=pointer]:
                        - generic [ref=e113]: China 1-inch (ID)
                        - generic [ref=e114]: 25×35 mm
                      - button "China 2-inch (ID) 35×53 mm" [ref=e115] [cursor=pointer]:
                        - generic [ref=e116]: China 2-inch (ID)
                        - generic [ref=e117]: 35×53 mm
                  - group "Background Color" [ref=e118]:
                    - generic [ref=e119]: Background Color
                    - generic [ref=e120]:
                      - button "White" [ref=e121] [cursor=pointer]:
                        - generic [ref=e123]: White
                      - button "Blue" [ref=e124] [cursor=pointer]:
                        - generic [ref=e126]: Blue
                      - button "Gray" [ref=e127] [cursor=pointer]:
                        - generic [ref=e129]: Gray
                      - button "Red" [ref=e130] [cursor=pointer]:
                        - generic [ref=e132]: Red
            - generic [ref=e134]:
              - navigation "Breadcrumb" [ref=e135]:
                - list [ref=e136]:
                  - listitem [ref=e137]:
                    - link "Home" [ref=e138] [cursor=pointer]:
                      - /url: /
                  - listitem [ref=e139]:
                    - text: /
                    - link "Image Tools" [ref=e140] [cursor=pointer]:
                      - /url: /image-tools/
                  - listitem [ref=e141]: / Passport Photo Maker
              - generic [ref=e142]:
                - heading "Create Passport Photos Online Without Uploading — Browser-Based ID Photo Maker for US, UK, India & More" [level=2] [ref=e143]
                - paragraph [ref=e144]:
                  - text: ToolBox Image
                  - strong [ref=e145]: Passport Photo Maker
                  - text: is a fast browser-based tool for creating
                  - strong [ref=e146]: passport size photos
                  - text: and ID photos that meet official government specifications. Whether you need a US passport photo (2×2 inches, 600×600 px), a UK passport photo (35×45 mm, 413×531 px), or
                  - strong [ref=e147]: passport size photos
                  - text: for India, Canada, Australia, China, Japan, or the EU, this free online passport photo maker handles it instantly — with no uploads, no sign-up, and no file size limits.
                - paragraph [ref=e148]:
                  - text: Creating a
                  - strong [ref=e149]: passport photo online
                  - text: has never been easier. Just upload a front-facing portrait, select your country or document type from the size presets, frame your face within the crop guide, and download a print-ready file at 300 DPI. Unlike other online passport photo tools that send your photos to a remote server, ToolBox Image
                  - strong [ref=e150]: passport photo maker
                  - text: processes everything locally using the HTML5 Canvas API. Your photos never leave your device, making it one of the most secure
                  - strong [ref=e151]: free passport photo maker
                  - text: tools available online.
                - heading "Supported Passport Photo Sizes by Country" [level=3] [ref=e152]
                - paragraph [ref=e153]:
                  - text: ToolBox Image Passport Photo Maker supports the most common passport and ID photo sizes for countries around the world. All dimensions are calculated at 300 DPI for print-ready quality. Need a specific size? Here are the
                  - strong [ref=e154]: passport photo sizes by country
                  - text: "we support:"
                - list [ref=e155]:
                  - listitem [ref=e156]:
                    - strong [ref=e157]: "US Passport (2×2 in / 51×51 mm):"
                    - text: 600×600 px. Square format used for US passports, visas, and immigration documents.
                  - listitem [ref=e158]:
                    - strong [ref=e159]: "UK Passport (35×45 mm):"
                    - text: 413×531 px. Standard for British passports and many Commonwealth countries.
                  - listitem [ref=e160]:
                    - strong [ref=e161]: "EU Passport (35×45 mm):"
                    - text: 413×531 px. Used across the European Union for passports and ID cards.
                  - listitem [ref=e162]:
                    - strong [ref=e163]: "India Passport (35×45 mm):"
                    - text: 413×531 px. Standard size for Indian passports and visa applications.
                  - listitem [ref=e164]:
                    - strong [ref=e165]: "Canada Passport (50×70 mm):"
                    - text: 591×827 px. Larger format used for Canadian passports.
                  - listitem [ref=e166]:
                    - strong [ref=e167]: "Australia Passport (35×45 mm):"
                    - text: 413×531 px. Standard Australian passport photo size.
                  - listitem [ref=e168]:
                    - strong [ref=e169]: "China Passport (33×48 mm):"
                    - text: 390×567 px. Used for Chinese passports and many visa applications.
                  - listitem [ref=e170]:
                    - strong [ref=e171]: "Japan Passport (35×45 mm):"
                    - text: 413×531 px. Standard Japanese passport photo specification.
                  - listitem [ref=e172]:
                    - strong [ref=e173]: "China 1-inch ID (25×35 mm):"
                    - text: 295×413 px. Common for Chinese ID cards and certificates.
                  - listitem [ref=e174]:
                    - strong [ref=e175]: "China 2-inch ID (35×53 mm):"
                    - text: 413×626 px. Used for Chinese visa and residence permit photos.
                - heading "Passport Photo Background Color Options by Country" [level=3] [ref=e176]
                - paragraph [ref=e177]:
                  - text: Different countries and document types require specific background colors for their
                  - strong [ref=e178]: passport size photos
                  - text: ". ToolBox Image Passport Photo Maker offers four options to match official requirements:"
                - list [ref=e179]:
                  - listitem [ref=e180]:
                    - strong [ref=e181]: "White:"
                    - text: The most common background for US, UK, EU, India, Canada, Australia, and Japan passports. White backgrounds provide the highest contrast for biometric recognition.
                  - listitem [ref=e182]:
                    - strong [ref=e183]: "Blue:"
                    - text: Required for some Chinese visa applications, driving licenses, and certain ID cards in Asia.
                  - listitem [ref=e184]:
                    - strong [ref=e185]: "Gray:"
                    - text: Used for some professional certificates, work permits, and specific country visa applications, including Germany and some EU documents.
                  - listitem [ref=e186]:
                    - strong [ref=e187]: "Red:"
                    - text: Used for certain Chinese document photos and specific ID card applications.
                - paragraph [ref=e188]:
                  - text: Choosing the correct background is critical for passport approval. Most countries require a plain white or off-white background for
                  - strong [ref=e189]: passport size photos
                  - text: ", but some (like Germany) permit light gray, and certain Chinese ID documents require blue or red. Always verify your country's specific requirements before submitting."
                - heading "Why Use ToolBox Image Passport Photo Maker?" [level=3] [ref=e190]
                - paragraph [ref=e191]: "Most free online passport photo tools upload your photos to a server, compromising your privacy. ToolBox Image Passport Photo Maker is different:"
                - list [ref=e192]:
                  - listitem [ref=e193]:
                    - strong [ref=e194]: "100% Private:"
                    - text: No uploads, no servers. All processing happens in your browser using the Canvas API.
                  - listitem [ref=e195]:
                    - strong [ref=e196]: "Exact Government Specs:"
                    - text: Each preset uses official passport photo dimensions at 300 DPI, so your photos meet submission requirements.
                  - listitem [ref=e197]:
                    - strong [ref=e198]: "Print-Ready Layout:"
                    - text: Download a 4×6 inch print layout with multiple passport photos and cut lines — perfect for printing at home or at a photo kiosk.
                  - listitem [ref=e199]:
                    - strong [ref=e200]: "Multiple Background Colors:"
                    - text: Switch between white, blue, gray, and red backgrounds to match different document requirements.
                  - listitem [ref=e201]:
                    - strong [ref=e202]: "Free Forever:"
                    - text: No sign-up, no paywall, no credit card. Unlimited passport photo generation.
                - heading "How to Make a Passport Photo Online Free" [level=3] [ref=e203]
                - paragraph [ref=e204]:
                  - text: Creating a
                  - strong [ref=e205]: passport size photo
                  - text: with ToolBox Image
                  - strong [ref=e206]: free passport photo maker
                  - text: "is quick and easy — no sign-up required:"
                - list [ref=e207]:
                  - listitem [ref=e208]:
                    - strong [ref=e209]: Upload your portrait
                    - text: — Click the upload area or drag and drop a front-facing portrait. A well-lit smartphone photo against a plain white wall works best.
                  - listitem [ref=e210]:
                    - strong [ref=e211]: Select your country
                    - text: — Choose your country or document type from the size presets. The crop area automatically locks to the correct aspect ratio for that country's passport photo requirements.
                  - listitem [ref=e212]:
                    - strong [ref=e213]: Pick a background color
                    - text: — Select the required background — white (most common), blue (visa/ID), gray, or red — to match your document specifications.
                  - listitem [ref=e214]:
                    - strong [ref=e215]: Frame your head and shoulders
                    - text: — Drag the crop window to position your face within the frame. Use the corner handles to resize while the aspect ratio stays locked. Arrow keys provide pixel-precise positioning.
                  - listitem [ref=e216]:
                    - strong [ref=e217]: Generate your passport photo
                    - text: — Click "Generate Passport Photo" to render the image at exact government dimensions at 300 DPI with the selected background.
                  - listitem [ref=e218]:
                    - strong [ref=e219]: Download the result
                    - text: — Download the single digital photo for online submission, or the 4×6 inch print layout for printing at home or a photo kiosk.
                - heading "Common Use Cases" [level=3] [ref=e220]
                - list [ref=e221]:
                  - listitem [ref=e222]:
                    - strong [ref=e223]: "Apply for a new passport:"
                    - text: Create a compliant US, UK, or EU passport photo from home instead of paying at a pharmacy photo booth.
                  - listitem [ref=e224]:
                    - strong [ref=e225]: "Renew an expiring passport:"
                    - text: Most passport renewals allow you to upload a digital photo. Use our tool to get the exact dimensions for your country.
                  - listitem [ref=e226]:
                    - strong [ref=e227]: "Visa applications:"
                    - text: Different countries have different photo requirements. Use our country presets to match each country's visa photo specifications.
                  - listitem [ref=e228]:
                    - strong [ref=e229]: "Student and employee ID cards:"
                    - text: Create professional ID photos for school IDs, company badges, and access cards with the correct background color.
                  - listitem [ref=e230]:
                    - strong [ref=e231]: "Print at home for travel:"
                    - text: Download the 4×6 print layout and print passport photos at home or at any photo kiosk for last-minute travel needs.
              - generic [ref=e232]:
                - generic [ref=e233]:
                  - paragraph [ref=e234]: Passport Photo Maker
                  - heading "Frequently Asked Questions" [level=2] [ref=e235]
                - list [ref=e236]:
                  - listitem [ref=e237]:
                    - group [ref=e238]:
                      - generic "What is a passport photo maker?" [ref=e239] [cursor=pointer]:
                        - generic [ref=e240]:
                          - generic [ref=e241]: "01"
                          - generic [ref=e242]: What is a passport photo maker?
                        - img [ref=e244]
                  - listitem [ref=e245]:
                    - group [ref=e246]:
                      - generic "What passport photo sizes do you support?" [ref=e247] [cursor=pointer]:
                        - generic [ref=e248]:
                          - generic [ref=e249]: "02"
                          - generic [ref=e250]: What passport photo sizes do you support?
                        - img [ref=e252]
                  - listitem [ref=e253]:
                    - group [ref=e254]:
                      - generic "Does ToolBox Image upload my photo to a server?" [ref=e255] [cursor=pointer]:
                        - generic [ref=e256]:
                          - generic [ref=e257]: "03"
                          - generic [ref=e258]: Does ToolBox Image upload my photo to a server?
                        - img [ref=e260]
                  - listitem [ref=e261]:
                    - group [ref=e262]:
                      - generic "Can I print the passport photo at home?" [ref=e263] [cursor=pointer]:
                        - generic [ref=e264]:
                          - generic [ref=e265]: "04"
                          - generic [ref=e266]: Can I print the passport photo at home?
                        - img [ref=e268]
                  - listitem [ref=e269]:
                    - group [ref=e270]:
                      - generic "What background colors are available?" [ref=e271] [cursor=pointer]:
                        - generic [ref=e272]:
                          - generic [ref=e273]: "05"
                          - generic [ref=e274]: What background colors are available?
                        - img [ref=e276]
                  - listitem [ref=e277]:
                    - group [ref=e278]:
                      - generic "Can I take my own passport photo at home?" [ref=e279] [cursor=pointer]:
                        - generic [ref=e280]:
                          - generic [ref=e281]: "06"
                          - generic [ref=e282]: Can I take my own passport photo at home?
                        - img [ref=e284]
                  - listitem [ref=e285]:
                    - group [ref=e286]:
                      - generic "How do I make a 2x2 passport photo online for free?" [ref=e287] [cursor=pointer]:
                        - generic [ref=e288]:
                          - generic [ref=e289]: "07"
                          - generic [ref=e290]: How do I make a 2x2 passport photo online for free?
                        - img [ref=e292]
              - complementary [ref=e293]:
                - generic [ref=e294]:
                  - paragraph [ref=e295]: Related Tools
                  - heading "More Image Tools" [level=2] [ref=e296]
                - generic [ref=e297]:
                  - link "Image Compressor Compress images without losing quality" [ref=e298] [cursor=pointer]:
                    - /url: /compressor/
                    - strong [ref=e299]: Image Compressor
                    - generic [ref=e300]: Compress images without losing quality
                  - link "Image Converter Convert between image formats" [ref=e301] [cursor=pointer]:
                    - /url: /tools/converter/
                    - strong [ref=e302]: Image Converter
                    - generic [ref=e303]: Convert between image formats
                  - link "Image Resizer Resize images for any platform" [ref=e304] [cursor=pointer]:
                    - /url: /tools/resizer/
                    - strong [ref=e305]: Image Resizer
                    - generic [ref=e306]: Resize images for any platform
                  - link "Image Cropper Crop images with preset ratios" [ref=e307] [cursor=pointer]:
                    - /url: /tools/cropper/
                    - strong [ref=e308]: Image Cropper
                    - generic [ref=e309]: Crop images with preset ratios
  - contentinfo [ref=e310]:
    - generic [ref=e311]:
      - generic [ref=e312]:
        - link "ToolBox Image — Home" [ref=e313] [cursor=pointer]:
          - /url: /
          - img [ref=e314]
          - generic [ref=e317]: ToolBox Image
        - paragraph [ref=e318]: Fast image tools that run entirely in your browser. No uploads. No compromises.
      - generic [ref=e319]:
        - generic [ref=e320]:
          - heading "Tools" [level=4] [ref=e321]
          - list [ref=e322]:
            - listitem [ref=e323]:
              - link "Compressor" [ref=e324] [cursor=pointer]:
                - /url: /compressor/
            - listitem [ref=e325]:
              - link "Rotate Image" [ref=e326] [cursor=pointer]:
                - /url: /rotator/
            - listitem [ref=e327]:
              - link "Format Converter" [ref=e328] [cursor=pointer]:
                - /url: /converter/
            - listitem [ref=e329]:
              - link "Image Resizer" [ref=e330] [cursor=pointer]:
                - /url: /resizer/
            - listitem [ref=e331]:
              - link "Image Cropper" [ref=e332] [cursor=pointer]:
                - /url: /cropper/
            - listitem [ref=e333]:
              - link "All Image Tools" [ref=e334] [cursor=pointer]:
                - /url: /image-tools/
        - generic [ref=e335]:
          - heading "Resources" [level=4] [ref=e336]
          - list [ref=e337]:
            - listitem [ref=e338]:
              - link "Blog" [ref=e339] [cursor=pointer]:
                - /url: /blog/
            - listitem [ref=e340]:
              - link "FAQ" [ref=e341] [cursor=pointer]:
                - /url: /faq/
        - generic [ref=e342]:
          - heading "Company" [level=4] [ref=e343]
          - list [ref=e344]:
            - listitem [ref=e345]:
              - link "About" [ref=e346] [cursor=pointer]:
                - /url: /about/
            - listitem [ref=e347]:
              - link "Support" [ref=e348] [cursor=pointer]:
                - /url: /support/
            - listitem [ref=e349]:
              - link "Contact" [ref=e350] [cursor=pointer]:
                - /url: /contact/
            - listitem [ref=e351]:
              - link "Privacy" [ref=e352] [cursor=pointer]:
                - /url: /legal/privacy/
            - listitem [ref=e353]:
              - link "Terms" [ref=e354] [cursor=pointer]:
                - /url: /legal/terms/
    - generic [ref=e355]:
      - paragraph [ref=e356]: © 2026 ToolBox Image. All rights reserved.
      - generic [ref=e357]:
        - button "Select language" [ref=e359] [cursor=pointer]:
          - img [ref=e360]
          - generic [ref=e363]: EN
          - img [ref=e364]
        - paragraph [ref=e366]: All systems operational
  - generic [ref=e369]:
    - generic [ref=e371]:
      - link [ref=e372] [cursor=pointer]:
        - /url: //
      - generic [ref=e375]: "LUST GODDESS: Play now!"
    - generic [ref=e377]:
      - link [ref=e378] [cursor=pointer]:
        - /url: //
      - generic [ref=e381]: "The Hunger Games: Watch Now"
    - generic [ref=e383]:
      - link [ref=e384] [cursor=pointer]:
        - /url: //
      - generic [ref=e387]: Madame Web (2024)
    - generic [ref=e389]:
      - link [ref=e390] [cursor=pointer]:
        - /url: //
      - generic [ref=e393]: Your IP is exposed. Click to hide
  - region "Notifications"
```

# Test source

```ts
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
  717 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
  718 |     await expect(page.locator('[data-tool-upload]')).toBeVisible({ timeout: 10000 });
  719 |   });
  720 | 
  721 |   test('no console errors on load', async ({ page }) => {
  722 |     const errors = await collectErrors(page);
  723 |     await page.goto('/tools/passport/', { waitUntil: 'load' });
> 724 |     expect(errors).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
```