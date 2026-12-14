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
# Task: Create `public/_redirects` for Cloudflare Pages

Output file: `public/_redirects`

Write a Cloudflare Pages `_redirects` file with 301 permanent redirects:
1. Merged tools:
   - `/tools/avif-to-jpg /tools/converter/ 301`
   - `/tools/avif-to-jpg/* /tools/converter/ 301`
   - `/tools/flipper /tools/rotator/ 301`
   - `/tools/flipper/* /tools/rotator/ 301`
2. English prefix cleanup:
   - `/en / 301`
   - `/en/* /:splat 301`
3. Dropped languages (`es`, `fr`, `de`, `it`, `pt`, `ru`, `zh`, `ja`, `ko`, `ar`, `hi`, `tr`):
   For each language `<lang>`:
   - `/<lang> / 301`
   - `/<lang>/* /:splat 301`
