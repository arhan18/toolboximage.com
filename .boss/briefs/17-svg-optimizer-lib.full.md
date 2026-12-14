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
# Task: Create `src/lib/svg-optimizer.ts` (pure-TS local SVG optimizer)

Output file: `src/lib/svg-optimizer.ts`

Implement a zero-dependency, deterministic, browser-local SVG optimizer:
```ts
export interface SvgOptimizeOptions {
  removeComments?: boolean;
  removeMetadata?: boolean;
  minifyWhitespace?: boolean;
  precision?: number; // default 2
}

export interface SvgOptimizeResult {
  data: string;
  originalBytes: number;
  optimizedBytes: number;
  savedBytes: number;
  savedPercent: number;
}

export function optimizeSvg(svg: string, opts?: SvgOptimizeOptions): SvgOptimizeResult;
```

Rules:
- Defaults: `removeComments = true`, `removeMetadata = true`, `minifyWhitespace = true`, `precision = 2`.
- Measure `originalBytes` with `new TextEncoder().encode(svg).length`.
- Strip XML declaration (`<?xml ...?>`) and `<!DOCTYPE ...>`.
- If `removeComments`: strip `<!--[\s\S]*?-->`.
- If `removeMetadata`: strip `<metadata[\s\S]*?<\/metadata>`, `xmlns:inkscape="..."`, `xmlns:sodipodi="..."`, and `inkscape:[a-zA-Z0-9_-]+="[^"]*"`, `sodipodi:[a-zA-Z0-9_-]+="[^"]*"`.
- Strip empty `<g\s*></g>` and `<defs\s*></defs>`.
- Round floating-point numbers with > `precision` decimals inside numeric attributes (`d`, `points`, `viewBox`, `x`, `y`, `width`, `height`, `cx`, `cy`, `r`, `rx`, `ry`) using `Number(num.toFixed(precision))`.
- If `minifyWhitespace`: collapse `>\s+<` to `><`, collapse multiple spaces/newlines inside tags to a single space, and trim.
- Compute `optimizedBytes`, `savedBytes = Math.max(0, originalBytes - optimizedBytes)`, and `savedPercent = originalBytes > 0 ? Math.round((savedBytes / originalBytes) * 100) : 0`.
