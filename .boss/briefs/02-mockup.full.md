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

# Brief 02: static HTML design mockup (NOT Astro — plain HTML, ignore the stack line)

Write exactly ONE file: `.boss/mockups/r1.html` — a single self-contained HTML page (inline `<style>`, no JS frameworks, no Tailwind). It is a design mockup with three full-width sections stacked vertically, each at least 100vh, each starting with its own top nav. Max 250 lines. Static only: no real upload logic.

## Head (copy verbatim)
```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ToolBox Image mockups r1</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<style>
@font-face{font-family:Excalifont;src:url(https://cdn.jsdelivr.net/gh/excalidraw/excalidraw@master/packages/excalidraw/fonts/Excalifont/Excalifont-Regular-a88b72a24fb54c9f94e3b5fdaa7481c9.woff2) format("woff2");font-display:swap}
:root{--paper:#F7F5EE;--paper-2:#EFECE2;--card:#FFFFFF;--ink:#16181D;--ink-2:#3F4450;--ink-3:#5E6470;--line:#E4E0D4;--cobalt:#1F3FD1;--cobalt-700:#1832A8;--sun:#FFD84D;--coral:#E4572E;--ok:#1E7A46}
```
Then continue the `<style>` yourself using ONLY those variables (no other hex values except `rgba(22,24,29,.x)` for shadows).

## Design rules
- body: background var(--paper), color var(--ink), font "DM Sans" 17px/1.6.
- Headings: "Bricolage Grotesque" 800, letter-spacing -0.03em, line-height 1.04.
- Mono ("JetBrains Mono") for file sizes, dimensions, URL pill.
- Hand notes: class `.hand` font-family Excalifont, color var(--coral), 26px, absolutely positioned, rotated -4deg, plus an inline SVG curved arrow (stroke var(--coral), stroke-width 2, fill none, round caps).
- Highlighter: class `.hl` = position relative, z-index 0, white-space nowrap; `.hl::before` = absolute, left -8px right -10px top 52% bottom 2%, background var(--sun), transform rotate(-1.5deg), border-radius 6px 14px 8px 12px, z-index -1.
- Container max-width 1160px centered. Section padding 20px 48px 96px.
- Cards: background var(--card), 1px solid var(--line), radius 14px, shadow 0 1px 2px rgba(22,24,29,.06).
- Browser frame: card + shadow 0 30px 60px -30px rgba(22,24,29,.35); top bar with 3 dots (11px circles var(--line)) and mono URL pill (background var(--paper), 13px, var(--ink-3)).
- Primary button: background var(--cobalt), white text, radius 10px, padding 13px 22px, weight 700, shadow 0 8px 18px -8px rgba(31,63,209,.6), inset 0 -2px 0 rgba(0,0,0,.25). Ghost button: 1.5px solid var(--ink), transparent.
- Chips: pill radius 999px, 1px var(--line) border, 14px 500 weight, padding 8px 16px; active chip = cobalt background, white text.
- Small label `.label` at top-left of each section: black background, white 12px mono text ("A · Home", "B · Tool page", "C · Blog").
- No gradients. No emoji. Icons: simple inline SVG line icons, 22px, stroke var(--cobalt), stroke-width 1.75.

## Nav (repeat in each section)
Left: 28px square mark (radius 8px, background var(--cobalt)) containing an inline SVG of two stacked offset rectangles in var(--sun); wordmark `toolbox image` Bricolage 800 21px. Center links: `Tools`, `Blog`, `Guides`, `About` (500, 15px, var(--ink-2)). Right: ghost button `All tools`.

