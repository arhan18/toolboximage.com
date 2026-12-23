/** English bodies for posts that have no text in blog-content.ts. */
export const blogEnOverrides: Record<string, string> = {
  'how-to-create-favicon-online': `
<p>To create a favicon, start with a square image, convert it to an ICO file that holds several sizes, and put favicon.ico in the root folder of your website. The <a href="/tools/ico-converter/">ICO converter</a> does this in your browser and does not upload the image.</p>
<h2>Which favicon sizes do you need?</h2>
<p>Browser tabs use 16 × 16 and 32 × 32 pixels. Windows shortcuts use 48 × 48 and larger. The converter can put 16, 24, 32, 48, 64, 128 and 256 pixels in one file.</p>
<table><thead><tr><th>Size</th><th>Where it is used</th></tr></thead><tbody>
<tr><td>16 × 16</td><td>Browser tab</td></tr><tr><td>32 × 32</td><td>Browser tab on high-density screens</td></tr><tr><td>48 × 48</td><td>Windows shortcut and Google Search</td></tr><tr><td>256 × 256</td><td>Large Windows icon</td></tr></tbody></table>
<p>For a website, 16, 32 and 48 are enough. Fewer sizes make a smaller file.</p>
<h2>How to make the ICO file</h2>
<ol><li>Crop your logo to a square with the <a href="/tools/cropper/">image cropper</a>.</li><li>Open the <a href="/tools/ico-converter/">ICO converter</a> and choose the image.</li><li>Clear the sizes that you do not need.</li><li>Look at the preview of each size.</li><li>Download the ICO file and rename it to favicon.ico.</li></ol>
<h2>How to add the favicon to a website</h2>
<p>Upload favicon.ico to the root folder, so that it opens at yourdomain.com/favicon.ico. Then add this line inside the head of the page:</p>
<pre><code>&lt;link rel="icon" href="/favicon.ico" sizes="any"&gt;</code></pre>
<p>Reload the page. If you still see the old icon, open the page in a private window, because browsers keep favicons for a long time.</p>
<h2>What makes a favicon readable?</h2>
<ul><li>Use one letter or one simple shape. A full company name cannot be read at 16 pixels.</li><li>Use strong contrast, and check the icon on a light and a dark tab.</li><li>Use a PNG with a transparent background if the shape is not square.</li><li>Fill the square. Empty space around a logo makes it look tiny.</li></ul>
<h2>Questions</h2>
<h3>Can I use a PNG file as a favicon?</h3><p>Yes. Modern browsers accept PNG. An ICO file is still useful, because browsers and other programs look for /favicon.ico by default.</p>
<h3>Can I convert a JPG to ICO?</h3><p>Yes, but JPG has no transparency, so the icon has a solid background.</p>
`,
  'how-to-rotate-images-online': `
<p>To rotate a photo, open the <a href="/tools/rotator/">image rotator</a>, choose the picture, and press 90° clockwise, 90° counter-clockwise or 180°. You can also type an angle or flip the picture. The work happens in your browser.</p>
<h2>How to rotate a photo</h2>
<ol><li>Choose one image.</li><li>Press a preset: 90° clockwise, 180°, 90° counter-clockwise, flip horizontal or flip vertical.</li><li>For a small correction, type an angle from -360 to 360.</li><li>Compare the original and the result, then download it.</li></ol>
<h2>How do you straighten a tilted photo?</h2>
<p>Type a small angle such as 2 or -3 and look at the horizon. A picture that turns by a few degrees gets empty corners, so cut them off with the <a href="/tools/cropper/">cropper</a> afterwards.</p>
<h2>What is the difference between rotate and flip?</h2>
<p>Rotation turns the picture, and text stays readable when you turn it back. A flip makes a mirror image, so text reads backwards. Use a horizontal flip for a mirrored selfie. Our <a href="/blog/how-to-flip-images-online/">guide to flipping images</a> has more examples.</p>
<h2>Why does a phone photo appear sideways?</h2>
<p>Many phones save the picture in one direction and add a note, called EXIF orientation, that tells programs how to turn it. A program that ignores the note shows the photo sideways. When you rotate the photo and save a new copy, the pixels themselves are in the right direction.</p>
<h2>Does rotation reduce quality?</h2>
<p>PNG stays lossless. JPG and WebP files are encoded again when you save them, so there is a small loss. Rotate from the original once, and do not save the same JPG again and again.</p>
<h2>Questions</h2>
<h3>Can I rotate many images at once?</h3><p>No. The tool works on one image at a time.</p>
<h3>Which format do I get?</h3><p>PNG stays PNG and WebP stays WebP. Other formats are saved as JPG.</p>
`,
  'how-to-watermark-images-online': `
<p>To add a watermark, open the <a href="/tools/watermark/">watermark tool</a>, choose a photo, type your text, and select a position. You can set the font, size, colour, opacity and angle, or repeat the text across the picture. The photo stays on your device.</p>
<h2>How to add a text watermark</h2>
<ol><li>Choose one photo.</li><li>Type your text, for example © 2026 and your name.</li><li>Set the font size from 12 to 200, and the opacity.</li><li>Choose a corner, the centre, or Tile.</li><li>Turn the text with the angle slider if you want a diagonal mark.</li><li>Apply it, check the preview, and download the photo.</li></ol>
<h2>Where should the watermark go?</h2>
<table><thead><tr><th>Position</th><th>Good for</th><th>Weak point</th></tr></thead><tbody>
<tr><td>Corner</td><td>Portfolio and social posts</td><td>Easy to crop out</td></tr>
<tr><td>Centre</td><td>Client proofs</td><td>Covers the subject</td></tr>
<tr><td>Tile</td><td>Previews that you do not want copied</td><td>Hard to enjoy the photo</td></tr></tbody></table>
<h2>Which opacity works best?</h2>
<p>Start at 30% to 50% for a corner mark and 15% to 25% for tiled text. White text can disappear on a bright sky, so check the whole picture and change the colour if a part is hard to read.</p>
<h2>Does a watermark stop image theft?</h2>
<p>No. It makes copying less attractive and shows who made the photo, but editing software can often remove it. Keep the original file without a watermark, because it helps to prove that the photo is yours. Publish a smaller copy too: the <a href="/tools/resizer/">resizer</a> can reduce it.</p>
<h2>Questions</h2>
<h3>Can I use a logo as a watermark?</h3><p>Not in this tool. It adds text only.</p>
<h3>Can I watermark many photos at once?</h3><p>No. It works on one photo at a time.</p>
`,
  'how-to-create-passport-photos-online': `
<p>To make a passport photo, take a clear picture against a plain light wall, open the <a href="/tools/passport/">passport photo maker</a>, choose your country, and move the crop frame. You can download one photo, or a 4 × 6 inch sheet with several copies to print.</p>
<h2>Which size does your country use?</h2>
<table><thead><tr><th>Preset</th><th>Print size</th><th>Pixels in the download</th></tr></thead><tbody>
<tr><td>United States</td><td>51 × 51 mm (2 × 2 in)</td><td>600 × 600</td></tr>
<tr><td>United Kingdom and EU</td><td>35 × 45 mm</td><td>413 × 531</td></tr>
<tr><td>Australia and Japan</td><td>35 × 45 mm</td><td>413 × 531</td></tr>
<tr><td>Canada</td><td>50 × 70 mm</td><td>591 × 827</td></tr></tbody></table>
<p>These are the presets in the tool. Rules change, and an online application can ask for a different size than a printed form. Read the instructions of the passport office before you submit.</p>
<h2>How to take the photo</h2>
<ul><li>Stand about half a metre in front of a plain white or light wall, so that there is no shadow behind you.</li><li>Face a window. Light from one side makes half of the face dark.</li><li>Ask another person to hold the phone at the height of your eyes. A selfie from close range changes the shape of the face.</li><li>Look straight ahead with your mouth closed and your eyes open.</li><li>Do not use filters or beauty modes.</li></ul>
<h2>How to crop and print it</h2>
<ol><li>Choose the photo in the tool.</li><li>Select the country preset.</li><li>Move the frame so that the head is in the centre with space above the hair.</li><li>Generate the photo and download the single JPG or the 4 × 6 sheet.</li><li>Print the sheet at 100% or actual size. Fit to page changes the size of every photo.</li></ol>
<h2>What about exam forms in India?</h2>
<p>UPSC, NEET, IBPS and other forms have their own KB limits. Use the <a href="/exam-photo-signature-size/">exam photo and signature size chart</a> and open the page for your form.</p>
<h2>Questions</h2>
<h3>Can the tool change the background to white?</h3><p>The background colour fills only transparent areas. Remove the old background first with the <a href="/tools/background-remover/">background remover</a>. Some passport offices do not accept edited photos, so a real plain wall is safer.</p>
<h3>Does the tool check if my photo is accepted?</h3><p>No. It sets the size. The passport office decides if the photo is acceptable.</p>
`,
  'how-to-optimize-svg-files-online': `
<p>To make an SVG smaller, open the <a href="/tools/svg-optimizer/">SVG optimizer</a>, choose the file, keep the default options, and press the optimize button. It removes editor data, comments and unused code. The drawing should look the same.</p>
<h2>What makes an SVG file large?</h2>
<p>An SVG is a text file. Design programs add layer names, editor settings, comments and numbers with many decimals. A browser needs none of this to draw the picture.</p>
<h2>How to optimize an SVG</h2>
<ol><li>Choose the .svg file.</li><li>Keep the default options for the first try.</li><li>Set the number precision. The default of 3 decimals suits most icons.</li><li>Optimize it and compare the picture with the original at a large size.</li><li>Download the file.</li></ol>
<h2>Which options can break a drawing?</h2>
<table><thead><tr><th>Option</th><th>Risk</th><th>Default</th></tr></thead><tbody>
<tr><td>Clean up IDs</td><td>CSS or JavaScript that uses an ID stops working</td><td>Off</td></tr>
<tr><td>Remove title and description</td><td>Screen readers lose the name of the image</td><td>Off</td></tr>
<tr><td>Merge paths</td><td>You cannot animate or colour parts separately</td><td>On</td></tr>
<tr><td>Low precision (1)</td><td>Curves look rough</td><td>3</td></tr></tbody></table>
<p>Turn off Merge paths for an icon that you animate or style by part.</p>
<h2>Why is the SVG still large?</h2>
<p>Look for a photo inside the file. Some programs put a PNG or JPG in the SVG as text, and an SVG optimizer does not shrink it. Export the photo as a <a href="/compress-webp/">WebP image</a> instead. A traced photo with thousands of paths is also better as WebP.</p>
<h2>Questions</h2>
<h3>Is SVG better than PNG for a logo?</h3><p>Usually yes. SVG stays sharp at every size, and a simple logo is often only a few kilobytes.</p>
<h3>Is my SVG uploaded?</h3><p>No. The file is optimized in your browser.</p>
`,
};
