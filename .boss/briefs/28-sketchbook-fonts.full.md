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
# Task: Enforce `Bricolage Grotesque` + `Excalifont` in `src/styles/sketchbook.css`

Output file: `src/styles/sketchbook.css`

Include full Sketchbook light (`:root, [data-theme="light"]`) and dark (`[data-theme="dark"]`) tokens, and enforce DataFast/ShipFast + Excalidraw fonts:
- `--font-display: "Bricolage Grotesque", "DM Sans", ui-sans-serif, system-ui, sans-serif;`
- `--font-sans: "DM Sans", ui-sans-serif, system-ui, sans-serif;`
- `--font-mono: "JetBrains Mono", ui-monospace, monospace;`
- `--font-hand: "Excalifont", "Caveat", cursive;`
- Force `h1, h2, h3, h4, .text-display-xl, .text-display-lg, .text-display-md, .sb-hero-h1, .sb-page-h1, .sb-section-h2 { font-family: var(--font-display) !important; letter-spacing: -0.025em; }`
- Force `.sketch-note { font-family: var(--font-hand) !important; color: var(--coral); font-size: 1.25rem; line-height: 1.15; display: inline-block; }`
- `.sketch-highlight { background: var(--sun); color: #16181D; padding: 0.04em 0.25em; border-radius: 6px; display: inline-block; transform: rotate(-0.6deg); }`
- `.sketch-card { display: flex; align-items: center; gap: 12px; padding: 14px 16px; background: var(--card); border: 1.25px solid var(--line-strong); border-radius: 14px; color: var(--ink); text-decoration: none; font-weight: 600; transition: border-color 0.15s ease, transform 0.15s ease; }` and `:hover { border-color: var(--cobalt); transform: translateY(-1px); }`
- `.sketch-pill { padding: 7px 16px; border-radius: 999px; border: 1px solid var(--ink-3); background: var(--card); color: var(--ink); font-size: 14px; font-weight: 500; cursor: pointer; }` and `.sketch-pill.is-active { background: var(--cobalt); border-color: var(--cobalt); color: #FFFFFF; }`
- `.ad-slot { min-height: 100px; background: var(--paper-2); border: 1px solid var(--line); border-radius: 12px; padding: 12px; text-align: center; }`
- `.ad-slot-label { display: block; font-size: 11px; color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; }`
- Global button overrides: `.results-btn-primary, .btn-primary { background-color: var(--cobalt); color: #FFFFFF; border-radius: 10px; }`