## Section A — Home (id="a")
- Centered h1, 72px: `Every image tool you need.` line break, then `Nothing <span class="hl">leaves your device.</span>`
- Lead 19px var(--ink-2), max-width 620px: `Compress, convert, resize and edit images right in your browser. Free, no sign-up, no uploads.`
- Meta line 14px var(--ink-3): `28 tools · works offline · JPG, PNG, WebP, AVIF, HEIC, SVG`
- Browser frame (max-width 980px, margin 56px auto 0) with URL `toolboximage.com`. Inside: 48px padding, a dashed drop zone (2px dashed var(--line), radius 12px, background var(--paper), padding 56px, centered): upload icon, `Drop images here or click to browse` (Bricolage 700 24px), primary button `Choose images`, small mono `Max 200 files · processed on your device`.
- Hand note left of the frame: `try it, nothing uploads` with arrow pointing right-down.
- Below, h2 42px `Pick a tool`, chips row: `All` (active), `Compress`, `Convert`, `Resize & Crop`, `Edit`, `Analyze`.
- Grid 4 columns, gap 16px, 8 tool cards (icon, name Bricolage 700 19px, one line 15px var(--ink-3)):
  Compress — `Shrink files, keep quality` · Convert — `JPG, PNG, WebP, AVIF` · Resize — `Exact pixels or percent` · Crop — `Free or fixed ratio` · Remove background — `Runs on your device` · Image to PDF — `Many images, one PDF` · Passport photo — `Country sizes, print sheet` · Metadata — `View and strip EXIF`

## Section B — Tool page (id="b")
- Breadcrumb 14px var(--ink-3): `Tools / Compress / Image Compressor`.
- h1 52px left aligned `Image Compressor`; lead `Shrink JPG, PNG, WebP and AVIF in your browser.`
- Workspace card, grid 1.75fr 1fr, min-height 460px:
  - Left: preview area with a placeholder photo made of CSS only (a block with background var(--paper-2) and three overlapping simple SVG mountain shapes in var(--ink-3), var(--ink-2), var(--cobalt) at low opacity), a vertical white split line at 50% with a 36px round white handle with ‹ › chevrons; corner tags (mono 12px, card background, radius 6px): top-left `Before 2.4 MB`, top-right `After 612 KB`.
  - Right: settings panel, background var(--paper-2), border-left 1px var(--line), padding 24px, gap 22px: segmented control `Quality | Target size` (Quality active = card background); label `Quality` with mono value `78` and a styled range track (6px var(--line) bar, cobalt fill 78%, 18px cobalt thumb); `Output format` chips `Keep` (active), `JPG`, `WebP`, `AVIF`; checkbox row checked `Strip metadata`.
- Result bar under the workspace (card, flex, space-between, padding 16px 20px): mono `2.4 MB → 612 KB`, badge `−75% saved` (background rgba(30,122,70,.12), color var(--ok), pill), right side ghost button `Next: Resize` and primary button `Download`.
- Hand note near the split handle: `drag to compare`.
- File queue (3 rows, mono sizes): `lake.jpg 2.4 MB → 612 KB`, `desk.png 1.1 MB → 380 KB`, `logo.webp 96 KB → 41 KB`, each with a small green check.

## Section C — Blog (id="c")
- h1 64px: `<span class="hl">Guides</span>`; lead `Plain answers about image formats, sizes and speed.`
- Chips: `All` (active), `Formats`, `Compression`, `Social sizes`, `Privacy`, `Creators`.
- Grid 3fr 1fr gap 32px:
  - Left: featured card (grid 1fr 1fr): art block (background var(--paper-2), three file-badge rectangles labelled `JPG`, `WEBP`, `AVIF` in mono, slightly rotated) + text: small mono `Formats · 8 min read`, title Bricolage 800 30px `WebP vs AVIF: which should your site use?`, excerpt 16px var(--ink-2) `A side-by-side test on real photos, with the sizes and the browser support you need to decide.`
  - Then 3-column grid of 6 small cards (art block 120px var(--paper-2) with one mono badge, mono meta, title Bricolage 700 19px): `Compress an image to exactly 100 KB` · `YouTube thumbnail safe zones` · `Remove EXIF data from photos` · `Best image format for WordPress` · `HEIC to JPG on Windows` · `Instagram image sizes`.
  - Right sidebar: a box with dashed border var(--line), radius 12px, height 250px, centered mono 12px var(--ink-3) text `Advertisement`; under it card `Popular tools` with 5 links in cobalt: `Image Compressor`, `Resize Image`, `JPG to WebP`, `Remove Background`, `Image to PDF`.
- Hand note pointing at the featured card: `start here`.
