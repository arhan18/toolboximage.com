import { blogTranslations, type BlogTranslation } from './blog-content';
import { blogEnOverrides } from './blog-en-overrides';
import type { LangCode } from '../i18n';

export function getTranslatedSlugs(lang: LangCode): BlogPost[] {
  return posts.filter((p) => blogTranslations[p.slug]);
}

export function getTranslatedTitle(slug: string, lang: LangCode): string {
  return blogTranslations[slug]?.title[lang] || blogTranslations[slug]?.title.en || slug;
}

export function getTranslatedDescription(slug: string, lang: LangCode): string {
  return blogTranslations[slug]?.description[lang] || blogTranslations[slug]?.description.en || '';
}

export function getTranslatedTags(slug: string, lang: LangCode): string[] {
  return blogTranslations[slug]?.tags[lang] || blogTranslations[slug]?.tags.en || [];
}

export function getTranslatedBody(slug: string, lang: LangCode): string {
  return blogEnOverrides[slug] ?? (blogTranslations[slug]?.body[lang] || blogTranslations[slug]?.body.en || '');
}

export function getTranslatedPost(slug: string, lang: LangCode): (BlogPost & { translation: BlogTranslation }) | undefined {
  const post = posts.find((p) => p.slug === slug);
  const translation = blogTranslations[slug];
  if (!post || !translation) return undefined;
  return { ...post, translation };
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: 'guides' | 'tutorials' | 'technology' | 'privacy' | 'general';
  tags: string[];
  readMinutes: number;
  featured?: boolean;
}

