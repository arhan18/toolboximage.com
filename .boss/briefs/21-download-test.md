# Task: Create `src/lib/download.test.ts`

Output file: `src/lib/download.test.ts`

Import `{ describe, it, expect }` from `'vitest'` and `{ sanitizeZipEntryName }` from `'./download'`.
Test:
- `'../../evil.png'` -> `'evil.png'`
- `'C:\\Users\\evil\\a.png'` -> `'a.png'`
- `'/etc/passwd'` -> `'passwd'`
- `'foo\0bar.png'` -> `'foobar.png'`
- `''` and `'../..'` -> `'file'`
