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
# Task: Create `src/components/blog/AdSlot.astro`

Output file: `src/components/blog/AdSlot.astro`

Create a fixed-height labelled blog-only AdSense slot component:
```astro
---
interface Props {
  slotId?: string;
  label?: string;
}

const { slotId = '', label = 'Advertisement' } = Astro.props;
---

<aside class="ad-slot" aria-label={label}>
  <span class="ad-slot-label">{label}</span>
  {slotId ? (
    <ins
      class="adsbygoogle"
      style="display:block"
      data-ad-client="ca-pub-8576044511592722"
      data-ad-slot={slotId}
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
  ) : null}
</aside>
```
