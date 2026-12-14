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
# Task: Strip `<sodipodi:...>` and `<inkscape:...>` elements in `src/lib/svg-optimizer.ts`

Output file: `src/lib/svg-optimizer.ts`

In `stripMetadata(svg: string)`, add these two lines to strip `<sodipodi:...>` and `<inkscape:...>` elements (both self-closing and paired) in addition to the existing replacements:
```ts
    .replace(/<(?:sodipodi|inkscape):[a-zA-Z0-9_-]+(?:\s[^>]*)?\/>/gi, "")
    .replace(/<(?:sodipodi|inkscape):[a-zA-Z0-9_-]+(?:\s[^>]*)?>[\s\S]*?<\/(?:sodipodi|inkscape):[a-zA-Z0-9_-]+>/gi, "")
```
Keep all other functions and exports identical.
