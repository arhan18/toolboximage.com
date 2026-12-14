# Red-Team Verification Report

## 1. Verdict

**FIX FIRST — DO NOT SHIP.**

Confirmed blockers include DOM XSS via filenames, broken core tools (`CompressorTool` before/after slider crashes on completion, `SVGOptimizerTool` always fails, `ImageToPdfTool` wedges after first upload), Zip Slip path traversal in ZIP exports, severe memory exhaustion in `ImageRedactorTool`, compression runner state/race bugs, and privacy-policy contradictions (orphaned raw user files in IndexedDB, undisclosed third-party CDN/font/model fetches, and ungated AdSense). Three of six red-team checks also failed to execute and remain uncovered.

---

## 2. Confirmed Findings (Ranked High to Low)

### High

1. **DOM XSS via unescaped filenames in `innerHTML`** — [ImageToPdfTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageToPdfTool.astro#L268-L274), [ImageToPdfTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageToPdfTool.astro#L522)
   - **Impact:** Uploading a valid image named `"><img src=x onerror=alert(1)>.png` or a non-image named `<img src=x onerror=alert(1)>.txt` executes arbitrary JavaScript in the page origin.
   - **Exact fix:** Build thumbnail cards and error `<li>` items with `document.createElement`, `textContent`, and `setAttribute` (or HTML-escape `item.file.name` and `n` before interpolation).
   - **Test (fails before fix):** E2E test uploading a file named `<img src=x onerror="window.__xss=1">.txt` (and a PNG with `"><img src=x onerror="window.__xss=1">.png`) to `/tools/image-to-pdf/` and asserting `window.__xss === undefined` and literal text in DOM.

2. **Zip Slip path traversal in ZIP writer and Batch Renamer** — [download.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/download.ts#L93-L95), [BatchRenamerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/BatchRenamerTool.astro#L258-L267)
   - **Impact:** Unsanitized `prefix`/`baseName`/`replaceText` (e.g., `../../evil/`) flow into `UTF8.encode(entry.name)` and are written verbatim into ZIP local/central headers, enabling path traversal on extraction.
   - **Exact fix:** Add a `sanitizeZipEntryName(name)` helper in `download.ts` that strips drive prefixes, leading `/`/`\`, NUL/control chars, normalizes `\`, and removes `..` path segments (or replaces separators with `_`); apply the same filename sanitization in `BatchRenamerTool.astro` `generateNewNames()`.
   - **Test (fails before fix):** Unit test passing `{ name: '../../evil.png', blob }` to ZIP header generation (or `sanitizeZipEntryName`) and asserting the encoded central/local header filename contains no `..`, `/`, `\`, or `\0`.

3. **Compressor before/after slider crashes on every completion** — [CompressorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/CompressorTool.astro#L612-L639)
   - **Impact:** `ensureBaMounted` renders `.ba-divider` and `.ba-handle` without `data-ba-divider` / `data-ba-handle`; `wireSliderBa` queries those attributes and immediately throws `TypeError: Cannot read properties of null (reading 'style')` at line 637.
   - **Exact fix:** Add `data-ba-divider` to `<div class="ba-divider" ...>` (line 612) and `data-ba-handle` to `<button class="ba-handle" ...>` (line 613).
   - **Test (fails before fix):** E2E test compressing a sample image in `/compressor/`, waiting for completion, and asserting zero `pageerror` exceptions and that dragging `[data-ba-range]` updates divider `style.left`.

4. **SVG Optimizer tool is completely broken (shadowed import + stub loader)** — [SVGOptimizerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/SVGOptimizerTool.astro#L527), [SVGOptimizerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/SVGOptimizerTool.astro#L583), [SVGOptimizerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/SVGOptimizerTool.astro#L631-L640), [SVGOptimizerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/SVGOptimizerTool.astro#L773-L776)
   - **Impact:** Local `const optimizeSvg` shadows the imported `optimizeSvg` from `../../lib/svg-optimizer` and calls `window.svgo.optimize`, while `loadSVGO()` is a no-op stub. `optimizeBtn` stays disabled on first upload and throws `Error('SVGO not loaded')` on click.
   - **Exact fix:** Delete `loadSVGO`, `svgoReady`, and the local `optimizeSvg` wrapper; call the imported `optimizeSvg(svg, opts)` directly with UI checkbox/precision options, and set `optimizeBtn.disabled = false` unconditionally once `originalSvg` is read.
   - **Test (fails before fix):** E2E test uploading a valid `.svg` to `/tools/svg-optimizer/`, asserting `[data-so-optimize]` is enabled on first upload, clicking it, and asserting optimized output renders with zero errors.

5. **Compression runner cancel/retry/recompress state and race bugs** — [compression-runner.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/compression-runner.ts#L121-L160), [compression-runner.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/compression-runner.ts#L200-L207), [compression-runner.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/compression-runner.ts#L257-L299)
   - **Impact:** `retry()` and `startOne()` never reset `this.cancelled = false`, so `pump()` returns early and leaves jobs permanently `'queued'` after `cancelAll()`. `startAll({ force: false })` skips `'cancelled'` jobs. Retrying while a cancelled `encode()` is still in flight lets the stale promise overwrite `job.status = 'done'` and corrupt `this.active`. `failJob()` retry timers are never cleared on `cancelAll()`/`clear()`/`destroy()`.
   - **Exact fix:** Reset `this.cancelled = false` in `retry()` and `startOne()`; re-queue `'cancelled'` jobs in `startAll()`; assign a monotonically increasing run token per `runOne()` invocation and ignore stale `.then`/`.catch` completions; track and `clearTimeout` all retry timers in `cancelAll()`/`clear()`/`destroy()`.
   - **Test (fails before fix):** Unit test calling `startAll()` -> `cancelAll()` -> `retry(id)` with a deferred mock `engine.encode()`, asserting the job transitions to `'running'` then `'done'`, and that resolving the stale cancelled promise does not mutate the new job or decrement `active` below 0.

6. **Raw user `File` objects orphaned in IndexedDB, contradicting Privacy Policy and "Cancel — remove files" button** — [file-transfer.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/file-transfer.ts#L34-L46), [HomeContent.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/home/HomeContent.astro#L249-L275), [privacy.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/legal/privacy.astro#L42-L43), [privacy.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/legal/privacy.astro#L62-L67)
   - **Impact:** Dropping files writes raw `File` objects to IndexedDB (`toolboximage-transfer`) immediately. Clicking "Cancel — remove files" or pressing `Escape` only hides the modal, leaving user images persisted on disk across sessions, contradicting `privacy.astro` ("The only thing we store in your browser is your theme preference...").
   - **Exact fix:** Keep files in memory until a tool link is clicked (or export `clearStoredFiles()` in `file-transfer.ts` and call it on cancel/`Escape`/dismiss), and disclose transient IndexedDB/`sessionStorage` handoff in `privacy.astro`.
   - **Test (fails before fix):** E2E test dropping an image on `/`, clicking `[data-tool-picker-close]`, and asserting IndexedDB `toolboximage-transfer` store `pending-files` has 0 entries.

7. **Unbounded full-canvas `ImageData` snapshots and full-size blur canvas per pointer move (OOM crash)** — [ImageRedactorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageRedactorTool.astro#L149-L155), [ImageRedactorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageRedactorTool.astro#L180-L188), [ImageRedactorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageRedactorTool.astro#L235-L242), [ImageRedactorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageRedactorTool.astro#L268-L291)
   - **Impact:** Every `mousemove`/`touchmove` calls `saveLayer()`, pushing an uncompressed full-canvas `ImageData` (~48 MB for 4000×3000) with no cap, and `blur` mode allocates a full-size offscreen canvas per move, rapidly exhausting RAM and crashing the tab.
   - **Exact fix:** Call `saveLayer()` once per stroke (`mousedown`/`touchstart`), cap `redactionLayers` to e.g. 20 entries (shifting oldest while keeping base layer), and in `blur` mode blur only the clipped brush bounding box (with blur-radius padding) onto a small offscreen canvas.
   - **Test (fails before fix):** E2E test dragging 30 `mousemove` steps in one stroke on `/tools/image-redactor/` and asserting a single Undo reverts the entire stroke (and history length <= 20 across 25 strokes).

8. **Rotator `dataUrlToBlob` crashes with `TypeError` on empty/oversized canvas** — [tools/[tool].astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/tools/[tool].astro#L514-L521)
   - **Impact:** `parts[0].match(/:(.*?);/)![1]` throws `TypeError: Cannot read properties of null (reading '1')` when `canvas.toDataURL('image/png')` returns `'data:,'` (0×0 image or canvas exceeding browser dimension limits after rotation).
   - **Exact fix:** Replace `canvas.toDataURL` + `dataUrlToBlob` with `await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'))`, check for `null` / 0×0 dimensions, and surface a user-visible error.
   - **Test (fails before fix):** Unit/E2E test calling the transform helper with a 0×0 image or oversized dimensions and asserting a handled error instead of an uncaught `TypeError`.

9. **Compressor `beforeunload` clears transfer flag synchronously before unawaited async IndexedDB write** — [CompressorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/CompressorTool.astro#L229-L248)
   - **Impact:** Removing `toolboximage:transfer` synchronously and firing an unawaited dynamic `import('../../lib/file-transfer').then(m => m.storeFiles(files))` during `beforeunload` causes the browser to abort the transaction and prevents the destination page from restoring queued files.
   - **Exact fix:** Remove the `beforeunload` dynamic-import pattern; persist files by awaiting `storeFiles(files)` and setting `toolboximage:transfer = '1'` inside the explicit navigation/language-switch click handler before changing `window.location.href`.
   - **Test (fails before fix):** E2E test adding a file in `/compressor/`, triggering transfer/navigation, and asserting the destination page retrieves the file from IndexedDB.

---

### Medium

10. **`ImageToPdfTool` never resets `processing` flag after a valid batch, wedging subsequent uploads** — [ImageToPdfTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageToPdfTool.astro#L473-L504)
    - **Impact:** `processing = true` is only cleared when `validCount === 0` (line 490) or on Clear. After one valid upload (or a `generatePdf()` failure), all further uploads/drops/pastes silently return early.
    - **Exact fix:** Wrap `onFilesReceived` body in `try { ... } finally { processing = false; }`.
    - **Test (fails before fix):** E2E test uploading image 1, then uploading image 2 to `/tools/image-to-pdf/`, asserting file count reaches `2 files`.

11. **`ImageToPdfTool` crashes on dimensionless SVGs (`0/0` -> `NaN`) or null `canvas.toBlob`** — [ImageToPdfTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageToPdfTool.astro#L324-L335), [ImageToPdfTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageToPdfTool.astro#L374-L399)
    - **Impact:** An SVG without intrinsic `width`/`height` yields `naturalWidth === 0` -> `imgAspect = NaN` and `canvas.toBlob` returns `null`, throwing on `encodedBlob.arrayBuffer()`.
    - **Exact fix:** Reject or default 0-dimension images before PDF layout, and reject `imageEncodeBlob` cleanly when `blob` is `null`.
    - **Test (fails before fix):** E2E test uploading `<svg xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="5"/></svg>` to `/tools/image-to-pdf/` and asserting either a valid PDF or a user-visible error with no uncaught rejection.

12. **`ImageRedactorTool` defaults to `blur` and offers `pixelate` with no irreversibility warning** — [ImageRedactorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageRedactorTool.astro#L33-L44), [ImageRedactorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageRedactorTool.astro#L195-L244)
    - **Impact:** Users redacting PII/secrets with the default `blur` (`intensity=12`) or `pixelate` (`blockSize=12`) may assume redaction is irreversible, though both preserve recoverable signal against deconvolution/Unredacter attacks.
    - **Exact fix:** Default to `blackout` or display a clear UI warning when `blur` or `pixelate` is selected recommending `blackout` for sensitive data.
    - **Test (fails before fix):** E2E test opening `/tools/image-redactor/` and asserting either `blackout` is default active or a visible irreversibility warning is shown when `blur`/`pixelate` is active.

13. **AdSense script loaded on blog pages without a prior cookie consent gate** — [Layout.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/layouts/Layout.astro#L106-L108), [blog/index.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/blog/index.astro#L13), [blog/[slug].astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/blog/[slug].astro#L20)
    - **Impact:** `adsbygoogle.js` loads immediately on blog pages and can set advertising cookies before user consent (violating GDPR/ePrivacy in EU/UK).
    - **Exact fix:** Gate `adsbygoogle.js` injection behind explicit consent state (or Google Consent Mode v2 with `ad_storage: 'denied'` by default until accepted).
    - **Test (fails before fix):** E2E test loading `/blog/` in a fresh context without granting consent and asserting no request is sent to `pagead2.googlesyndication.com`.

14. **Undisclosed third-party requests to Google Fonts on every page** — [Layout.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/layouts/Layout.astro#L76-L78), [privacy.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/legal/privacy.astro#L53-L60)
    - **Impact:** Every page connects to `fonts.googleapis.com` and `fonts.gstatic.com`, exposing visitor IP and User-Agent to Google without disclosure in `privacy.astro`.
    - **Exact fix:** Self-host Bricolage Grotesque, Caveat, DM Sans, and JetBrains Mono under `/public/fonts/` and remove the Google Fonts `<link>` tags (or explicitly disclose Google Fonts in `privacy.astro`).
    - **Test (fails before fix):** E2E test loading `/` and asserting zero network requests to `fonts.googleapis.com` / `fonts.gstatic.com` (or asserting `privacy.astro` discloses them).

15. **Undisclosed third-party requests to `cdn.jsdelivr.net` and remote AI model host in Background Remover** — [BackgroundRemoverTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/BackgroundRemoverTool.astro#L224), [BackgroundRemoverTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/BackgroundRemoverTool.astro#L236), [privacy.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/legal/privacy.astro#L31-L35)
    - **Impact:** While user images stay local, the tool fetches ONNX WASM from `cdn.jsdelivr.net` and the ~4.4 MB `u2netp` model from a remote host without disclosure in `privacy.astro`.
    - **Exact fix:** Self-host the ONNX WASM files and `u2netp` model on same-origin static assets, or explicitly disclose these third-party asset fetches in `privacy.astro`.
    - **Test (fails before fix):** E2E test running Background Remover and asserting no external requests to `cdn.jsdelivr.net` (or asserting `privacy.astro` mentions `cdn.jsdelivr.net` and model download).

16. **`MetadataTool` disables XMP/ICC/IPTC parsing despite advertising EXIF/XMP/IPTC inspection** — [MetadataTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/MetadataTool.astro#L169-L174), [tools.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/tools.ts#L224)
    - **Impact:** Images containing only XMP/IPTC/ICC metadata show "No metadata found", giving false privacy assurance.
    - **Exact fix:** Enable `xmp: true, icc: true, iptc: true` in `exifr.parse()` and render those fields (or narrow `tools.ts:224` copy to EXIF/TIFF only).
    - **Test (fails before fix):** E2E test uploading a JPEG containing only XMP/IPTC tags to `/tools/metadata/` and asserting metadata is displayed instead of `[data-md-none]`.

17. **`MetadataTool` `stripMetadata()` silently converts WebP/GIF/SVG/TIFF to JPEG** — [MetadataTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/MetadataTool.astro#L224-L232), [tools.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/tools.ts#L230)
    - **Impact:** Forces `image/jpeg` for all non-PNG inputs, destroying WebP transparency, GIF animation, and SVG vector data.
    - **Exact fix:** Preserve `image/webp`, `image/png`, and `image/jpeg` in `canvas.toBlob()`, and explicitly warn or reject unsupported canvas-lossy formats (`image/gif`, `image/svg+xml`, `image/tiff`).
    - **Test (fails before fix):** E2E test uploading a transparent `.webp` to `/tools/metadata/`, clicking Strip Metadata, and asserting download filename ends with `_clean.webp` and output MIME is `image/webp`.

18. **Regex edge cases and quadratic backtracking in `svg-optimizer.ts`** — [svg-optimizer.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/svg-optimizer.ts#L51-L103)
    - **Impact:** `minify()` collapses spaces between inline `<text>` children (`</b> <i>` -> `</b><i>`); `stripComments`/`stripProlog`/`minify` can corrupt `<![CDATA[...]]>` and backtrack quadratically on large malformed inputs with unclosed `<!--`, `<?xml`, or `<`.
    - **Exact fix:** Parse with `DOMParser` (`image/svg+xml`) and walk/serialize DOM nodes (preserving `<text>` whitespace and CDATA), with an input size cap.
    - **Test (fails before fix):** Unit test passing `<svg><text>a <b>b</b> <i>c</i></text></svg>` to `optimizeSvg()` and asserting `</b> <i>` space is preserved, plus a timing assertion (<100ms) on `'<!--'.repeat(50000)`.

19. **Rotator leaks blob URLs, lacks `onerror`, and races on `customInput`** — [tools/[tool].astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/tools/[tool].astro#L553-L558), [tools/[tool].astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/tools/[tool].astro#L608-L612), [tools/[tool].astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/tools/[tool].astro#L635)
    - **Impact:** `loadBlob` leaks `URL.createObjectURL(blob)` on every transform and never rejects on `onerror`; `origUrl` is never revoked; typing `180` in `customInput` fires 3 concurrent unawaited `applyAndShow` calls that race and cumulatively rotate.
    - **Exact fix:** Revoke `img.src` in `loadBlob` `onload`/`onerror` and reject on `onerror`; revoke previous `origUrl` on new upload; debounce `customInput` and apply custom angle relative to `originalImg` (or serialize calls with a sequence counter).
    - **Test (fails before fix):** E2E test typing `180` into custom angle input on `/tools/rotate/` and asserting final transform count/rotation equals a single 180° rotation, not 1° + 18° + 180°.

20. **`ImageToBase64Tool` divides by zero on 0-byte file (`+Infinity%`)** — [ImageToBase64Tool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageToBase64Tool.astro#L182-L189)
    - **Impact:** Uploading a 0-byte file renders `+Infinity%` in `overheadEl`.
    - **Exact fix:** Guard `originalSize > 0`: `const overhead = originalSize > 0 ? ((base64Len / originalSize) - 1) * 100 : 0;`.
    - **Test (fails before fix):** E2E test uploading `new File([], 'empty.png', { type: 'image/png' })` and asserting `[data-b64-overhead]` does not contain `Infinity` or `NaN`.

21. **`ImageToBase64Tool` interpolates unvalidated `currentDataUrl` into copied CSS/HTML snippets** — [ImageToBase64Tool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/ImageToBase64Tool.astro#L133-L145)
    - **Impact:** Written to `<textarea>.value` (so no XSS on `toolboximage.com` itself), but a crafted `File.type` containing `'` or `"` breaks out of the generated CSS `url('...')` or HTML `<img src="...">` snippet copied by the user.
    - **Exact fix:** Validate `currentMimeType` against `/^[a-z0-9.+/-]+$/i` (falling back to `application/octet-stream`) or escape `'`, `"`, `<`, `>`, and `\` when building `snippetTextarea.value`.
    - **Test (fails before fix):** E2E test uploading `new File(['a'], 'a.png', { type: "image/png' onload='alert(1)" })` and asserting `snippetTextarea.value` contains no unescaped quote breakout.

22. **`BatchRenamerTool` emits duplicate ZIP entry names despite conflict detection** — [BatchRenamerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/BatchRenamerTool.astro#L271), [BatchRenamerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/BatchRenamerTool.astro#L389-L398)
    - **Impact:** `downloadAllBtn` ignores `hasConflict`, emitting duplicate entry names in the ZIP archive that overwrite each other on extraction.
    - **Exact fix:** Auto-deduplicate entry names in `downloadFiles()` (e.g., appending ` (1)`, ` (2)` before extension) and/or disable download or auto-disambiguate in `BatchRenamerTool.astro` when `hasConflict` is true.
    - **Test (fails before fix):** Unit test passing two `{ name: 'dup.png', blob }` entries to `downloadFiles()` and asserting distinct entry names in the generated ZIP.

23. **`BatchRenamerTool` produces `NaN` filenames on whitespace/invalid `startInput`** — [BatchRenamerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/BatchRenamerTool.astro#L228), [BatchRenamerTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/BatchRenamerTool.astro#L254)
    - **Impact:** Setting `startInput` to `" "` makes `startInput?.value || '1'` truthy, so `parseInt(" ", 10)` returns `NaN`, naming every file `NaN`.
    - **Exact fix:** `const parsedStart = parseInt((startInput?.value || '').trim(), 10); const startNum = Number.isFinite(parsedStart) && parsedStart >= 0 ? parsedStart : 1;`.
    - **Test (fails before fix):** E2E test setting `[data-br-start]` to `" "` and asserting preview filenames start with `01`, not `NaN`.

24. **`download.ts` triple-buffers all archive blobs in memory** — [download.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/download.ts#L74-L119)
    - **Impact:** Reads every blob via `arrayBuffer()` for CRC-32, reads every blob a second time into `parts`, and copies everything a third time via `concat(parts)`, causing OOM on large batches.
    - **Exact fix:** Compute CRC-32 per entry once, push `BlobPart`s (`Uint8Array` headers + original `entry.blob`) into an array, and construct `new Blob(parts, { type: 'application/zip' })` directly without `concat()`.
    - **Test (fails before fix):** Unit test spying on `Blob.prototype.arrayBuffer` during `downloadFiles()` and asserting each blob's `arrayBuffer()` is called at most once (and ZIP bytes remain valid).

25. **`download.ts` silently overflows 16-bit entry count and 32-bit ZIP sizes/offsets** — [download.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/download.ts#L132-L133), [download.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/download.ts#L164), [download.ts](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/lib/download.ts#L175-L178)
    - **Impact:** >65,535 files or >=4 GiB total archive size wraps `setUint16`/`setUint32`, silently producing a corrupt ZIP.
    - **Exact fix:** Validate `entries.length <= 0xffff` and every `size`/`offset`/`centralSize <= 0xffffffff`, throwing a clear error if exceeded.
    - **Test (fails before fix):** Unit test passing >65,535 lightweight entries (or mocking offset > `0xffffffff`) to `downloadFiles()` and asserting it rejects with a descriptive limit error.

26. **Contact form permanently disables submit button with no recovery** — [contact.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/contact.astro#L324-L345)
    - **Impact:** If the user has no mail client configured or cancels the prompt, `submitBtn.disabled = true` stays locked until page reload.
    - **Exact fix:** Re-enable `submitBtn` after a short timeout (e.g., 2s) and on any form `input` event, and show a copyable email/message fallback.
    - **Test (fails before fix):** E2E test submitting `/contact/`, editing a field (or waiting 2.5s), and asserting `button[type="submit"]` is enabled.

27. **Contact form constructs unbounded `mailto:` URL** — [contact.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/pages/contact.astro#L332-L334)
    - **Impact:** Long messages (>~2,000 encoded chars) exceed OS/browser `mailto:` limits and silently truncate or fail while showing a success toast.
    - **Exact fix:** Check encoded `mailto:` URL length (e.g., cap at 1,800 chars), set `maxlength` on the message field, and offer a "Copy message" fallback when exceeded.
    - **Test (fails before fix):** E2E test submitting a 3,000-char message on `/contact/` and asserting the UI warns/offers copy fallback instead of emitting an oversized `mailto:` URL.

28. **QR Code `WIFI:` and `SMSTO:` payload delimiter injection** — [QrCodeGeneratorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/QrCodeGeneratorTool.astro#L232-L233), [QrCodeGeneratorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/QrCodeGeneratorTool.astro#L265)
    - **Impact:** Unescaped `\`, `;`, `,`, `:` in Wi-Fi SSID/password (and `:` in SMS phone) allow injecting or corrupting QR fields (e.g., `MyWifi;H:true;P:fake`).
    - **Exact fix:** Add `escapeWifi = (s: string) => s.replace(/([\\;,:"])/g, '\\$1')` for `ssid`/`password`, and strip `:`/non-phone chars from `SMSTO:` `phone`.
    - **Test (fails before fix):** Unit/E2E test entering `MyWifi;T:nopass` as SSID and asserting the generated payload encodes `S:MyWifi\;T\:nopass;`.

29. **QR Code vCard newline and delimiter injection** — [QrCodeGeneratorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/QrCodeGeneratorTool.astro#L241-L247)
    - **Impact:** Unescaped `\r`, `\n`, `;`, `,`, `\` in vCard fields allow injecting arbitrary vCard properties or splitting `N:` components.
    - **Exact fix:** Strip `\r`/`\n` and escape `\`, `;`, `,` in all vCard field values before interpolation.
    - **Test (fails before fix):** Unit/E2E test passing `Alice\nTEL:999` as vCard name and asserting the generated vCard contains only one `TEL:` line (or no injected newline property).

30. **QR Code oversized payload fails silently and leaves stale QR canvas** — [QrCodeGeneratorTool.astro](file:///Volumes/Arhan/Antigravity/toolboximage.com/src/components/tools/QrCodeGeneratorTool.astro#L296-L305)
    - **Impact:** When `QRCode.toCanvas` throws on payloads exceeding capacity, the `catch` block only logs to console, leaving the previous QR code visible and downloadable.
    - **Exact fix:** In `catch`, clear `currentDataUrl = null`, hide `qrPreview`, clear `qrCanvas`, and display a visible capacity error message.
    - **Test (fails before fix):** E2E test generating a valid QR code, then pasting 4,000 characters into `[data-qr-text]`, and asserting `[data-qr-preview]` is hidden and an error message is shown.

*(Unverified Low findings from tester output not elevated above: `MetadataTool.astro:161` unrevoked object URLs; `package.json:25,29` unused `@xenova/transformers` and `piexifjs`.)*

---

## 3. Rejected Findings

None. All 30 High and Medium findings from the three completed checks were verified directly in the cited source files and lines. (Severity/scope clarifications noted inline for #15 and #21.)

---

## 4. Checks That Found Nothing

None — all three checks that produced output (`privacy-storage-redaction`, `logic-bugs-tool-breakage`, `zip-filename-form-abuse`) reported confirmed findings.

---

## 5. What Was Not Covered

Three checks produced **no output** because headless mode auto-denied the `command` permission:
1. **`dom-xss-svg-filenames`** — DOM XSS via SVG preview, filenames, and HTML sinks across all tools (notably, while verifying `SVGOptimizerTool.astro`, line 648 showed `wrapper.innerHTML = svg;`, which warrants immediate inclusion when re-running this check).
2. **`csp-headers-cdn-scripts`** — CSP conflicts, security headers (`public/_headers` / Cloudflare config), and unverified CDN script loads (e.g., `pdf-lib` / external scripts).
3. **`auth-trust-boundaries-routes`** — Trust boundaries, client-side limit enforcement, and route integrity.

Re-run those three checks with command permission allowed (or inspect those surfaces directly) before shipping.

