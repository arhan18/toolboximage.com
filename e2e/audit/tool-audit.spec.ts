import { test } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const OUT_DIR = path.resolve('audit-results');
const IMG_JPG = path.resolve('public/images/demo-before.jpg');
const IMG_EXIF = path.resolve('e2e/fixtures/with-exif.jpg');
const IMG_SVG = path.resolve('e2e/fixtures/test.svg');

const TOOLS: { url: string; file: string | null }[] = [
  { url: '/compressor/', file: IMG_JPG },
  { url: '/tools/converter/', file: IMG_JPG },
  { url: '/tools/avif-to-jpg/', file: IMG_JPG },
  { url: '/tools/art-filter/', file: IMG_JPG },
  { url: '/tools/resizer/', file: IMG_JPG },
  { url: '/tools/cropper/', file: IMG_JPG },
  { url: '/tools/rotator/', file: IMG_JPG },
  { url: '/tools/watermark/', file: IMG_JPG },
  { url: '/tools/passport/', file: IMG_JPG },
  { url: '/tools/flipper/', file: IMG_JPG },
  { url: '/tools/signature/', file: IMG_JPG },
  { url: '/tools/heic-converter/', file: IMG_JPG },
  { url: '/tools/image-to-pdf/', file: IMG_JPG },
  { url: '/tools/circle-crop/', file: IMG_JPG },
  { url: '/tools/image-redactor/', file: IMG_JPG },
  { url: '/tools/background-remover/', file: IMG_JPG },
  { url: '/tools/watermark-remover/', file: IMG_JPG },
  { url: '/tools/metadata/', file: IMG_EXIF },
  { url: '/tools/sharpen/', file: IMG_JPG },
  { url: '/tools/blur-image/', file: IMG_JPG },
  { url: '/tools/denoiser/', file: IMG_JPG },
  { url: '/tools/ico-converter/', file: IMG_JPG },
  { url: '/tools/batch-renamer/', file: IMG_JPG },
  { url: '/tools/color-picker/', file: IMG_JPG },
  { url: '/tools/dominant-color-extractor/', file: IMG_JPG },
  { url: '/tools/svg-optimizer/', file: IMG_SVG },
  { url: '/tools/color-correction/', file: IMG_JPG },
  { url: '/tools/text-to-image/', file: null },
  { url: '/tools/aspect-ratio-calculator/', file: IMG_JPG },
  { url: '/tools/meme-generator/', file: IMG_JPG },
  { url: '/tools/image-to-base64/', file: IMG_JPG },
  { url: '/tools/image-dimension-checker/', file: IMG_JPG },
  { url: '/tools/qr-code-generator/', file: null },
  { url: '/tools/youtube-thumbnail-safe-zone/', file: IMG_JPG },
  { url: '/tools/youtube-shorts-safe-zone/', file: IMG_JPG },
  { url: '/tools/youtube-banner-safe-area/', file: IMG_JPG },
  { url: '/tools/instagram-reels-safe-zone/', file: IMG_JPG },
  { url: '/tools/youtube-title-thumbnail-preview/', file: IMG_JPG },
];

const ACTION_RE = /^(compress|convert|apply|process|remove|generate|resize|crop|rotate|flip|sharpen|blur|denoise|redact|optimi[sz]e|create|make|extract|rename|export|start|run|encode|check)/i;
const DOWNLOAD_RE = /download|save/i;
const MAGIC: Record<string, number[]> = {
  jpeg: [0xff, 0xd8, 0xff],
  png: [0x89, 0x50, 0x4e, 0x47],
  webp: [0x52, 0x49, 0x46, 0x46],
  pdf: [0x25, 0x50, 0x44, 0x46],
  gif: [0x47, 0x49, 0x46],
  ico: [0x00, 0x00, 0x01, 0x00],
  zip: [0x50, 0x4b, 0x03, 0x04],
};

interface AuditResult {
  url: string;
  httpStatus: number | null;
  h1: string | null;
  consoleErrors: string[];
  pageErrors: string[];
  failedRequests: string[];
  hasFileInput: boolean;
  uploaded: boolean;
  previewAfterUpload: boolean;
  actionClicked: string | null;
  downloadClicked: string | null;
  download: { name: string; bytes: number; detected: string | null } | null;
  textOutputChars: number;
  notes: string[];
  ms: number;
}

type Pg = Parameters<Parameters<typeof test>[1]>[0]['page'];

function detect(buf: Buffer): string | null {
  for (const [key, bytes] of Object.entries(MAGIC)) {
    if (buf.length >= bytes.length && bytes.every((b, i) => buf[i] === b)) return key;
  }
  const head = buf.subarray(0, 200).toString('utf8');
  if (head.trimStart().startsWith('<')) return 'svg-or-xml';
  if (head.includes('data:image')) return 'data-url';
  return null;
}

function slug(url: string): string {
  return url.split('/').join('_').replace(/^_+|_+$/g, '');
}

function visibleButtons(page: Pg): ReturnType<Pg['locator']> {
  return page.locator('button:visible, a[download]:visible, [role="button"]:visible');
}

async function readButtons(page: Pg): Promise<{ text: string; enabled: boolean }[]> {
  const loc = visibleButtons(page);
  const count = Math.min(await loc.count().catch(() => 0), 40);
  const buttons: { text: string; enabled: boolean }[] = [];
  for (let i = 0; i < count; i++) {
    const el = loc.nth(i);
    const raw = await el.innerText({ timeout: 1000 }).catch(() => '');
    const text = (raw ?? '').trim();
    const enabled = await el.isEnabled().catch(() => false);
    buttons.push({ text, enabled });
  }
  return buttons;
}

