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
# Task: Create `src/styles/sketchbook.css` (Sketchbook theme tokens)

Output file: `src/styles/sketchbook.css`

Create `src/styles/sketchbook.css` with:
1. Light theme on `:root, [data-theme="light"]`:
   `--paper: #F7F5EE; --paper-2: #EFECE2; --card: #FFFFFF; --ink: #16181D; --ink-2: #3F4450; --ink-3: #5E6470; --line: #E4E0D4; --line-strong: #C9C3B2; --cobalt: #1F3FD1; --cobalt-700: #1832A8; --cobalt-soft: #E8EDFB; --sun: #FFD84D; --coral: #E4572E; --ok: #1E7A46; --ok-soft: #E6F4EC; --err: #C42B2B; --err-soft: #FDECEC;`
   Alias existing semantic vars:
   `--color-canvas: var(--paper); --color-canvas-soft: var(--paper-2); --color-canvas-soft-2: var(--paper-2); --color-ink: var(--ink); --color-body: var(--ink-2); --color-mute: var(--ink-3); --color-hairline: var(--line); --color-hairline-strong: var(--line-strong); --color-primary: var(--cobalt); --color-on-primary: #FFFFFF; --color-link: var(--cobalt); --color-link-deep: var(--cobalt-700); --color-link-bg-soft: var(--cobalt-soft); --color-success: var(--ok); --color-error: var(--err); --color-error-soft: var(--err-soft);`
2. Dark theme on `[data-theme="dark"]`:
   `--paper: #141518; --paper-2: #1C1E23; --card: #22252B; --ink: #F4F2EB; --ink-2: #C2C0B8; --ink-3: #8F8E87; --line: #31343D; --line-strong: #454955; --cobalt: #5C7CFA; --cobalt-700: #748FFC; --cobalt-soft: #1E2749; --sun: #E6BF35; --coral: #FF7852; --ok: #38B26A; --ok-soft: #142D1F; --err: #F06565; --err-soft: #361919;`
   Plus matching `--color-*` aliases.
3. Font variables on `:root`:
   `--font-display: "Bricolage Grotesque", "DM Sans", ui-sans-serif, system-ui, sans-serif;`
   `--font-sans: "DM Sans", ui-sans-serif, system-ui, -apple-system, sans-serif;`
   `--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;`
   `--font-hand: "Caveat", cursive;`
4. Base rules:
   `body { background-color: var(--paper); color: var(--ink); font-family: var(--font-sans); }`
   `h1, h2, h3, .text-display-xl, .text-display-lg, .text-display-md { font-family: var(--font-display); letter-spacing: -0.025em; }`
   `.sketch-highlight { background: var(--sun); color: #16181D; padding: 0 0.2em; border-radius: 4px; }`
   `.sketch-note { font-family: var(--font-hand); color: var(--coral); font-size: 1.15rem; transform: rotate(-2deg); display: inline-block; }`
   `.ad-slot { min-height: 100px; background: var(--paper-2); border: 1px solid var(--line); border-radius: 10px; padding: 12px; text-align: center; }`
   `.ad-slot-label { display: block; font-size: 11px; color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; }`
