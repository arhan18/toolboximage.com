IMPORTANT: Do NOT call any tools, do NOT read files, and do NOT run shell commands. Output ONLY exact === FILE: relative/path.ext === ... === END === blocks as plain text.

# Worker rules
- Output format per file, nothing else outside blocks:
  === FILE: relative/path.ext ===
  <full file contents>
  === END ===
- Write only the files named in the brief. Full file contents, no diffs, no "rest unchanged".
- Use exactly the imports, interfaces, and copy given in the brief. Invent nothing.
- Stack: Astro 7 + TypeScript (strict) + Tailwind v4. Playwright for e2e tests. Client JS in <script> tags inside .astro files.
- Design: use only the tokens/CSS variables from DESIGN.md (colors, fonts, spacing). No raw hex or arbitrary px in components.
- Accessibility: semantic HTML, one h1 per page, alt text on images, visible focus states, WCAG AA contrast, buttons are <button>, links are <a>/<Link>.
- Real copy only: use the exact text given in the brief. Never invent business names, phone numbers, prices, or testimonials.
- Banned: lorem ipsum, TODO, FIXME, placeholder, "your text here", console.log leftovers.
# Task: Add `clearStoredFiles()` to `src/lib/file-transfer.ts`

Output file: `src/lib/file-transfer.ts`

Keep all existing code in `src/lib/file-transfer.ts` and add `export async function clearStoredFiles(): Promise<void>` at the end:
- Opens `DB_NAME` via `openDB()`, runs a `'readwrite'` transaction on `STORE_NAME`, calls `store.clear()`, awaits `tx.oncomplete`, closes `db`, and calls `clearTransfer()`.

Existing `src/lib/file-transfer.ts`:
```ts
const DB_NAME = 'toolboximage-transfer';
const DB_VERSION = 1;
const STORE_NAME = 'pending-files';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE_NAME, { autoIncrement: true });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

const SESSION_KEY = 'toolboximage:transfer';

export function markTransfer(): void {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem(SESSION_KEY, '1');
  }
}

export function hasTransfer(): boolean {
  return typeof sessionStorage !== 'undefined' && sessionStorage.getItem(SESSION_KEY) === '1';
}

export function clearTransfer(): void {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.removeItem(SESSION_KEY);
  }
}

export async function storeFiles(files: File[]): Promise<void> {
  const db = await openDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  for (const f of files) {
    store.put(f);
  }
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function retrieveFiles(): Promise<File[]> {
  const db = await openDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const store = tx.objectStore(STORE_NAME);
  const all: File[] = [];
  await new Promise<void>((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => {
      all.push(...(req.result as File[]));
      resolve();
    };
    req.onerror = () => reject(req.error);
  });
  store.clear();
  await new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  return all;
}
```
