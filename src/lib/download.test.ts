import { describe, it, expect } from 'vitest';
import { sanitizeZipEntryName } from './download';

describe('sanitizeZipEntryName', () => {
  it('strips directory traversal segments', () => {
    expect(sanitizeZipEntryName('../../evil.png')).toBe('evil.png');
  });

  it('strips Windows-style paths', () => {
    expect(sanitizeZipEntryName('C:\\Users\\evil\\a.png')).toBe('a.png');
  });

  it('strips absolute POSIX paths', () => {
    expect(sanitizeZipEntryName('/etc/passwd')).toBe('passwd');
  });

  it('removes null bytes', () => {
    expect(sanitizeZipEntryName('foo\u0000bar.png')).toBe('foobar.png');
  });

  it('falls back to "file" for empty input', () => {
    expect(sanitizeZipEntryName('')).toBe('file');
  });

  it('falls back to "file" for traversal-only input', () => {
    expect(sanitizeZipEntryName('../..')).toBe('file');
  });
});
