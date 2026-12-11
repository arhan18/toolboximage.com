# ToolBox Image — tool audit (2026-12-11)

How it was tested: a production build (`astro build` + `astro preview`) in Chromium. For each tool, a real image was uploaded, the main action was pressed, the download was captured, and the file bytes were checked.
Audit spec: `e2e/audit/tool-audit.spec.ts` (written by OpenCode, muse-ember-1.1-free). Results and screenshots: `audit-results/` (not in git).
Existing `e2e/tools.spec.ts`: 186 passed, 7 failed. Most of those tests only check that a button is visible; they do not check what the tool produces.

## Verdict per tool

| Tool | Verdict | Problem found |
|---|---|---|
| compressor | Works | 125 KB → 103 KB JPEG (−18%). Check the savings at default quality. |
| converter | Works, weak | JPG→JPG made a bigger file (125 → 141 KB). |
| avif-to-jpg | Duplicate | It is the same converter component; it only has its own SEO page. |
| heic-converter | Unverified | Accepted a plain JPG; still needs a test with a real .heic file. |
| resizer | Bug | Page error `snapEdge is not defined` (crop handle code). The download works. |
| cropper | Works | |
| rotator | Bad output | Saves PNG bytes under a `.jpg` filename; 125 KB → 1.2 MB. |
| flipper | Bad output | Same: PNG named `.jpg`, 1.2 MB. Duplicates the rotator's flip. |
| sharpen | Bad output | Same: PNG named `.jpg`, 1.8 MB. |
| blur-image | Bad output | Same: PNG named `.jpg`, 805 KB. |
| denoiser | Bad output | Same: PNG named `.jpg`, 1.2 MB. |
| watermark | Bad output | Same: PNG named `.jpg`, 1.2 MB. |
| color-correction | Works, weak | Download appears only after a slider moves; it always saves PNG. |
| circle-crop | Works | |
| passport | Works | Needs a check against real passport sizes and DPI. |
| signature | Works | |
| image-to-pdf | Works | Real PDF. One raw i18n key shows on the page. |
| ico-converter | Works | Real ICO. |
| image-redactor | Partial | Blur/pixelate/blackout buttons work, but there is no download button. |
| background-remover | Works | Real transparent PNG (ONNX model). Check edge quality and load time. |
| art-filter | Works, broken UI | Raw keys show: `artFilter.apply`, `artFilter.strength`, `artFilter.original`, `artFilter.result`, `artFilter.downloadBtn`. |
| text-to-image | Broken + off-brand | 15 raw i18n keys show. It sends prompts to Pollinations.ai (a third-party server), which contradicts "nothing leaves your device". The existing tests fail. |
| meme-generator | Works | Existing upload test fails (missing fixture `demo-before.png`). |
| metadata | Works | EXIF shows correctly. |
| color-picker | Works | No export; copy only. |
| dominant-color-extractor | Works | Palette only. |
| image-to-base64 | Works | |
| image-dimension-checker | Works, broken UI | Raw keys show: `dimensionChecker.landscape`, `dimensionChecker.matchLabel`. |
| aspect-ratio-calculator | Works, broken UI | Raw key `aspectRatio.landscape`. Existing tests fail (they expect old selectors). |
| batch-renamer | Works | ZIP/rename download OK. |
| svg-optimizer | BROKEN | `Unexpected token 'export'` + `SVGO not loaded`. Nothing is optimised. |
| qr-code-generator | Works | |
| watermark-remover | Name only | Status `planned`; the page exists but there is no tool. |
| creator safe-zone x4 + title preview | Work | Preview PNG export OK. |

## Site-wide issues
- The status badge reads "Live Live" (the label is duplicated) on every tool page.
- Six tools save PNG data with a `.jpg` name and bloat the file 6–14×.
- AdSense auto ads load on every page, tools included. There are no manual slots.
- 13 languages, 1,545 pages; the non-English pages are noindexed.
- About 35 thin SEO pages in the root (`compress-for-*`, `*-vs-*`, `toolbox-vs-*`).

## SECURITY (urgent, needs the owner)
`AGENTS.md` (also served as `CLAUDE.md`) is in a PUBLIC GitHub repo and contains live secrets: a dev.to API key and a Gmail app password, plus a personal UPI ID. Revoke and rotate both credentials now, then remove them from the file. The git history keeps them, so rotation is the real fix.
