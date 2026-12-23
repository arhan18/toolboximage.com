export interface ExamPageSection { h2: string; paras: string[]; list?: string[] }
export interface ExamPage {
  slug: string;
  exam: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  specIds: string[];
  /** Direct answer shown under the first H2. */
  question: string;
  answer: string;
  sections: ExamPageSection[];
  faqs: { q: string; a: string }[];
}

export const EXAM_HUB = '/exam-photo-signature-size/';
const PRIVATE = { q: 'Are my photo and signature uploaded to your server?', a: 'No. The crop, resize and compression run in your browser. The file goes only to the official form when you upload it there.' };
const PADDING = 'If the picture is already below the minimum size, the tool adds invisible padding inside the JPG file. The picture does not change.';

export const EXAM_PAGES: ExamPage[] = [
  {
    slug: 'upsc-photo-signature-resizer', exam: 'UPSC', navLabel: 'UPSC photo and triple signature',
    title: 'UPSC Photo and Triple Signature Resizer (20 to 200 KB)',
    description: 'Resize your UPSC photo to 20 to 200 KB and your triple signature to 20 to 100 KB, from the official instruction sheet. Free, and your files stay on your device.',
    h1: 'UPSC Photo and Triple Signature Resizer',
    intro: 'Choose photo or signature, frame your image, and download a JPG inside the UPSC size limits.',
    specIds: ['upsc-photo', 'upsc-signature'],
    question: 'What size are the UPSC photo and signature?',
    answer: 'UPSC asks for a JPG photo of 20 KB to 200 KB on a plain white background. The signature is a JPG of 20 KB to 100 KB that shows three signatures, one below the other.',
    sections: [
      { h2: 'How to make the UPSC triple signature', paras: ['UPSC wants three real signatures in one image. Do not copy one signature three times.'], list: ['Take plain white paper without lines and a black pen.', 'Sign three times, one below the other, with clear space between them.', 'Take a photo from straight above in good light.', 'Choose "UPSC signature" in the tool and zoom until the three signatures fill the frame.', 'Check that the preview is sharp and upright, then download it.'] },
      { h2: 'UPSC photo with the face at three quarters', paras: ['The face must cover at least three quarters of the photo and both ears must be visible. Use the zoom slider until the face fills most of the frame, but do not cut the ears or chin.', 'UPSC gives no pixel size for the photo. Any site that quotes one exact pixel size as an official rule is guessing.'] },
      { h2: 'Why the triple signature does not upload', paras: ['Check these points first:'], list: ['The file is smaller than 20 KB or larger than 100 KB.', 'The file is a PNG or HEIC file and not a JPG.', 'The image is outside the "350 - 500 pixels" range that UPSC lists.', 'The image shows fewer or more than three signatures.'] },
    ],
    faqs: [
      { q: 'What is the UPSC photo size in KB?', a: 'The UPSC instruction sheet asks for a JPG between 20 KB and 200 KB.' },
      { q: 'What is the UPSC photo size in pixels?', a: 'The instruction sheet gives no pixel size for the photo. This tool uses 413 × 531 px, a common 35 × 45 mm passport shape.' },
      { q: 'Can I use one signature copied three times?', a: 'Sign three times by hand. UPSC asks for three signatures on plain white paper in black ink.' },
      { q: 'Does this work for NDA and CDS forms?', a: 'NDA and CDS are UPSC exams, but always compare the size with the notice and upload screen of your own exam.' },
      PRIVATE,
    ],
  },
  {
    slug: 'ssc-signature-resizer', exam: 'SSC', navLabel: 'SSC signature, 10 to 20 KB',
    title: 'SSC Signature Resizer: 10 to 20 KB, 6 × 2 cm JPG',
    description: 'Resize your SSC signature to 6.0 × 2.0 cm and 10 to 20 KB, from the SSC CGL 2026 notice. Free tool that works in your browser with no upload.',
    h1: 'SSC Signature Resizer: 10 KB to 20 KB',
    intro: 'Frame your signature and download a JPG that is 6.0 × 2.0 cm and between 10 KB and 20 KB.',
    specIds: ['ssc-signature'],
    question: 'What is the SSC signature size?',
    answer: 'The SSC CGL 2026 notice asks for a JPEG signature of 10 KB to 20 KB, about 6.0 cm wide and 2.0 cm high. At 300 DPI that is 709 × 236 pixels.',
    sections: [
      { h2: 'Do you upload a photo for SSC?', paras: ['No photo file is needed. The SSC application takes a live photo with your webcam or phone. Sit in good light against a plain background, look straight ahead, and do not wear a cap, mask or glasses.'] },
      { h2: 'How to stop SSC rejecting your signature', paras: ['The notice says that applications with blurred or miniature signatures are rejected. A small signature in the middle of a large white area is the usual mistake.'], list: ['Sign in the middle of plain white paper.', 'Take the photo from straight above, without a shadow.', 'Zoom in until the signature fills most of the frame.', 'Look at the result at full size before you download it.'] },
      { h2: 'SSC signature width and height in cm', paras: ['Paragraph 9.6 and the main instructions of the CGL 2026 notice say 6.0 × 2.0 cm. Annexure IV, Part II of the same notice says 4.0 × 2.0 cm. This tool uses 6.0 × 2.0 cm. Follow the upload screen if it shows a different size.', 'CHSL, MTS, GD and other SSC exams publish their own notices, so check yours.'] },
    ],
    faqs: [
      { q: 'What is the SSC signature size in KB?', a: 'Between 10 KB and 20 KB, as a JPEG or JPG file.' },
      { q: 'What is the SSC signature size in pixels?', a: 'The notice gives centimetres only. 6.0 × 2.0 cm is 709 × 236 pixels at 300 DPI.' },
      { q: 'My signature file is smaller than 10 KB. What can I do?', a: PADDING },
      PRIVATE,
    ],
  },
  {
    slug: 'neet-photo-signature-resizer', exam: 'NEET UG', navLabel: 'NEET photo, signature and thumb impression',
    title: 'NEET Photo, Signature and Thumb Impression Resizer',
    description: 'Resize NEET UG photo (10 to 200 KB), signature (10 to 100 KB) and finger impressions, checked against the NTA 2026 bulletin. Free and private.',
    h1: 'NEET Photo, Signature and Thumb Impression Resizer',
    intro: 'Choose a document, frame it, and download a JPG inside the limits of the NTA NEET (UG) 2026 bulletin.',
    specIds: ['neet-photo', 'neet-signature', 'neet-thumb'],
    question: 'What is the NEET photo and signature size in KB?',
    answer: 'The NEET (UG) 2026 bulletin asks for a JPG photo of 10 KB to 200 KB and a JPG signature of 10 KB to 100 KB. The face must fill 80% of the photo, on a white background.',
    sections: [
      { h2: 'NEET postcard size photo: do you upload it?', paras: ['The 2026 bulletin tells you to keep 4 to 6 printed postcard-size photos (4 × 6 inches) and 6 to 8 passport-size photos with a white background. It lists the passport-size photo for upload, not the postcard photo.', 'Use the same passport-size photo for the form, the attendance sheet, counselling and admission.'] },
      { h2: 'NEET finger and thumb impression size', paras: ['The bulletin gives two different limits for the impressions of both hands: 10 KB to 200 KB in the upload list, and 50 KB to 300 KB in the detailed note. A file between 50 KB and 200 KB meets both, so this tool aims for that range.', 'Unclear impressions are rejected. Press each finger lightly and photograph the paper in bright, even light.'] },
      { h2: 'NEET 2027 form', paras: ['These rules come from the 2026 bulletin. NTA can change them for NEET 2027, so compare them with the 2027 bulletin when it is published.'] },
    ],
    faqs: [
      { q: 'What is the NEET photo size in pixels?', a: 'The 2026 bulletin gives no pixel size. This tool uses 413 × 531 px, a common 35 × 45 mm passport shape.' },
      { q: 'Can the NEET photo be black and white?', a: 'Yes. The 2026 bulletin accepts a photo in colour or in black and white.' },
      { q: 'Can I wear spectacles in the NEET photo?', a: 'Only if you wear them regularly.' },
      { q: 'Can I correct the photo later?', a: 'The 2026 bulletin says there is no correction facility for the photo, signature and impressions, so check them before you submit.' },
      PRIVATE,
    ],
  },
  {
    slug: 'jee-main-photo-signature-resizer', exam: 'JEE Main', navLabel: 'JEE Main photo and signature',
    title: 'JEE Main 2027 Photo and Signature Size and Resizer',
    description: 'JEE Main 2027 photo is 10 to 200 KB and signature is 10 to 100 KB, from the NTA bulletin. Resize both free in your browser with no upload.',
    h1: 'JEE Main 2027 Photo and Signature Resizer',
    intro: 'Make your JEE Main photo and signature fit the 2027 bulletin, without sending them to another website.',
    specIds: ['jee-photo', 'jee-signature'],
    question: 'What is the JEE Main 2027 photo size?',
    answer: 'The JEE (Main) 2027 bulletin asks for a JPG photo of 10 KB to 200 KB and a JPG signature of 10 KB to 100 KB. The photo must be in colour, with 80% face on a white background.',
    sections: [
      { h2: 'Old JEE Main signature sizes', paras: ['Some guides list 4 KB to 30 KB for the signature. The 2027 bulletin says 10 KB to 100 KB, so a 5 KB file that an old guide accepts is now too small.'] },
      { h2: 'How to get 80% face in the frame', paras: ['Zoom until the face, from the chin to the top of the hair, fills most of the height. Keep both ears inside the frame and do not wear a mask. The form also captures a live photo, so have a camera ready.'] },
      { h2: 'Other JEE Main files', paras: ['The Class 10 certificate or marks sheet, and a disability or UDID certificate if you need one, are PDF files of 50 KB to 300 KB. Use the free <a href="/tools/compress-pdf/">PDF compressor</a> if a scan is too large.'] },
    ],
    faqs: [
      { q: 'What is the JEE Main photo size in pixels?', a: 'The 2027 bulletin gives no pixel size. This tool uses 413 × 531 px, a common 35 × 45 mm passport shape.' },
      { q: 'What is the JEE Main signature size in KB?', a: 'Between 10 KB and 100 KB, as a clear JPG or JPEG file.' },
      { q: 'Can I upload a black and white photo for JEE Main?', a: 'No. The 2027 bulletin asks for a colour photo.' },
      PRIVATE,
    ],
  },
  {
    slug: 'ibps-photo-signature-resizer', exam: 'IBPS and SBI', navLabel: 'IBPS and SBI photo, signature, thumb and declaration',
    title: 'IBPS and SBI Photo, Signature, Thumb, Declaration Resizer',
    description: 'Resize all four IBPS and SBI uploads: photo 200 × 230, signature 140 × 60, left thumb 240 × 240 and handwritten declaration 800 × 400 px. Free and private.',
    h1: 'IBPS and SBI Photo, Signature, Thumb and Declaration Resizer',
    intro: 'Bank forms need four separate images. Choose each one below and download it at the right pixels and KB.',
    specIds: ['ibps-photo', 'ibps-signature', 'ibps-thumb', 'ibps-declaration'],
    question: 'What sizes do IBPS and SBI forms need?',
    answer: 'The photo is 200 × 230 px and 20 to 50 KB. The signature is 140 × 60 px and 10 to 20 KB. The left thumb impression is 240 × 240 px and 20 to 50 KB. The handwritten declaration is 800 × 400 px and 50 to 100 KB.',
    sections: [
      { h2: 'Do SBI PO and IBPS PO use the same sizes?', paras: ['Yes, for these four images. We compared the IBPS PO/MT XV guidelines with the <a href="https://ibpsreg.ibps.in/sbipojun26/uploads/loadpdf.php?file=k7m5p+fQ15e7vNTj0NPa2JucmdWyp5rXppSo3aRx&amp;t=1LHArOLA2di0yczXwNDa083LmNWypw%3D%3D" rel="noopener noreferrer" target="_blank">SBI PO 2026 guidelines</a>, and the pixels and KB limits match. Clerk, RRB and SO notices are separate, so check yours.'] },
      { h2: 'Handwritten declaration size and rules', paras: ['Copy the declaration text from your own notice. Write it yourself in English on white paper with black ink. SBI does not accept it in capital letters.', 'Photograph the paper in landscape, so the text fills a frame that is twice as wide as it is high.'] },
      { h2: 'Left thumb impression', paras: ['Use black or blue ink on white paper. If you do not have a left thumb, the IBPS guidelines let you use the right thumb.'] },
      { h2: 'Why the signature file looks small', paras: ['140 × 60 pixels is a very small picture, and it often compresses to less than 10 KB. ' + PADDING] },
    ],
    faqs: [
      { q: 'What is the IBPS photo size in pixels?', a: '200 × 230 pixels is the preferred size, with a file of 20 KB to 50 KB.' },
      { q: 'Can I sign in capital letters?', a: 'No. IBPS and SBI do not accept a signature in capital letters.' },
      { q: 'Is a live photo also needed?', a: 'Yes. The guidelines also ask you to capture a live photo by webcam or mobile phone during registration.' },
      PRIVATE,
    ],
  },
  {
    slug: 'cuet-ugc-net-photo-signature-resizer', exam: 'CUET and UGC NET', navLabel: 'CUET and UGC NET photo and signature',
    title: 'CUET and UGC NET Photo and Signature Size Resizer',
    description: 'CUET UG and UGC NET need a 10 to 200 KB photo and a 10 to 50 KB signature. Resize both free, with sizes checked in the NTA bulletins.',
    h1: 'CUET and UGC NET Photo and Signature Resizer',
    intro: 'Both NTA exams use the same file limits. Choose your exam, frame the image, and download the JPG.',
    specIds: ['cuet-photo', 'cuet-signature', 'ugcnet-photo', 'ugcnet-signature'],
    question: 'What is the CUET and UGC NET photo and signature size?',
    answer: 'Both bulletins ask for a photo of 10 KB to 200 KB and a signature of 10 KB to 50 KB. The face must fill 80% of the photo, with ears visible, on a white background.',
    sections: [
      { h2: 'The signature limit is lower than JEE and NEET', paras: ['CUET UG 2026 and UGC NET December 2026 stop at 50 KB for the signature. JEE Main and NEET allow 100 KB. A signature file made for JEE can therefore fail on a CUET or UGC NET form.'] },
      { h2: 'Colour or black and white?', paras: ['The CUET UG 2026 bulletin asks for a colour photo. The UGC NET December 2026 bulletin accepts colour or black and white.'] },
      { h2: 'Which bulletin did we use?', paras: ['The CUET sizes come from the CUET (UG) 2026 bulletin and the UGC NET sizes from the December 2026 bulletin. CUET PG has its own bulletin, so check it separately.'] },
    ],
    faqs: [
      { q: 'What is the CUET photo width and height?', a: 'The 2026 bulletin gives no width or height. This tool uses 413 × 531 px, a common 35 × 45 mm passport shape.' },
      { q: 'What is the UGC NET signature size?', a: 'Between 10 KB and 50 KB in the December 2026 bulletin.' },
      PRIVATE,
    ],
  },
  {
    slug: 'gate-photo-signature-resizer', exam: 'GATE', navLabel: 'GATE photo and signature',
    title: 'GATE 2027 Photo and Signature Size and Resizer',
    description: 'GATE 2027 photo: 200 × 260 to 530 × 690 px, 5 to 600 KB. Signature: 250 × 80 to 580 × 180 px, 3 to 300 KB. Resize both free in your browser.',
    h1: 'GATE 2027 Photo and Signature Resizer',
    intro: 'Download a photo and signature that meet the pixel, ratio and KB rules on the IIT Madras GATE 2027 site.',
    specIds: ['gate-photo', 'gate-signature'],
    question: 'What are the GATE 2027 photo and signature sizes?',
    answer: 'The photo must be 200 × 260 px to 530 × 690 px and 5 KB to 600 KB. The signature must be 250 × 80 px to 580 × 180 px and 3 KB to 300 KB, with a width 2.75 to 3.75 times its height.',
    sections: [
      { h2: 'The GATE aspect ratio in simple words', paras: ['For the photo, divide the width by the height. The answer must be between 0.66 and 0.89. A 413 × 531 px photo gives 0.78.', 'For the signature, divide the width by the height. The answer must be between 2.75 and 3.75. A 520 × 160 px signature gives 3.25.'] },
      { h2: 'Common reasons for rejection', paras: ['The GATE 2027 site shows these as not acceptable:'], list: ['Sunglasses, a cap, a mask or glare on spectacles.', 'A shadow, other people or objects in the background.', 'A signature in capital letters, or only initials.', 'A digital signature, or ink that is not black or dark blue.', 'A signature that is too small to read.'] },
      { h2: 'How large should the face be?', paras: ['The face must cover 60 to 70% of the cropped photo. This is less than the 80% that NTA exams ask for, so do not reuse a tight NEET or JEE crop.'] },
    ],
    faqs: [
      { q: 'What is the GATE photo size in KB?', a: 'Between 5 KB and 600 KB, as a JPEG or JPG file.' },
      { q: 'Can I sign with a blue pen for GATE?', a: 'Yes, dark blue or black ink is accepted.' },
      { q: 'Will the same photo appear on my scorecard?', a: 'Yes. The GATE 2027 site says the admit card and scorecard use the photo you submit.' },
      PRIVATE,
    ],
  },
  {
    slug: 'pan-card-photo-signature-resizer', exam: 'PAN card', navLabel: 'PAN card photo and signature',
    title: 'PAN Card Photo and Signature Resizer (200 DPI JPG)',
    description: 'Resize a PAN card photo to 3.5 × 2.5 cm and signature to 2 × 4.5 cm at 200 DPI for Protean (NSDL) forms. Free, and nothing is uploaded.',
    h1: 'PAN Card Photo and Signature Resizer',
    intro: 'Make a 200 DPI colour JPG of your photo or signature for the Protean (formerly NSDL) scanned application.',
    specIds: ['pan-photo', 'pan-signature'],
    question: 'What is the PAN card photo and signature size?',
    answer: 'The Protean guidelines ask for colour JPEG files at 200 DPI. The photo is 3.5 × 2.5 cm and at most 20 KB. The signature is 2 × 4.5 cm and at most 10 KB.',
    sections: [
      { h2: 'Is the limit 20 KB or 50 KB?', paras: ['Protean publishes two answers. Its application guidelines say 20 KB for the photo and 10 KB for the signature. A newer <a href="https://www.proteantech.in/articles/pan-card-documents-scanning-uploading-method/" rel="noopener noreferrer" target="_blank">Protean article</a> says 50 KB for both. A file that meets the smaller limit also meets the larger one, so this tool uses the smaller limit.'] },
      { h2: 'What 200 DPI means here', paras: ['DPI links pixels to centimetres. At 200 DPI, 2.5 × 3.5 cm is 197 × 276 pixels. This tool also writes 200 DPI into the JPG file, so a program that reads the file shows the right print size.'] },
      { h2: 'Applying through UTIITSL?', paras: ['UTIITSL runs a separate form. We have not confirmed its sizes in an official document, so follow the numbers on its upload screen and do not rely on this preset.'] },
      { h2: 'Supporting documents', paras: ['Protean asks for identity, address and birth proofs as files of at most 300 KB for each page. Use the free <a href="/tools/compress-pdf/">PDF compressor</a> for a large scan.'] },
    ],
    faqs: [
      { q: 'What is the PAN photo size in pixels?', a: '197 × 276 pixels, which is 2.5 × 3.5 cm at 200 DPI.' },
      { q: 'What is the PAN signature size in pixels?', a: '354 × 157 pixels, which is 4.5 × 2 cm at 200 DPI.' },
      { q: 'Is NSDL the same as Protean?', a: 'Yes. NSDL e-Governance is now called Protean eGov Technologies.' },
      PRIVATE,
    ],
  },
];
