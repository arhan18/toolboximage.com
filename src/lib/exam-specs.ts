export type ExamSpecId = string;

export interface ExamSpec {
  id: ExamSpecId;
  exam: string;
  label: string;
  kind: 'photo' | 'signature' | 'thumb' | 'declaration';
  widthPx: number;
  heightPx: number;
  /** 0 means the official document gives no minimum. */
  minKB: number;
  maxKB: number;
  /** Print density written into the JPG header. */
  dpi: number;
  sizeNote: string;
  rules: string[];
  note?: string;
  source: { label: string; url: string; checked: string };
}

const CHECKED = '2026-12-23';
const PHOTO_CROP_NOTE =
  'The official document gives no pixel size. This is a 35 × 45 mm passport-style crop at 300 DPI, chosen by us.';

const UPSC = {
  label: 'UPSC: Instructions for uploading photo and signature',
  url: 'https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf',
  checked: '2026-12-19',
};
const SSC = {
  label: 'SSC: Combined Graduate Level Examination 2026 notice (21 May 2026)',
  url: 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2025.pdf',
  checked: CHECKED,
};
const NEET = {
  label: 'NTA: NEET (UG) 2026 Information Bulletin, PDF pages 21 and 22',
  url: 'https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/02/202602081576322299.pdf',
  checked: CHECKED,
};
const JEE = {
  label: 'NTA: JEE (Main) 2027 Information Bulletin',
  url: 'https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf',
  checked: CHECKED,
};
const CUET = {
  label: 'NTA: CUET (UG) 2026 Information Bulletin',
  url: 'https://cdnbbsr.s3waas.gov.in/s3d1a21da7bca4abff8b0b61b87597de73/uploads/2026/01/202601031633478370.pdf',
  checked: CHECKED,
};
const UGCNET = {
  label: 'NTA: UGC NET December 2026 Information Bulletin',
  url: 'https://cdnbbsr.s3waas.gov.in/s301eee509ee2f68dc6014898c309e86bf/uploads/2026/10/202610081852912625.pdf',
  checked: CHECKED,
};
const IBPS = {
  label: 'IBPS: CRP PO/MT XV guidelines for scanning and upload of documents (2025)',
  url: 'https://ibpsreg.ibps.in/crppoxvjun25/uploads/loadpdf.php?file=k7m5p+fQ15erzNvj0OHb1N7UnJp9sc%2FKYaao1bWrpok%3D&t=1LHArOLA2di0yczXwNDa083LmNWypw%3D%3D',
  checked: CHECKED,
};
const GATE = {
  label: 'IIT Madras: GATE 2027 photograph and signature',
  url: 'https://gate2027.iitm.ac.in/photograph_and_signature',
  checked: CHECKED,
};
const PAN = {
  label: 'Protean: guidelines for the PAN new application (scanned documents)',
  url: 'https://tin.tin.proteantech.in/pan/form49Adsc.html',
  checked: CHECKED,
};

const photo = { kind: 'photo' as const, widthPx: 413, heightPx: 531, dpi: 300, sizeNote: PHOTO_CROP_NOTE };
const signature = {
  kind: 'signature' as const,
  widthPx: 600,
  heightPx: 200,
  dpi: 300,
  sizeNote: 'The official document gives no pixel size for the signature. We chose 600 × 200 px, a wide shape that fits one signature.',
};

