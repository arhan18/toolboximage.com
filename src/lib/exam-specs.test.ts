import { describe, expect, it } from 'vitest';
import { EXAM_SPECS, byteRange, getSpec } from './exam-specs';
import { EXAM_PAGES } from './exam-pages';
import { padJpeg, setJpegDpi } from './exam-encode';

const JFIF = [0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0xff, 0xdb, 1, 2, 3];
const BARE = [0xff, 0xd8, 0xff, 0xdb, 1, 2, 3];

describe('exam specs', () => {
  it('has unique ids, valid ranges and an official https source', () => {
    expect(new Set(EXAM_SPECS.map((s) => s.id)).size).toBe(EXAM_SPECS.length);
    for (const s of EXAM_SPECS) {
      const { minBytes, maxBytes } = byteRange(s);
      expect(minBytes, s.id).toBeLessThan(maxBytes);
      expect(s.source.url, s.id).toMatch(/^https:\/\/([a-z0-9-]+\.)*(gov\.in|nic\.in|ac\.in|ibps\.in|proteantech\.in)\//);
    }
  });
  it('keeps GATE outputs inside the official ratio and pixel limits', () => {
    const p = getSpec('gate-photo')!; const s = getSpec('gate-signature')!;
    expect(p.widthPx / p.heightPx).toBeGreaterThanOrEqual(0.66); expect(p.widthPx / p.heightPx).toBeLessThanOrEqual(0.89);
    expect(s.widthPx / s.heightPx).toBeGreaterThanOrEqual(2.75); expect(s.widthPx / s.heightPx).toBeLessThanOrEqual(3.75);
    expect(s.widthPx).toBeLessThanOrEqual(580); expect(s.heightPx).toBeLessThanOrEqual(180);
  });
  it('uses every spec on a page and gives each page unique, short metadata', () => {
    const used = EXAM_PAGES.flatMap((p) => p.specIds);
    expect([...used].sort()).toEqual(EXAM_SPECS.map((s) => s.id).sort());
    expect(new Set(EXAM_PAGES.map((p) => p.title)).size).toBe(EXAM_PAGES.length);
    for (const p of EXAM_PAGES) { expect(p.title.length, p.slug).toBeLessThanOrEqual(60); expect(p.description.length, p.slug).toBeLessThanOrEqual(160); }
  });
});

describe('jpeg header helpers', () => {
  it('writes DPI into an existing JFIF header', () => {
    const out = setJpegDpi(new Uint8Array(JFIF), 200);
    expect([...out.slice(13, 18)]).toEqual([1, 0, 200, 0, 200]);
    expect(out.length).toBe(JFIF.length);
  });
  it('adds a JFIF header when there is none', () => {
    const out = setJpegDpi(new Uint8Array(BARE), 300);
    expect(out.length).toBe(BARE.length + 18);
    expect([...out.slice(13, 18)]).toEqual([1, 1, 44, 1, 44]);
    expect([...out.slice(20)]).toEqual(BARE.slice(2));
  });
  it('pads to the exact length after the JFIF header, also over one segment', () => {
    for (const n of [4, 5000, 65537, 65538, 65540, 140000]) {
      const out = padJpeg(new Uint8Array(JFIF), n);
      expect(out.length).toBe(JFIF.length + n);
      let i = 20; let pad = 0;
      while (out[i] === 0xff && out[i + 1] === 0xfe) { const len = 2 + ((out[i + 2] << 8) | out[i + 3]); i += len; pad += len; }
      expect(pad).toBe(n);
      expect([...out.slice(i)]).toEqual(JFIF.slice(20));
    }
  });
});
