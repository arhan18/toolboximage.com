import * as fs from 'fs';
import * as path from 'path';

export const LANG_CODES = ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'ar', 'hi', 'tr'] as const;
export type LangCode = (typeof LANG_CODES)[number];

export function getLangPrefix(lang: string): string {
  return lang === 'en' ? '' : `/${lang}`;
}

export function langUrl(lang: string, slug: string): string {
  const prefix = getLangPrefix(lang);
  return `${prefix}/${slug}`.replace(/\/+/g, '/');
}

export function getAllUrls(): string[] {
  const sitemapPath = path.resolve('dist/sitemap-0.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.warn('sitemap not found at', sitemapPath);
    return [];
  }
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  const urls: string[] = [];
  const regex = /<loc>(https?:\/\/[^<]+)<\/loc>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}

export function getEnglishUrls(): string[] {
  return getAllUrls().filter((u) => {
    const pathname = new URL(u).pathname;
    return !LANG_CODES.some((l) => pathname.startsWith(`/${l}/`));
  });
}

export type PageType = 'home' | 'compressor' | 'tool' | 'blog' | 'blog-post' | 'info';

export function classifyUrl(url: string): PageType {
  const p = new URL(url).pathname;
  const noLang = p.replace(/^\/(?:es|fr|de|it|pt|ru|zh|ja|ko|ar|hi|tr)\//, '/');
  if (noLang === '/' || noLang === '') return 'home';
  if (noLang.startsWith('/compressor') || noLang.startsWith('/compress-') || noLang.startsWith('/bulk-') || noLang.startsWith('/image-compressor') || noLang.startsWith('/jpeg-vs-png')) return 'compressor';
  if (noLang.startsWith('/tools/background-remover') || noLang.startsWith('/tools/avif-to-jpg') || noLang.startsWith('/tools/art-filter') || noLang.startsWith('/tools/rotator') || noLang.startsWith('/tools/cropper') || noLang.startsWith('/tools/watermark') || noLang.startsWith('/tools/metadata') || noLang.startsWith('/tools/passport') || noLang.startsWith('/tools/heic-converter') || noLang.startsWith('/tools/signature') || noLang.startsWith('/tools/image-to-pdf') || noLang.startsWith('/tools/circle-crop') || noLang.startsWith('/tools/image-redactor') || noLang.startsWith('/tools/color-picker') || noLang.startsWith('/tools/dominant-color-extractor') || noLang.startsWith('/tools/svg-optimizer') || noLang.startsWith('/tools/ico-converter') || noLang.startsWith('/tools/denoiser') || noLang.startsWith('/tools/batch-renamer') || noLang.startsWith('/tools/sharpen') ||     noLang.startsWith('/tools/flipper') || noLang.startsWith('/tools/color-correction') || noLang.startsWith('/tools/blur-image') || noLang.startsWith('/tools/text-to-image') || noLang.startsWith('/tools/meme-generator') || noLang.startsWith('/tools/aspect-ratio-calculator') || noLang.startsWith('/tools/image-to-base64') || noLang.startsWith('/tools/qr-code-generator') || noLang.startsWith('/tools/image-dimension-checker')) return 'tool';
  if (noLang.startsWith('/blog/')) return 'blog-post';
  if (noLang.startsWith('/blog') || noLang === '/blog') return 'blog';
  return 'info';
}

export const LIVE_TOOL_PAGES = [
  '/compressor/', '/bulk-image-compressor/', '/image-compressor-100kb/',
  '/image-compressor-for-discord/', '/compress-for-email/',
  '/compress-jpeg/', '/compress-png/', '/compress-webp/', '/compress-avif/',
  '/compress-for-instagram/', '/compress-for-whatsapp/',
  '/compress-gif/', '/compress-for-web/', '/compress-for-ecommerce/',
  '/image-compressor/', '/jpeg-vs-png-compression/',
  '/tools/rotator/',
  '/tools/converter/',
  '/tools/resizer/',
  '/tools/cropper/',
  '/tools/watermark/',
  '/tools/metadata/',
  '/tools/passport/',
  '/tools/heic-converter/',
  '/tools/signature/',
  '/tools/image-to-pdf/',
  '/tools/circle-crop/',
  '/tools/image-redactor/',
  '/tools/color-picker/',
    '/tools/dominant-color-extractor/',
    '/tools/svg-optimizer/',
    '/tools/denoiser/',
    '/tools/ico-converter/',
    '/tools/batch-renamer/',
    '/tools/sharpen/',
    '/tools/flipper/',
    '/tools/color-correction/',
    '/tools/blur-image/',
    '/tools/avif-to-jpg/',
    '/tools/background-remover/',
    '/tools/art-filter/',
    '/tools/text-to-image/',
    '/tools/meme-generator/',
    '/tools/aspect-ratio-calculator/',
    '/tools/image-to-base64/',
    '/tools/qr-code-generator/',
    '/tools/image-dimension-checker/',
  ];

export function isLiveToolPage(pathname: string): boolean {
  return LIVE_TOOL_PAGES.some((t) => pathname.endsWith(t));
}
