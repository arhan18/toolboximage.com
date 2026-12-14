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
    title: 'How to Open Apple HEIC Photos on Windows or Android — Convert HEIC to JPG Without Uploading',
    description:
      'Apple devices save photos in HEIC format that Windows and Android can\u2019t open. Learn how to convert HEIC to JPG without uploading to any server — free browser-based guide for any device.',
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
    title: 'Remove Hidden EXIF Data and GPS Location from Photos Without Uploading — Browser-Based Privacy Guide',
    description:
      'Your photos contain hidden metadata including GPS location, camera model, and timestamp. Learn how to strip EXIF data without uploading to any server — protect your privacy with browser-based tools.',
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
    title: 'Convert Images to JPG, PNG, WebP & AVIF Without Uploading — Free Browser Image Converter Guide',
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
    title: 'How to Resize Images for Social Media Without Uploading — Free Browser-Based Photo Resizer Guide 2026',
    description:
      'Complete guide to social media image sizes for Instagram, Facebook, X/Twitter, LinkedIn, and YouTube. Resize photos in your browser without uploading — free and private.',
    date: '2026-07-13',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['social-media', 'resizer', 'instagram', 'facebook', 'image-dimensions', 'linkedin', 'youtube'],
    readMinutes: 6,
  },
  {
    slug: 'image-to-pdf-guide',
    title: 'How to Convert Images to PDF Without Uploading — Free Browser-Based JPG, PNG, WebP to PDF Guide',
    description:
      'Learn how to convert images to PDF without uploading to any server. Combine multiple JPG, PNG, WebP files into a single PDF — free browser-based tool with custom page size and orientation.',
    date: '2026-07-15',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['image-to-pdf', 'jpg-to-pdf', 'png-to-pdf', 'pdf-converter', 'conversion', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'crop-image-online',
    title: 'How to Crop Images Without Uploading — Free Browser-Based Image Cropper Guide with Aspect Ratios',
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
    title: 'How to Crop an Image Into a Circle Without Uploading — Free Browser-Based Circular Avatar Guide',
    description:
      'Learn how to crop images into perfect circles without uploading to any server. Create circular avatars, round profile pictures, and circular thumbnails — all processing stays in your browser.',
    date: '2026-07-05',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['circle-crop', 'crop-circular', 'profile-picture', 'avatar', 'photo-editing', 'privacy'],
    readMinutes: 5,
    featured: true,
  },
  {
    slug: 'how-to-redact-an-image-online',
    title: 'How to Blur Faces and Pixelate Text in Screenshots Without Uploading — Browser-Based Image Redaction Guide',
    description:
      'Learn how to redact sensitive information in screenshots and photos without uploading to any server. Blur faces, pixelate license plates, black out text — free and private browser tool.',
    date: '2026-07-16',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['image-redaction', 'blur-image', 'pixelate-image', 'censor-image', 'privacy', 'photo-editing'],
    readMinutes: 6,
    featured: true,
  },
  {
    slug: 'how-to-sharpen-images-online',
    title: 'Fix Blurry Photos Without Uploading — Free Browser-Based Image Sharpening Guide',
    description:
      'Learn how to fix blurry photos without uploading to any server. Free browser-based image sharpening with adjustable strength slider — private and instant.',
    date: '2026-07-06',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['image-sharpen', 'sharpen-image', 'fix-blurry-photos', 'photo-editing', 'privacy', 'browser-based'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-create-memes-online',
    title: 'How to Create Memes Online Free — No Sign-Up, No Watermark Meme Maker Guide',
    description:
      'Learn how to create memes online for free with no sign-up required. Our guide covers classic meme formatting, text styling, and tips for making viral memes — all in your browser without uploading to any server.',
    date: '2026-07-10',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['meme-generator', 'create-meme', 'meme-maker', 'free-meme-generator', 'no-sign-up', 'privacy', 'browser-based'],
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
    title: 'Fix Grainy Photos Without Uploading — Free Browser-Based Image Denoising Guide with Median Filter',
    description:
      'Learn how to fix grainy photos without uploading to any server. Free browser-based image denoiser guide with median filter for salt-and-pepper noise and Gaussian blur for high-ISO grain.',
    date: '2026-07-06',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['image-denoise', 'remove-noise-from-image', 'fix-grainy-photos', 'photo-noise-reduction', 'median-filter', 'privacy'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-create-favicon-online',
    title: 'How to Create a Website Favicon Without Uploading — Free Browser-Based PNG to ICO Converter Guide',
    description:
      'Learn how to create a website favicon without uploading to any server. Free browser-based PNG to ICO converter with multi-size output (16×16 to 256×256) — private and instant.',
    date: '2026-07-07',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['favicon-generator', 'png-to-ico', 'ico-converter', 'create-favicon-online', 'website-icon', 'favicon-ico'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-rename-multiple-images-at-once',
    title: 'Rename Multiple Photos at Once Without Uploading — Free Browser-Based Batch Image Renamer for SEO Guide',
    description:
      'Learn how to rename multiple images at once without uploading to any server. Free browser-based batch image renamer with prefix, suffix, sequential numbering, and find & replace for SEO-friendly filenames.',
    date: '2026-07-07',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['batch-image-renamer-online', 'rename-multiple-images-at-once', 'bulk-image-renamer', 'batch-rename-photos', 'seo', 'wordpress', 'image-seo', 'rename-multiple-files', 'image-renamer'],
    readMinutes: 7,
  },
  {
    slug: 'how-to-rotate-images-online',
    title: 'How to Rotate and Flip Photos Without Uploading — Free Browser-Based Image Rotator Guide',
    description:
      'Learn how to rotate and flip photos without uploading to any server. Free browser-based image rotator with 90°/180°/custom angle and horizontal/vertical flip — private and unlimited.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['rotate-image-online', 'flip-image-online', 'photo-rotator', 'flip-photo-horizontally', 'rotate-jpg', 'bulk-rotate-images'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-watermark-images-online',
    title: 'How to Add Watermark to Photos Without Uploading — Free Browser-Based Image Watermark Guide',
    description:
      'Learn how to add text watermarks to photos without uploading to any server. Free browser-based image watermark tool with custom opacity, font, and position — protect your images privately.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['add-watermark-to-image-online', 'image-watermark-free', 'watermark-photos-online', 'how-to-watermark-images', 'photo-watermark-tool', 'protect-images-online'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-create-passport-photos-online',
    title: 'How to Create Passport Photos for US, UK, and India Without Uploading — Free Browser-Based ID Photo Maker Guide',
    description:
      'Learn how to create passport photos for US, UK, India, and EU without uploading to any server. Free browser-based ID photo maker with correct government dimensions and print-ready layouts.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['passport-photo-maker-online', 'create-passport-photo-free', 'id-photo-maker', 'passport-photo-size', 'photo-passport-generator', 'visa-photo-online'],
    readMinutes: 7,
  },
  {
    slug: 'how-to-resize-signature-for-email',
    title: 'How to Resize Email Signature for Gmail and Outlook Without Uploading — Free Browser-Based Signature Resizer Guide',
    description:
      'Learn how to resize your email signature for Gmail and Outlook without uploading to any server. Free browser-based signature resizer with preset dimensions and transparent background.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['email-signature-resizer', 'resize-signature-for-email', 'signature-size-email', 'create-email-signature-online', 'signature-image-resizer', 'gmail-signature-size'],
    readMinutes: 5,
  },
  {
    slug: 'how-to-optimize-svg-files-online',
    title: 'How to Reduce SVG File Size Without Uploading — Free Browser-Based SVG Optimizer & Minifier Guide',
    description:
      'Learn how to reduce SVG file size without uploading to any server. Free browser-based SVG optimizer to remove metadata, editor data, and redundant code — private and instant.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['svg-optimizer-online', 'compress-svg-online', 'minify-svg-online', 'optimize-svg-file', 'svg-compression-tool', 'reduce-svg-file-size'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-flip-images-online',
    title: 'How to Mirror Selfies and Flip Photos Without Uploading — Free Browser-Based Image Flipper Guide',
    description:
      'Learn how to flip and mirror photos without uploading to any server. Free browser-based image flipper for horizontal and vertical mirror effects — private, instant, and unlimited.',
    date: '2026-07-08',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['flip-image-online', 'mirror-image-online', 'flip-photo-horizontally', 'flip-image-vertical', 'photo-editing', 'browser-based', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-adjust-brightness-contrast-online',
    title: 'Fix Dark or Washed-Out Photos Without Uploading — Free Browser-Based Color Correction Guide',
    description: 'Learn how to fix dark, washed-out, or overexposed photos without uploading to any server. Free browser-based color correction tool with brightness, contrast, saturation, and exposure controls.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['brightness-contrast', 'color-correction', 'adjust-image-brightness', 'image-editing', 'photo-retouching', 'online-photo-editor', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-blur-image-online-free',
    title: 'How to Blur Faces and Private Information in Photos Without Uploading — Free Browser-Based Privacy Blur Guide',
    description: 'Learn how to blur sensitive information in photos and screenshots without uploading to any server. Free browser-based privacy blur tool for faces, license plates, and personal data — all processing stays on your device.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['blur-image-online', 'blur-photo-free', 'privacy-tools', 'screenshot-redaction', 'image-blur', 'online-photo-editor', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-remove-background-from-image-online',
    title: 'How to Remove Background from Image Without Uploading — No Upload Background Remover Guide: Private On-Device AI',
    description: 'Learn how to remove background from images without uploading to any server. Our browser-based private AI background remover works entirely on your device — no server processing, no sign-up, no data leaves your computer.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'tutorials',
    tags: ['remove-background-online', 'ai-background-remover', 'remove-image-background-free', 'background-remover-browser', 'product-photo-editing', 'online-photo-editor', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-apply-art-filters-to-photos',
    title: 'How to Apply Artistic Filters to Photos Online Free — Turn Images into Art',
    description: 'Learn how to apply artistic filters to your photos online for free. Transform images into oil paintings, pencil sketches, watercolors, and more — all in your browser, no uploads, no sign-up.',
    date: '2026-07-09',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['art-filter', 'photo-to-painting', 'pencil-sketch-online', 'oil-painting-effect', 'watercolor-filter', 'pop-art-filter', 'image-art-effects', 'photo-editing', 'privacy'],
    readMinutes: 6,
  },
  {
    slug: 'how-to-generate-ai-images-online',
    title: 'How to Generate AI Images Online Free — Text to Image Guide',
    description: 'Learn how to generate stunning AI images from text descriptions for free. A complete guide to text-to-image generation with tips for better prompts, model selection, and commercial use.',
    date: '2026-07-10',
    author: 'ToolBox Image Team',
    category: 'tutorials',
    tags: ['text-to-image', 'ai-image-generation', 'free-ai-tools', 'flux-model', 'prompt-engineering'],
    readMinutes: 6,
    featured: true,
  },
  {
    slug: 'aspect-ratio-calculator-guide',
    title: 'How to Calculate Aspect Ratio of an Image — Free Online Guide and Calculator',
    description:
      'Learn how to calculate the aspect ratio of an image step by step. Free online tool to find image aspect ratio instantly from dimensions or upload — 16:9, 4:3, 1:1 and more. Browser-based, private, no sign-up.',
    date: '2026-07-10',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['how-to-calculate-aspect-ratio', 'calculate-image-aspect-ratio', 'find-aspect-ratio-of-image', 'image-aspect-ratio-online', 'aspect-ratio-calculator-free'],
    readMinutes: 6,
  },
  {
    slug: 'image-to-base64-guide',
    title: 'How to Convert Images to Base64 Online Free — Complete Guide',
    description:
      'Learn how to convert images to Base64 online free with our complete guide. Encode JPG, PNG, WebP, SVG and more as Base64 strings directly in your browser with zero uploads.',
    date: '2026-07-11',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['base64', 'image encoding', 'web development', 'data URIs', 'online tools'],
    readMinutes: 6,
  },
  {
    slug: 'qr-code-generator-guide',
    title: 'How to Generate Custom QR Codes Online Free — Complete Guide 2026',
    description:
      'Learn how to generate custom QR codes online free with ToolBox Image. Create QR codes for URLs, WiFi, vCard, email, SMS and phone numbers with custom colors and sizes.',
    date: '2026-07-11',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['QR code', 'QR code generator', 'custom QR codes', 'WiFi QR code', 'vCard QR code'],
    readMinutes: 7,
  },
  {
    slug: 'image-dimension-checker-guide',
    title: 'How to Check Image Dimensions Online Free — Find Image Size & Resolution',
    description:
      'Learn how to check image dimensions online free with ToolBox Image. Instantly find image width, height, aspect ratio, megapixels, and resolution class — all in your browser with zero uploads.',
    date: '2026-07-11',
    author: 'ToolBox Image team',
    category: 'guides',
    tags: ['image dimensions', 'image size checker', 'check image dimensions online', 'image resolution', 'aspect ratio calculator'],
    readMinutes: 6,
  },
  {
    slug: 'free-ilovepdf-alternative-no-uploads',
    title: 'Best Free iLovePDF Alternative That Never Uploads Your Files (2026)',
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
    title: 'Free iLovePDF Pro Features in Your Browser — Merge, Split & PDF to JPG Locally',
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
    title: 'How to Merge, Split & Convert PDFs to Images Free Without File Limits',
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
