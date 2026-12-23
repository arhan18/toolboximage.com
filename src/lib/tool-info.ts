export interface ToolInfo {
  heading: string;
  answer: string;
  steps: string[];
  sections: { h2: string; paras: string[] }[];
  faqs: { q: string; a: string }[];
  links: { href: string; label: string }[];
}

/** Text for tool pages that have no block in ToolSeoContent. Every claim matches the tool code. */
export const TOOL_INFO: Record<string, ToolInfo> = {
  'compress-pdf': {
    heading: 'How to compress a PDF without uploading it',
    answer: 'Choose a PDF, pick a level, and press Compress PDF. The tool redraws each page as a JPG image inside your browser and builds a smaller PDF. It works best on scans and photo-heavy files.',
    steps: ['Drop one PDF on the tool or click to browse.', 'Choose Extreme, Recommended or High quality. Move the JPEG quality slider if you want a value in between.', 'Press Compress PDF and compare the original and compressed sizes.', 'Download the new file and check the small text before you send it.'],
    sections: [
      { h2: 'Which level should you choose?', paras: ['Recommended suits most scans. Use Extreme when an upload form has a strict limit and the text is large. Use High quality when the pages have small print or detailed photos.'] },
      { h2: 'When should you not use it?', paras: ['Each page becomes a picture. You can no longer select or search the text, and links and form fields stop working. Keep your original file, and do not compress a contract or form that someone must fill in.', 'A PDF that holds only text is usually small already. If the result is not smaller, the tool keeps your original.'] },
    ],
    faqs: [
      { q: 'Is my PDF uploaded to a server?', a: 'No. The pages are read and rebuilt in your browser.' },
      { q: 'Can I compress a PDF to an exact size such as 200 KB?', a: 'There is no exact target for PDF files. Try Extreme first, then lower the JPEG quality slider and compare the size.' },
      { q: 'Why did my PDF not get smaller?', a: 'It probably contains text or images that are already compressed. In that case the original file is the better one.' },
    ],
    links: [{ href: '/tools/merge-pdf/', label: 'Merge PDF files' }, { href: '/tools/split-pdf/', label: 'Extract pages from a PDF' }, { href: '/tools/image-to-pdf/', label: 'Turn images into a PDF' }],
  },
  'merge-pdf': {
    heading: 'How to merge PDF files in your browser',
    answer: 'Add two or more PDF files and press Merge PDFs. The tool copies every page into one file named merged.pdf, in the same order that you added the files. Nothing is uploaded.',
    steps: ['Drop the PDF files on the tool or click to browse. You can add more files later.', 'Check the list. Use the × button to remove a file.', 'Press Merge PDFs. The download starts when the file is ready.'],
    sections: [
      { h2: 'How do you control the page order?', paras: ['The files are joined in list order, from top to bottom. To change the order, remove a file and add it again at the end. If you select many files at once, your system decides the order, so add them one at a time when the order matters.'] },
      { h2: 'Does merging reduce quality?', paras: ['No. The pages are copied as they are, so text stays selectable and images keep their resolution. The merged file is about as large as all the source files together. Use the <a href="/tools/compress-pdf/">PDF compressor</a> afterwards if you need a smaller file.'] },
    ],
    faqs: [
      { q: 'Can I merge a password-protected PDF?', a: 'No. The tool cannot open an encrypted file. Remove the password in your PDF reader first, if you have the right to do so.' },
      { q: 'Is there a watermark on the merged file?', a: 'No.' },
      { q: 'Are my PDF files uploaded?', a: 'No. The files are joined in your browser.' },
    ],
    links: [{ href: '/tools/split-pdf/', label: 'Extract pages from a PDF' }, { href: '/tools/compress-pdf/', label: 'Compress a PDF' }, { href: '/blog/merge-split-pdf-offline-browser-guide/', label: 'Guide to merging and splitting PDFs' }],
  },
  'split-pdf': {
    heading: 'How to extract pages from a PDF',
    answer: 'Choose a PDF, type the pages you want, such as 1-3, 5, and press Split & Download PDF. You get one new PDF with only those pages. The original file does not change.',
    steps: ['Choose one PDF. The tool shows how many pages it has.', 'Type single pages or ranges, separated by commas. For example: 1-3, 5, 8-10.', 'Press Split & Download PDF to save split.pdf.'],
    sections: [
      { h2: 'Can you change the page order?', paras: ['Yes. Pages are added in the order that you type them. If you type 5, 1-2, the new file starts with page 5. A page that you type twice is added once.'] },
      { h2: 'How do you save each page as its own file?', paras: ['The tool makes one file at a time. Type 1 and download, then type 2 and download. If you need pictures and not PDF pages, <a href="/tools/pdf-to-image/">PDF to Image</a> makes a separate file for every page.'] },
    ],
    faqs: [
      { q: 'Does splitting reduce the quality?', a: 'No. The pages are copied without changes, so text stays selectable.' },
      { q: 'Can I split a password-protected PDF?', a: 'No. The tool cannot open an encrypted file.' },
      { q: 'Is my PDF uploaded?', a: 'No. It is read in your browser.' },
    ],
    links: [{ href: '/tools/merge-pdf/', label: 'Merge PDF files' }, { href: '/tools/pdf-to-image/', label: 'Save PDF pages as images' }, { href: '/tools/compress-pdf/', label: 'Compress a PDF' }],
  },
  'pdf-to-image': {
    heading: 'How to convert PDF pages to PNG or JPG',
    answer: 'Choose a PDF, pick PNG or JPEG, and pick a scale. The tool draws every page in your browser and shows a download link under each one, such as page-1.png.',
    steps: ['Choose one PDF file.', 'Choose PNG for sharp text or JPEG for smaller photo pages.', 'Choose scale 1.5 for screens or 2 for more detail.', 'Click the link under a page to save it.'],
    sections: [
      { h2: 'What size are the images?', paras: ['A PDF point is 1/72 of an inch, so scale 2 gives 144 pixels per inch. An A4 page becomes about 1190 × 1684 pixels at scale 2, and about 893 × 1263 pixels at scale 1.5. That is fine for screens and chat, but low for large prints.'] },
      { h2: 'PNG or JPG?', paras: ['Use PNG for documents, tables and drawings, because letters keep clean edges. Use JPEG for pages that are mostly photos, because the files are smaller.'] },
    ],
    faqs: [
      { q: 'Can I download all pages at once?', a: 'Not yet. Each page has its own download link.' },
      { q: 'Is my PDF uploaded?', a: 'No. The pages are drawn in your browser.' },
      { q: 'Can I turn the images back into a PDF?', a: 'Yes. Use the Image to PDF tool, but the text will be part of the picture.' },
    ],
    links: [{ href: '/tools/image-to-pdf/', label: 'Turn images into a PDF' }, { href: '/tools/split-pdf/', label: 'Extract pages from a PDF' }, { href: '/compressor/', label: 'Compress the images' }],
  },
  'screenshot-mockup': {
    heading: 'How to put a screenshot in a browser frame',
    answer: 'Drop a screenshot, choose a browser window, an app window or no frame, and pick a background. The preview changes as you work. Download the result as a PNG.',
    steps: ['Drop a PNG, JPEG, WebP or GIF screenshot.', 'Choose the frame style and one of four backgrounds: Paper, Cobalt, Sun or Charcoal.', 'Set the padding from 24 to 96 px and the corner radius from 8 to 24 px.', 'Press Download PNG.'],
    sections: [
      { h2: 'Which frame should you use?', paras: ['Use the browser window for websites and web apps. Use the app window for desktop software. Use no frame when the screenshot already shows its own window, or when you only want rounded corners and a background.'] },
      { h2: 'How do you keep the screenshot sharp?', paras: ['Take the screenshot at full size and do not zoom the page out. The screenshot is drawn at most 1600 pixels wide, which suits blog posts, documentation and social posts. Hide names, email addresses and keys first with the <a href="/tools/image-redactor/">Image Redactor</a>.'] },
    ],
    faqs: [
      { q: 'Is there a watermark?', a: 'No.' },
      { q: 'Can I use my own background colour?', a: 'Not yet. There are four fixed backgrounds.' },
      { q: 'Is my screenshot uploaded?', a: 'No. The mockup is drawn in your browser.' },
    ],
    links: [{ href: '/tools/image-redactor/', label: 'Hide private details' }, { href: '/tools/cropper/', label: 'Crop the screenshot' }, { href: '/compress-png/', label: 'Compress the PNG' }],
  },
  'image-upscaler': {
    heading: 'How to enlarge an image 2x or 4x',
    answer: 'Choose an image, select 2x or 4x, set the sharpen strength, and press Upscale. The tool enlarges the picture smoothly and then sharpens the edges. The longest side of the result is limited to 4096 pixels.',
    steps: ['Drop an image or choose a file.', 'Choose 2x or 4x.', 'Set the sharpen strength. Start at 35.', 'Choose PNG, JPEG, WebP or the original format, press Upscale, and download.'],
    sections: [
      { h2: 'What can upscaling fix?', paras: ['It gives you more pixels for a form, a print or a layout that needs a larger image. It makes soft edges look clearer.', 'It does not use AI and it cannot invent detail. A blurred face or unreadable text stays unreadable. If you still have the original photo, use that.'] },
      { h2: 'How much sharpening is right?', paras: ['Use 20 to 40 for photos. Use 40 to 60 for logos and screenshots. If you see bright lines around edges or more grain in the sky, use a lower value.'] },
    ],
    faqs: [
      { q: 'What is the largest output size?', a: 'The longest side is at most 4096 pixels. A larger request is reduced to that size.' },
      { q: 'Is this an AI upscaler?', a: 'No. It uses smooth resizing and a sharpen filter, so it runs in the browser without a model download.' },
      { q: 'Is my image uploaded?', a: 'No.' },
    ],
    links: [{ href: '/tools/resizer/', label: 'Resize to exact pixels' }, { href: '/tools/converter/', label: 'Change the format' }, { href: '/compressor/', label: 'Compress the result' }],
  },
  'heic-to-jpg': {
    heading: 'How to open an iPhone HEIC photo on Windows or Android',
    answer: 'Choose the HEIC photo, select JPEG, and download the result. A JPG opens on every Windows PC, Android phone and upload form. The conversion runs in your browser, one photo at a time.',
    steps: ['Choose a .heic or .heif photo.', 'Select JPEG, PNG or WebP.', 'Keep the quality at 92%, or lower it for a smaller file.', 'Download the converted photo.'],
    sections: [
      { h2: 'JPG or PNG for a HEIC photo?', paras: ['Choose JPG for photos. PNG keeps every pixel but the file is often several times larger, and you do not see a difference in a normal photo.'] },
      { h2: 'How do you make the iPhone take JPG photos?', paras: ['Open Settings, then Camera, then Formats, and select Most Compatible. New photos are then saved as JPG. Photos that you already have do not change.'] },
      { h2: 'Will an exam or visa form accept HEIC?', paras: ['Usually not. Most forms ask for JPG. Convert the photo here, then use the <a href="/exam-photo-signature-size/">exam photo size chart</a> to get the correct KB and pixels.'] },
    ],
    faqs: [],
    links: [{ href: '/blog/heic-to-jpg-guide/', label: 'HEIC guide' }, { href: '/compress-jpeg/', label: 'Compress the JPG' }, { href: '/tools/metadata/', label: 'Check photo metadata' }],
  },
  'png-to-jpg': {
    heading: 'When should you change PNG to JPG?',
    answer: 'Change PNG to JPG when the image is a photo and the file is too large, or when a form accepts only JPG. Keep PNG for logos, text, screenshots and anything with a transparent background.',
    steps: ['Choose a PNG image.', 'Select JPG as the target format.', 'Set the quality. 92% suits photos, and 75% to 85% gives a smaller file.', 'Download the JPG.'],
    sections: [
      { h2: 'What happens to a transparent background?', paras: ['JPG has no transparency, so transparent areas become white. If you need the transparency, convert to WebP instead.'] },
      { h2: 'Why does text look worse in JPG?', paras: ['JPG saves space by simplifying sharp edges, and letters are full of sharp edges. For a screenshot, keep PNG and use the <a href="/compress-png/">PNG compressor</a>.'] },
    ],
    faqs: [],
    links: [{ href: '/jpeg-vs-png-compression/', label: 'JPEG and PNG compared' }, { href: '/compress-image-to-50kb/', label: 'Compress to 50 KB' }, { href: '/webp-to-png/', label: 'WebP to PNG' }],
  },
  'webp-to-png': {
    heading: 'When should you change WebP to PNG?',
    answer: 'Change WebP to PNG when a program cannot open WebP, or when you want to edit an image without a further loss of quality. PNG keeps transparency, but the file is usually larger.',
    steps: ['Choose a WebP image.', 'Select PNG as the target format.', 'Download the PNG. The quality slider has no effect on PNG, because PNG is lossless.'],
    sections: [
      { h2: 'Does PNG make the image sharper?', paras: ['No. The PNG keeps the WebP picture as it is. Detail that WebP compression removed does not come back.'] },
      { h2: 'WebP to PNG or JPG?', paras: ['Choose PNG for logos, icons and images with transparency. Choose JPG for photos that go into an email or a form, because the file is much smaller.'] },
    ],
    faqs: [],
    links: [{ href: '/png-vs-webp-compression/', label: 'PNG and WebP compared' }, { href: '/compress-png/', label: 'Compress the PNG' }, { href: '/png-to-jpg/', label: 'PNG to JPG' }],
  },
};