export const EXAM_SPECS: ExamSpec[] = [
  {
    ...photo, id: 'upsc-photo', exam: 'UPSC', label: 'UPSC photo', minKB: 20, maxKB: 200,
    rules: [
      'JPG, 20 KB to 200 KB.',
      'Plain white background.',
      'Face covers at least three quarters of the photo, with both ears visible.',
      'Look straight at the camera with eyes open and a natural expression.',
      'A live photo is also captured during the application.',
    ],
    source: UPSC,
  },
  {
    id: 'upsc-signature', exam: 'UPSC', label: 'UPSC signature (three times)', kind: 'signature', widthPx: 450, heightPx: 450, minKB: 20, maxKB: 100, dpi: 300,
    sizeNote: 'UPSC lists image dimensions as "350 - 500 pixels" and does not say if that is width or height. 450 × 450 px sits inside that range on both sides.',
    rules: [
      'JPG, 20 KB to 100 KB.',
      'Sign three times, one below the other, in one image.',
      'Plain white paper with black ink, no lines or colours.',
      'Clear, sharp and upright, with exactly three signatures.',
    ],
    source: UPSC,
  },
  {
    id: 'ssc-signature', exam: 'SSC', label: 'SSC signature', kind: 'signature', widthPx: 709, heightPx: 236, minKB: 10, maxKB: 20, dpi: 300,
    sizeNote: '709 × 236 px is 6.0 × 2.0 cm at 300 DPI. The notice gives the size in centimetres only, so the 300 DPI is our choice.',
    rules: [
      'JPEG or JPG, 10 KB to 20 KB.',
      'About 6.0 cm wide by 2.0 cm high.',
      'Applications with blurred or miniature signatures are rejected.',
    ],
    note: 'The same notice also says 4.0 × 2.0 cm in Annexure IV, Part II. We use 6.0 × 2.0 cm because paragraph 9.6 and the main instructions both state it. Check the upload screen before you submit. SSC captures the photo live, so there is no photo file to upload.',
    source: SSC,
  },
  {
    ...photo, id: 'neet-photo', exam: 'NEET UG', label: 'NEET photo', minKB: 10, maxKB: 200,
    rules: [
      'JPG or JPEG, 10 KB to 200 KB.',
      'Recent passport-size photo, colour or black and white, on a white background.',
      'The face fills 80% of the image, with ears visible and no mask.',
      'Spectacles are allowed only if you wear them regularly.',
    ],
    source: NEET,
  },
  { ...signature, id: 'neet-signature', exam: 'NEET UG', label: 'NEET signature', minKB: 10, maxKB: 100, rules: ['JPG or JPEG, 10 KB to 100 KB.'], source: NEET },
  {
    id: 'neet-thumb', exam: 'NEET UG', label: 'NEET finger and thumb impressions', kind: 'thumb', widthPx: 1200, heightPx: 800, minKB: 50, maxKB: 200, dpi: 300,
    sizeNote: 'The bulletin gives no pixel size. We chose 1200 × 800 px so the ridges of all fingers stay clear.',
    rules: [
      'JPG or JPEG, with the impressions of the left and right hand fingers and thumbs.',
      'Unclear impressions are rejected.',
    ],
    note: 'The bulletin gives two size limits: 10 KB to 200 KB on PDF page 21, and 50 KB to 300 KB on PDF page 22. This tool targets 50 KB to 200 KB, which meets both.',
    source: NEET,
  },
  {
    ...photo, id: 'jee-photo', exam: 'JEE Main', label: 'JEE Main photo', minKB: 10, maxKB: 200,
    rules: ['JPG or JPEG, 10 KB to 200 KB.', 'Recent passport-size colour photo on a white background.', 'The face fills 80% of the image, with ears visible and no mask.'],
    source: JEE,
  },
  { ...signature, id: 'jee-signature', exam: 'JEE Main', label: 'JEE Main signature', minKB: 10, maxKB: 100, rules: ['JPG or JPEG, 10 KB to 100 KB, clearly legible.'], source: JEE },
  {
    ...photo, id: 'cuet-photo', exam: 'CUET UG', label: 'CUET photo', minKB: 10, maxKB: 200,
    rules: ['JPG or JPEG, 10 KB to 200 KB.', 'Recent passport-size colour photo on a white background.', 'The face fills 80% of the image, with ears visible and no mask.'],
    source: CUET,
  },
  { ...signature, id: 'cuet-signature', exam: 'CUET UG', label: 'CUET signature', minKB: 10, maxKB: 50, rules: ['JPG or JPEG, 10 KB to 50 KB, clearly legible.'], source: CUET },
  {
    ...photo, id: 'ugcnet-photo', exam: 'UGC NET', label: 'UGC NET photo', minKB: 10, maxKB: 200,
    rules: ['10 KB to 200 KB.', 'Recent photo, colour or black and white, on a white background.', 'The face fills 80% of the image, with ears visible and no mask.'],
    source: UGCNET,
  },
  { ...signature, id: 'ugcnet-signature', exam: 'UGC NET', label: 'UGC NET signature', minKB: 10, maxKB: 50, rules: ['10 KB to 50 KB.'], source: UGCNET },
  {
    id: 'ibps-photo', exam: 'IBPS and SBI', label: 'IBPS / SBI photo', kind: 'photo', widthPx: 200, heightPx: 230, minKB: 20, maxKB: 50, dpi: 200,
    sizeNote: '200 × 230 px is the size the guidelines call preferred.',
    rules: ['JPG or JPEG, 20 KB to 50 KB.', 'Recent passport-style colour photo on a light, preferably white, background.', 'No caps, hats or dark glasses. Religious headwear must not cover the face.'],
    source: IBPS,
  },
  {
    id: 'ibps-signature', exam: 'IBPS and SBI', label: 'IBPS / SBI signature', kind: 'signature', widthPx: 140, heightPx: 60, minKB: 10, maxKB: 20, dpi: 200,
    sizeNote: '140 × 60 px is the size the guidelines call preferred.',
    rules: ['JPG or JPEG, 10 KB to 20 KB.', 'White paper and black ink.', 'A signature in capital letters is not accepted.'],
    source: IBPS,
  },
  {
    id: 'ibps-thumb', exam: 'IBPS and SBI', label: 'Left thumb impression', kind: 'thumb', widthPx: 240, heightPx: 240, minKB: 20, maxKB: 50, dpi: 200,
    sizeNote: '240 × 240 px is 3 × 3 cm at 200 DPI, as the guidelines state.',
    rules: ['JPG or JPEG, 20 KB to 50 KB.', 'White paper with black or blue ink.'],
    source: IBPS,
  },
  {
    id: 'ibps-declaration', exam: 'IBPS and SBI', label: 'Handwritten declaration', kind: 'declaration', widthPx: 800, heightPx: 400, minKB: 50, maxKB: 100, dpi: 200,
    sizeNote: '800 × 400 px is 10 × 5 cm at 200 DPI, as the guidelines state.',
    rules: ['JPG or JPEG, 50 KB to 100 KB.', 'Written by you, in English, on white paper with black ink.', 'SBI does not accept a declaration in capital letters.'],
    source: IBPS,
  },
  {
    id: 'gate-photo', exam: 'GATE', label: 'GATE photo', kind: 'photo', widthPx: 413, heightPx: 531, minKB: 5, maxKB: 600, dpi: 300,
    sizeNote: 'GATE accepts 200 × 260 px to 530 × 690 px. 413 × 531 px is 3.5 × 4.5 cm at 300 DPI and sits inside that range.',
    rules: ['JPEG or JPG, 5 KB to 600 KB.', 'Width divided by height must be between 0.66 and 0.89.', 'The face covers 60 to 70% of the image, on a plain white background.', 'No glare on spectacles.'],
    source: GATE,
  },
  {
    id: 'gate-signature', exam: 'GATE', label: 'GATE signature', kind: 'signature', widthPx: 520, heightPx: 160, minKB: 3, maxKB: 300, dpi: 300,
    sizeNote: 'GATE accepts 250 × 80 px to 580 × 180 px, with a width 2.75 to 3.75 times the height. 520 × 160 px is 3.25 times.',
    rules: ['JPEG or JPG, 3 KB to 300 KB.', 'Black or dark blue ink only.', 'The signature covers 70 to 80% of the image.', 'No capitals, initials or digital signatures.'],
    source: GATE,
  },
  {
    id: 'pan-photo', exam: 'PAN card', label: 'PAN photo', kind: 'photo', widthPx: 197, heightPx: 276, minKB: 0, maxKB: 20, dpi: 200,
    sizeNote: '197 × 276 px is 2.5 cm wide by 3.5 cm high at 200 DPI.',
    rules: ['Colour JPEG at 200 DPI.', 'At most 20 KB.', '3.5 × 2.5 cm.'],
    note: 'A newer Protean article allows 50 KB. This tool uses the stricter 20 KB limit, which meets both.',
    source: PAN,
  },
  {
    id: 'pan-signature', exam: 'PAN card', label: 'PAN signature', kind: 'signature', widthPx: 354, heightPx: 157, minKB: 0, maxKB: 10, dpi: 200,
    sizeNote: '354 × 157 px is 4.5 cm wide by 2 cm high at 200 DPI.',
    rules: ['Colour JPEG at 200 DPI.', 'At most 10 KB.', '2 × 4.5 cm.'],
    note: 'A newer Protean article allows 50 KB. This tool uses the stricter 10 KB limit, which meets both.',
    source: PAN,
  },
];

export function getSpec(id: string): ExamSpec | undefined {
  return EXAM_SPECS.find((s) => s.id === id);
}

export function kbText(spec: ExamSpec): string {
  return spec.minKB > 0 ? `${spec.minKB} KB to ${spec.maxKB} KB` : `up to ${spec.maxKB} KB`;
}

/** Strictest reading of "KB": at least minKB*1024 bytes and at most maxKB*1000 bytes. */
export function byteRange(spec: ExamSpec): { minBytes: number; maxBytes: number } {
  return { minBytes: spec.minKB * 1024, maxBytes: spec.maxKB * 1000 };
}