export const posts: BlogPost[] = [
  {
    slug: 'why-client-side',
    title: 'Why we built ToolBox Image to run entirely in your browser',
    description:
      'A walkthrough of the architecture behind a privacy-first image toolkit — and why the browser turned out to be the right place for it.',
    date: '2026-06-22',
    author: 'ToolBox Image team',
    category: 'technology',
    tags: ['privacy', 'architecture', 'webassembly', 'client-side'],
    readMinutes: 6,
    featured: true,
  },
  {
    slug: 'image-compression-basics',
    title: 'How image compression actually works (in 5 minutes)',
    description:
      'JPEG, WebP, AVIF — what they do, what they trade off, and how to pick the right encoder for the job.',
    date: '2026-06-15',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['compression', 'jpeg', 'webp', 'avif', 'image-formats'],
    readMinutes: 5,
  },
  {
    slug: 'designing-the-compressor',
    title: 'Designing the Compressor: details that mattered',
    description:
      'Notes from the design process — how we made a tool that feels fast and respectful of your files.',
    date: '2026-06-08',
    author: 'ToolBox Image team',
    category: 'general',
    tags: ['design', 'ux', 'interface'],
    readMinutes: 4,
  },
  {
    slug: 'introducing-toolboximage',
    title: 'Introducing ToolBox Image v1.0',
    description:
      'The Compressor is live. Here is what we are building next and why.',
    date: '2026-06-01',
    author: 'ToolBox Image team',
    category: 'general',
    tags: ['announcement', 'product', 'launch'],
    readMinutes: 3,
  },
  {
    slug: 'choose-image-format',
    title: 'How to choose the right image format for your website',
    description:
      'JPEG, PNG, WebP, AVIF — which one should you use? A practical guide to picking the best format for every image on your site.',
    date: '2026-06-28',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['jpeg', 'png', 'webp', 'avif', 'image-formats', 'optimization'],
    readMinutes: 5,
  },
  {
    slug: 'batch-compression-guide',
    title: 'Batch image compression: save hours with parallel processing',
    description:
      'Stop compressing images one by one. Here is how batch processing with parallel workers can save you hours of manual work.',
    date: '2026-07-01',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['batch', 'compression', 'workflow', 'productivity'],
    readMinutes: 4,
  },
  {
    slug: 'image-size-limits-social-email',
    title: 'Image Size Limits: Discord, WhatsApp, Email',
    description:
      'Every platform has a different file size limit. Here is how to compress your images for Discord, WhatsApp, Instagram, and email so they always go through.',
    date: '2026-07-02',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['social-media', 'email', 'discord', 'whatsapp', 'instagram', 'file-size'],
    readMinutes: 5,
  },
  {
    slug: 'compress-to-exact-file-size',
    title: 'How to Compress an Image to an Exact Size',
    description:
      'Need an image under 100 KB for a form upload, database limit, or platform requirement? Here is how to hit any exact file size with ToolBox Image.',
    date: '2026-07-02',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['compression', 'file-size', 'target-size', 'optimization'],
    readMinutes: 4,
  },
  {
    slug: 'png-vs-webp-vs-avif',
    title: 'PNG vs WebP vs AVIF — which format saves the most space?',
    description:
      'We compare PNG, WebP, and AVIF compression on real images.',
    date: '2026-07-02',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['png', 'webp', 'avif', 'image-formats', 'comparison', 'compression'],
    readMinutes: 5,
    featured: true,
  },
  {
    slug: 'heic-to-jpg-guide',
    title: 'How to Open HEIC Photos on Windows or Android',
    description:
      'Apple devices save photos in HEIC format that Windows and Android can\u2019t open.',
    date: '2026-07-04',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['heic', 'jpg', 'conversion', 'iphone', 'apple'],
    readMinutes: 5,
  },
  {
    slug: 'social-media-image-sizes',
    title: 'The complete guide to social media image sizes in 2026',
    description:
      'Every platform has different dimension requirements. Here is the definitive cheat sheet for Instagram, Facebook, Twitter, LinkedIn, and YouTube image sizes.',
    date: '2026-07-05',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['social-media', 'dimensions', 'instagram', 'facebook', 'linkedin', 'youtube'],
    readMinutes: 6,
  },
  {
    slug: 'image-compression-ecommerce',
    title: 'Image Compression for Online Stores',
    description:
      'Product images are the heaviest assets on any online store. Learn how to compress them effectively for faster page loads, better SEO, and higher conversion rates.',
    date: '2026-07-06',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['ecommerce', 'image-optimization', 'compression', 'product-photos', 'seo'],
    readMinutes: 5,
  },
  {
    slug: 'privacy-first-image-tools',
    title: 'Why privacy-first image tools matter for your data',
    description:
      'Most online image tools upload your files to remote servers.',
    date: '2026-07-07',
    author: 'ToolBox Image team',
    category: 'privacy',
    tags: ['privacy', 'security', 'data-protection', 'client-side', 'browser'],
    readMinutes: 4,
    featured: true,
  },
  {
    slug: 'optimize-images-wordpress',
    title: 'How to optimize images for WordPress without plugins',
    description:
      'Tired of bloated optimization plugins slowing down your WordPress admin? Here is how to compress and serve optimized images without installing anything.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['wordpress', 'image-compression', 'web-performance', 'seo', 'optimization'],
    readMinutes: 5,
  },
  {
    slug: 'remove-exif-data-online',
    title: 'How to Remove EXIF Data and GPS From Photos',
    description:
      'Your photos contain hidden metadata including GPS location, camera model, and timestamp.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'privacy',
    tags: ['exif', 'metadata', 'privacy', 'photo-security', 'client-side'],
    readMinutes: 4,
  },
  {
    slug: 'webp-vs-avif-comparison',
    title: 'WebP vs AVIF: which next-gen format saves more space?',
    description:
      'Both WebP and AVIF promise better compression than JPEG. We put them head-to-head on real images to see which format delivers the smallest files without sacrificing quality.',
    date: '2026-07-10',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['webp', 'avif', 'image-formats', 'web-performance', 'comparison', 'compression'],
    readMinutes: 5,
  },
  {
    slug: 'reduce-image-size-without-losing-quality',
    title: 'How to reduce image file size without losing quality',
    description:
      'Five proven techniques to shrink image file sizes while keeping every pixel sharp.',
    date: '2026-07-11',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['compression', 'optimization', 'file-size', 'quality', 'workflow'],
    readMinutes: 5,
    featured: true,
  },
  {
    slug: 'how-to-convert-avif-to-jpg',
    title: 'How to Convert AVIF to JPG',
    description:
      'Learn how to convert AVIF images to JPG format online for free.',
    date: '2025-03-15',
    author: 'ToolBox Image Team',
    category: 'guides',
    tags: ['AVIF', 'JPG', 'image conversion', 'AVIF to JPG', 'browser tools'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-convert-images-online',
    title: 'How to Convert Images to JPG, PNG, WebP or AVIF',
    description:
      'Learn how to convert images between JPG, PNG, WebP, and AVIF formats without uploading to any server. Complete guide to privacy-first browser-based image conversion.',
    date: '2026-07-12',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['image-converter', 'image-formats', 'webp', 'jpg', 'png', 'avif', 'conversion'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-resize-images-for-social-media',
    title: 'How to Resize Images for Social Media',
    description:
      'Complete guide to social media image sizes for Instagram, Facebook, X/Twitter, LinkedIn, and YouTube.',
    date: '2026-07-13',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['social-media', 'resizer', 'instagram', 'facebook', 'image-dimensions', 'linkedin', 'youtube'],
    readMinutes: 6,
  },
  {
    slug: 'image-to-pdf-guide',
    title: 'How to Convert Images to PDF',
    description:
      'Learn how to convert images to PDF without uploading to any server.',
    date: '2026-07-15',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['image-to-pdf', 'jpg-to-pdf', 'png-to-pdf', 'pdf-converter', 'conversion', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'crop-image-online',
    title: 'How to Crop an Image to Any Aspect Ratio',
    description:
      'Learn how to crop images without uploading to any server. Browser-based image cropper with square, 16:9, 4:5, and custom aspect ratios — free and private.',
    date: '2026-07-14',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['crop-image', 'image-cropper', 'aspect-ratio', 'photo-editing', 'social-media', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'circle-crop-image-online',
    title: 'How to Crop an Image Into a Circle',
    description:
      'Learn how to crop images into perfect circles without uploading to any server.',
    date: '2026-07-05',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['circle-crop', 'crop-circular', 'profile-picture', 'avatar', 'photo-editing', 'privacy'],
    readMinutes: 5,
    featured: true,
  },
  {
    slug: 'how-to-redact-an-image-online',
    title: 'How to Blur Faces and Text in a Screenshot',
    description:
      'Learn how to redact sensitive information in screenshots and photos without uploading to any server.',
    date: '2026-07-16',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['image-redaction', 'blur-image', 'pixelate-image', 'censor-image', 'privacy', 'photo-editing'],
    readMinutes: 6,
    featured: true,
  },
  {
    slug: 'color-picker-from-image-guide',
    title: 'How to Pick a Color From an Image',
    description:
      'Learn how to pick colors from images online for free with our browser-based color picker.',
    date: '2026-07-06',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['color-picker', 'pick-color-from-image', 'hex-color-picker', 'image-color-picker', 'extract-color', 'photo-editing', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-create-favicon-online',
    title: 'How to Create a Favicon From a PNG',
    description:
      'Make a favicon.ico with 16, 32 and 48 pixel sizes from a PNG, add it to your website, and fix an icon that does not update.',
    date: '2026-07-07',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['favicon-generator', 'png-to-ico', 'ico-converter', 'create-favicon-online', 'website-icon', 'favicon-ico'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-rotate-images-online',
    title: 'How to Rotate and Straighten a Photo',
    description:
      'Rotate a photo by 90 or 180 degrees, straighten a tilted horizon, and learn why phone photos appear sideways.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['rotate-image-online', 'flip-image-online', 'photo-rotator', 'flip-photo-horizontally', 'rotate-jpg', 'bulk-rotate-images'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-watermark-images-online',
    title: 'How to Add a Watermark to a Photo',
    description:
      'Add a text watermark to a photo, choose the best position and opacity, and learn what a watermark can and cannot protect.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['add-watermark-to-image-online', 'image-watermark-free', 'watermark-photos-online', 'how-to-watermark-images', 'photo-watermark-tool', 'protect-images-online'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-create-passport-photos-online',
    title: 'How to Make a Passport Photo at Home',
    description:
      'Take and crop a passport photo at home. See the sizes for the US, UK, EU, Canada and Australia, and print a 4 x 6 inch sheet.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['passport-photo-maker-online', 'create-passport-photo-free', 'id-photo-maker', 'passport-photo-size', 'photo-passport-generator', 'visa-photo-online'],
    readMinutes: 7,
  },
  {
    slug: 'how-to-optimize-svg-files-online',
    title: 'How to Reduce SVG File Size',
    description:
      'Make an SVG file smaller without changing the drawing. See which options are safe and which can break an icon.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['svg-optimizer-online', 'compress-svg-online', 'minify-svg-online', 'optimize-svg-file', 'svg-compression-tool', 'reduce-svg-file-size'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-flip-images-online',
    title: 'How to Flip or Mirror a Photo',
    description:
      'Learn how to flip and mirror photos without uploading to any server.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['flip-image-online', 'mirror-image-online', 'flip-photo-horizontally', 'flip-image-vertical', 'photo-editing', 'browser-based', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-remove-background-from-image-online',
    title: 'How to Remove an Image Background Without Uploading',
    description: 'Learn how to remove background from images without uploading to any server.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['remove-background-online', 'ai-background-remover', 'remove-image-background-free', 'background-remover-browser', 'product-photo-editing', 'online-photo-editor', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'free-ilovepdf-alternative-no-uploads',
    title: 'A Free iLovePDF Alternative Without Uploads',
    description:
      'Compare ToolBox Image vs iLovePDF: merge PDFs, split pages, and convert PDFs to JPG/PNG 100% locally in your browser with zero uploads, no file limits, and no paywall.',
    date: '2026-12-14',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['ilovepdf alternative', 'merge pdf', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'free-ilovepdf-pro-features-browser',
    title: 'Merge, Split and Convert PDFs in Your Browser',
    description:
      'Get iLovePDF Pro features free in your browser: batch merge PDFs, extract or split page ranges, and render high-DPI PDF pages to JPG or PNG without subscriptions.',
    date: '2026-12-14',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['ilovepdf pro', 'pdf to image', 'free tools'],
    readMinutes: 4,
  },
  {
    slug: 'merge-split-pdf-offline-browser-guide',
    title: 'How to Merge and Split PDF Files for Free',
    description:
      'Step-by-step guide to merging multiple PDFs, splitting specific page ranges, and converting PDF pages to images directly in your browser with zero server uploads.',
    date: '2026-12-14',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['split pdf', 'merge pdf', 'pdf to jpg'],
    readMinutes: 4,
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllCategories(): string[] {
  const cats = new Set(posts.map((p) => p.category));
  return Array.from(cats).sort();
}

export function getAllTags(): string[] {
  const tags = new Set(posts.flatMap((p) => p.tags));
  return Array.from(tags).sort();
}

export function getPostsByCategory(category: string): BlogPost[] {
  if (category === 'all') return posts;
  return posts.filter((p) => p.category === category);
}

export function getFeaturedPosts(): BlogPost[] {
  return posts.filter((p) => p.featured);
}

const LOCALE_MAP: Record<string, string> = {
  en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE',
  it: 'it-IT', pt: 'pt-PT', ru: 'ru-RU', zh: 'zh-CN',
  ja: 'ja-JP', ko: 'ko-KR', ar: 'ar-SA', hi: 'hi-IN', tr: 'tr-TR',
};

export function formatDate(iso: string, lang?: string): string {
  const d = new Date(iso);
  const locale = (lang && LOCALE_MAP[lang]) || 'en-US';
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
