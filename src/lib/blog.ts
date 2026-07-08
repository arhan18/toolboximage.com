import { blogTranslations, type BlogTranslation } from './blog-content';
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
  return blogTranslations[slug]?.body[lang] || blogTranslations[slug]?.body.en || '';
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
    title: 'Image size limits for Discord, WhatsApp, Instagram, and email — how to stay under them',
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
    title: 'How to compress an image to exactly 100 KB (or any target size)',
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
      'We compare PNG, WebP, and AVIF compression on real images — photographs, screenshots, logos, and graphics — to see which format wins for file size, quality, and compatibility.',
    date: '2026-07-02',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['png', 'webp', 'avif', 'image-formats', 'comparison', 'compression'],
    readMinutes: 5,
    featured: true,
  },
  {
    slug: 'heic-to-jpg-guide',
    title: 'How to convert HEIC photos to JPG on any device',
    description:
      'Apple devices save photos in HEIC format, but not every platform supports it. Here is how to convert HEIC to JPG on Windows, Mac, iPhone, and online — all for free.',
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
    title: 'Image compression for e-commerce: speed up your store without losing quality',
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
      'Most online image tools upload your files to remote servers. Here is why browser-based processing is safer, and how ToolBox Image keeps your images entirely on your device.',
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
      'Tired of bloated optimization plugins slowing down your WordPress admin? Here is how to compress and serve optimized images without installing anything — straight from your browser.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['wordpress', 'image-compression', 'web-performance', 'seo', 'optimization'],
    readMinutes: 5,
  },
  {
    slug: 'remove-exif-data-online',
    title: 'Remove hidden EXIF data from photos before sharing online',
    description:
      'Your photos contain hidden metadata — location, camera model, timestamp. Here is how to strip EXIF data from images before sharing them online, protecting your privacy.',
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
      'Five proven techniques to shrink image file sizes while keeping every pixel sharp. From format selection to smart resizing — get the smallest files with zero visible loss.',
    date: '2026-07-11',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['compression', 'optimization', 'file-size', 'quality', 'workflow'],
    readMinutes: 5,
    featured: true,
  },
  {
    slug: 'how-to-convert-avif-to-jpg',
    title: 'How to Convert AVIF to JPG Online — Free Browser-Based AVIF Converter',
    description:
      'Learn how to convert AVIF images to JPG format online for free. Our browser-based AVIF to JPG converter works instantly with no uploads, no sign-up, and no file size limits.',
    date: '2025-03-15',
    author: 'ToolBox Image Team',
    category: 'guides',
    tags: ['AVIF', 'JPG', 'image conversion', 'AVIF to JPG', 'browser tools'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-convert-images-online',
    title: 'How to Convert Images Online Free — Convert JPG, PNG, WebP & AVIF',
    description:
      'Learn how to convert images between JPG, PNG, WebP, and AVIF formats for free online. No uploads needed — everything runs in your browser.',
    date: '2026-07-12',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['image-converter', 'image-formats', 'webp', 'jpg', 'png', 'avif', 'conversion'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-resize-images-for-social-media',
    title: 'How to Resize Images for Social Media in 2026 — Complete Size Guide',
    description:
      'A complete guide to social media image sizes for Instagram, Facebook, X/Twitter, LinkedIn, and YouTube in 2026. Free online resizer included.',
    date: '2026-07-13',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['social-media', 'resizer', 'instagram', 'facebook', 'image-dimensions', 'linkedin', 'youtube'],
    readMinutes: 6,
  },
  {
    slug: 'image-to-pdf-guide',
    title: 'How to Convert Images to PDF Online Free — JPG, PNG, WebP to PDF',
    description:
      'Learn how to convert images to PDF online for free. Combine JPG, PNG, WebP, and more into a single PDF — all processed locally in your browser with no uploads.',
    date: '2026-07-15',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['image-to-pdf', 'jpg-to-pdf', 'png-to-pdf', 'pdf-converter', 'conversion', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'crop-image-online',
    title: 'How to Crop Images Online — The Complete Guide to Free Image Cropping',
    description:
      'Learn how to crop images online for free with our browser-based image cropper. Square, 16:9, 4:5, and custom aspect ratios — all processed locally in your browser.',
    date: '2026-07-14',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['crop-image', 'image-cropper', 'aspect-ratio', 'photo-editing', 'social-media', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'circle-crop-image-online',
    title: 'How to Crop an Image Into a Circle Online — Circular Avatar Guide',
    description:
      'Learn how to crop an image into a perfect circle online with our free browser-based circle crop tool. Circular avatars, profile pictures, and round thumbnails — no uploads, no sign-up.',
    date: '2026-07-05',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['circle-crop', 'crop-circular', 'profile-picture', 'avatar', 'photo-editing', 'privacy'],
    readMinutes: 5,
    featured: true,
  },
  {
    slug: 'how-to-redact-an-image-online',
    title: 'How to Redact an Image Online — Blur, Pixelate & Blackout Sensitive Information',
    description:
      'Learn how to redact images online for free. Blur faces, pixelate license plates, black out text — all processed locally in your browser with no uploads.',
    date: '2026-07-16',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['image-redaction', 'blur-image', 'pixelate-image', 'censor-image', 'privacy', 'photo-editing'],
    readMinutes: 6,
    featured: true,
  },
  {
    slug: 'how-to-sharpen-images-online',
    title: 'How to Sharpen Images Online Free — Fix Blurry Photos in Your Browser',
    description:
      'Learn how to sharpen blurry images online for free with our browser-based image sharpener. No uploads, no sign-up, no watermarks — just a simple strength slider and instant preview.',
    date: '2026-07-06',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['image-sharpen', 'sharpen-image', 'fix-blurry-photos', 'photo-editing', 'privacy', 'browser-based'],
    readMinutes: 5,
  },
  {
    slug: 'dominant-color-extractor-guide',
    title: 'How to Extract Dominant Colors from an Image Online Free — Color Palette Guide',
    description:
      'Learn how to extract dominant colors from images online for free with our browser-based color palette extractor. Get HEX codes, RGB values, and percentage coverage — no uploads, no sign-up.',
    date: '2026-07-06',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['dominant-color', 'color-palette', 'extract-colors', 'color-extractor', 'image-analysis', 'photo-editing', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'color-picker-from-image-guide',
    title: 'How to Pick Colors from an Image Online Free — Color Picker Guide 2026',
    description:
      'Learn how to pick colors from images online for free with our browser-based color picker. Extract HEX, RGB, and HSL values from any image — no uploads, no sign-up, instant results.',
    date: '2026-07-06',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['color-picker', 'pick-color-from-image', 'hex-color-picker', 'image-color-picker', 'extract-color', 'photo-editing', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-denoise-images-online',
    title: 'How to Remove Noise from Images Online Free — Guide to Denoising Photos',
    description:
      'Learn how to remove noise from images online for free with this browser-based image denoiser guide. Median filter for salt-and-pepper noise, Gaussian blur for grain — no uploads, no sign-up.',
    date: '2026-07-06',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['image-denoise', 'remove-noise-from-image', 'fix-grainy-photos', 'photo-noise-reduction', 'median-filter', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-create-favicon-online',
    title: 'How to Create a Favicon: Free Online PNG to ICO Converter Guide',
    description:
      'Learn how to create a favicon for your website using a free online ICO converter. Convert PNG, JPG, and WebP images to favicon.ico with multiple sizes — no uploads, no sign-up, no software needed.',
    date: '2026-07-07',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['favicon-generator', 'png-to-ico', 'ico-converter', 'create-favicon-online', 'website-icon', 'favicon-ico'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-rename-multiple-images-at-once',
    title: 'How to Rename Multiple Images at Once: Free Online Batch Image Renamer Guide',
    description:
      'Learn how to rename multiple images at once using a free online batch image renamer. Add prefixes, suffixes, sequential numbering, find & replace — no software install, no uploads, no sign-up.',
    date: '2026-07-07',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['batch-image-renamer-online', 'rename-multiple-images-at-once', 'bulk-image-renamer', 'batch-rename-photos', 'seo', 'wordpress', 'image-seo', 'rename-multiple-files', 'image-renamer'],
    readMinutes: 7,
  },
  {
    slug: 'how-to-rotate-images-online',
    title: 'How to Rotate Images Online: Free Photo Rotator & Flipper Guide',
    description:
      'Learn how to rotate images online for free. Flip photos horizontally or vertically, rotate by 90°/180°/custom angle — no uploads, no sign-up, no software needed.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['rotate-image-online', 'flip-image-online', 'photo-rotator', 'flip-photo-horizontally', 'rotate-jpg', 'bulk-rotate-images'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-watermark-images-online',
    title: 'How to Watermark Images Online: Free Photo Watermark Guide',
    description:
      'Learn how to add a watermark to images online for free. Protect your photos with text or image watermarks — no uploads, no sign-up, no software needed.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['add-watermark-to-image-online', 'image-watermark-free', 'watermark-photos-online', 'how-to-watermark-images', 'photo-watermark-tool', 'protect-images-online'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-create-passport-photos-online',
    title: 'How to Create Passport Photos Online: Free ID Photo Maker Guide',
    description:
      'Learn how to create passport photos online for free. Generate ID photos in correct sizes for US, UK, India, and more — no uploads, no sign-up, no software needed.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['passport-photo-maker-online', 'create-passport-photo-free', 'id-photo-maker', 'passport-photo-size', 'photo-passport-generator', 'visa-photo-online'],
    readMinutes: 7,
  },
  {
    slug: 'how-to-resize-signature-for-email',
    title: 'How to Resize a Signature for Email: Free Email Signature Resizer Guide',
    description:
      'Learn how to resize a signature image for email. Create perfectly sized email signatures for Gmail, Outlook, and more — no uploads, no sign-up, no software.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['email-signature-resizer', 'resize-signature-for-email', 'signature-size-email', 'create-email-signature-online', 'signature-image-resizer', 'gmail-signature-size'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-optimize-svg-files-online',
    title: 'How to Optimize SVG Files Online: Free SVG Compressor & Minifier Guide',
    description:
      'Learn how to optimize SVG files online for free. Compress and minify SVG files for faster website loading — no uploads, no sign-up, no software needed.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['svg-optimizer-online', 'compress-svg-online', 'minify-svg-online', 'optimize-svg-file', 'svg-compression-tool', 'reduce-svg-file-size'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-flip-images-online',
    title: 'How to Flip Images Online Free — Mirror Photos Horizontally or Vertically',
    description:
      'Learn how to flip images online for free with our browser-based image flipper. Mirror selfies, create reflection effects, and fix photo orientation — no uploads, no sign-up, no software needed.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['flip-image-online', 'mirror-image-online', 'flip-photo-horizontally', 'flip-image-vertical', 'photo-editing', 'browser-based', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-adjust-brightness-contrast-online',
    title: 'How to Adjust Image Brightness and Contrast Online — Color Correction Guide',
    description: 'Learn how to adjust image brightness and contrast online for free with our browser-based color correction tool. Fix dark, washed-out, or overexposed photos in your browser — no uploads, no sign-up.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['brightness-contrast', 'color-correction', 'adjust-image-brightness', 'image-editing', 'photo-retouching', 'online-photo-editor', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-blur-image-online-free',
    title: 'How to Blur Image Online Free — Privacy Guide for Screenshots and Photos',
    description: 'Learn how to blur images online for free to protect your privacy. Blur faces, license plates, and sensitive information in screenshots and photos — no uploads, no sign-up, all browser-based.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['blur-image-online', 'blur-photo-free', 'privacy-tools', 'screenshot-redaction', 'image-blur', 'online-photo-editor', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-remove-background-from-image-online',
    title: 'How to Remove Background from Image Without Uploading to Server — Private AI Background Remover Guide',
    description: 'Learn how to remove background from images without uploading to any server. Our browser-based private AI background remover works entirely on your device — no server processing, no sign-up, no data leaves your computer.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['remove-background-online', 'ai-background-remover', 'remove-image-background-free', 'background-remover-browser', 'product-photo-editing', 'online-photo-editor', 'privacy'],
    readMinutes: 6,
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