test.describe('tool audit', () => {
  test.describe.configure({ mode: 'parallel' });
  test.setTimeout(120_000);
  test.beforeAll(() => {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  });

  for (const entry of TOOLS) {
    test(entry.url, async ({ page }) => {
      const start = Date.now();
      const result: AuditResult = {
        url: entry.url, httpStatus: null, h1: null,
        consoleErrors: [], pageErrors: [], failedRequests: [],
        hasFileInput: false, uploaded: false, previewAfterUpload: false,
        actionClicked: null, downloadClicked: null, download: null,
        textOutputChars: 0, notes: [], ms: 0,
      };
      let filledText: string | null = null;
      page.on('console', (m) => { if (m.type() === 'error') result.consoleErrors.push(m.text()); });
      page.on('pageerror', (e) => { result.pageErrors.push(e.message); });
      page.on('requestfailed', (r) => { result.failedRequests.push(r.url()); });
      page.on('response', (r) => { if (r.status() >= 400) result.failedRequests.push(`${r.status()} ${r.url()}`); });
      try {
        const resp = await page.goto(entry.url, { waitUntil: 'load' });
        result.httpStatus = resp?.status() ?? null;
        const rawH1 = await page.locator('h1').first().textContent({ timeout: 3000 }).catch(() => null);
        result.h1 = rawH1?.trim() || null;
        result.hasFileInput = (await page.locator('input[type="file"]').count()) > 0;
        if (entry.file && result.hasFileInput) {
          await page.locator('input[type="file"]').first().setInputFiles(entry.file);
          result.uploaded = true;
          await page.waitForTimeout(2500);
          result.previewAfterUpload = await page.evaluate(() => {
            const imgs = [...document.querySelectorAll('img')];
            if (imgs.some((i) => i.naturalWidth > 0 && i.getBoundingClientRect().width > 0 && (i.src.startsWith('blob:') || i.src.startsWith('data:')))) return true;
            const canvases = [...document.querySelectorAll('canvas')];
            return canvases.some((c) => c.width > 0 && c.height > 0 && c.getBoundingClientRect().width > 0);
          }).catch(() => false);
        }
        if (entry.file === null) {
          const textarea = page.locator('textarea:visible');
          if ((await textarea.count()) > 0) {
            filledText = 'a red apple on a wooden table';
            await textarea.first().fill(filledText, { timeout: 3000 });
            result.notes.push('filled text input');
          } else {
            const textInput = page.locator('input[type="text"]:visible, input[type="url"]:visible');
            if ((await textInput.count()) > 0) {
              filledText = 'https://toolboximage.com';
              await textInput.first().fill(filledText, { timeout: 3000 });
              result.notes.push('filled text input');
            }
          }
        }
        const before = await readButtons(page);
        const actionIndex = before.findIndex((b) => b.enabled && ACTION_RE.test(b.text) && !DOWNLOAD_RE.test(b.text));
        if (actionIndex >= 0) {
          result.actionClicked = before[actionIndex]!.text;
          try {
            await visibleButtons(page).nth(actionIndex).click({ timeout: 5000 });
            await page.waitForTimeout(8000);
          } catch (e) {
            result.notes.push(e instanceof Error ? e.message : String(e));
          }
        }
        const after = await readButtons(page);
        const downloadIndex = after.findIndex((b) => b.enabled && DOWNLOAD_RE.test(b.text));
        if (downloadIndex >= 0) {
          result.downloadClicked = after[downloadIndex]!.text;
          const dlPromise = page.waitForEvent('download', { timeout: 20_000 }).catch(() => null);
          try {
            await visibleButtons(page).nth(downloadIndex).click({ timeout: 5000 });
          } catch (e) {
            result.notes.push(e instanceof Error ? e.message : String(e));
          }
          const dl = await dlPromise;
          if (dl) {
            const dlPath = await dl.path();
            if (dlPath) {
              const buf = fs.readFileSync(dlPath);
              result.download = { name: dl.suggestedFilename(), bytes: buf.length, detected: detect(buf) };
            } else {
              result.notes.push('download button clicked but no file');
            }
          } else {
            result.notes.push('download button clicked but no file');
          }
        }
        result.textOutputChars = await page.evaluate((filled: string | null) => {
          const els = [...document.querySelectorAll('textarea, output, pre, code')];
          let max = 0;
          for (const el of els) {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            const value = el instanceof HTMLTextAreaElement ? el.value : (el.textContent ?? '');
            if (el instanceof HTMLTextAreaElement && filled !== null && el.value === filled) continue;
            if (value.length > max) max = value.length;
          }
          return max;
        }, filledText).catch(() => 0);
      } catch (e) {
        result.notes.push('fatal: ' + (e instanceof Error ? e.message : String(e)));
      }
      try {
        await page.screenshot({ path: path.join(OUT_DIR, slug(entry.url) + '.png'), fullPage: true });
      } catch (e) {
        result.notes.push(e instanceof Error ? e.message : String(e));
      }
      result.ms = Date.now() - start;
      fs.writeFileSync(path.join(OUT_DIR, slug(entry.url) + '.json'), JSON.stringify(result, null, 2));
    });
  }
});
