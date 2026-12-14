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
# Task: Fix broken logo in `src/components/base/Footer.astro`

Output file: `src/components/base/Footer.astro`

Replace any `<img src="/images/toolbox-image.svg" ...>` with an inline 28x28 cobalt `#1F3FD1` rounded-square SVG icon + `<span>toolbox image</span>` in `Bricolage Grotesque` 800 (matching `Navbar.astro`, zero 404s).
Ensure `.sb-footer-inner` has `max-width: 1120px; margin: 0 auto; padding: 48px 24px 32px;`.
Keep the 3 clean columns (Tools, Resources, Legal) and copyright line.
