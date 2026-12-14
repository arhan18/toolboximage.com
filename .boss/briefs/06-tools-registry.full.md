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
# Task: Update `src/lib/tools/index.ts`

Output file: `src/lib/tools/index.ts`

Remove `register('flipper', () => import('./flipper'));` and `register('watermark-remover', () => import('./watermark-remover'));`. Keep everything else identical to the original file below:

```ts
/**
 * Tool module registry — maps ToolId → tool module.
 */

import type { ToolId } from '../../types';

type ToolModule = typeof import('./converter');

const registry = new Map<ToolId, () => Promise<ToolModule>>();

function register(id: ToolId, loader: () => Promise<ToolModule>) {
  registry.set(id, loader);
}

register('converter', () => import('./converter'));
register('resizer', () => import('./resizer'));
register('cropper', () => import('./cropper'));
register('rotator', () => import('./rotator'));
register('flipper', () => import('./flipper'));
register('format-viewer', () => import('./format-viewer'));
register('background-remover', () => import('./background'));
register('watermark-remover', () => import('./watermark-remover'));
register('heic-converter', () => import('./heic'));
register('metadata', () => import('./metadata'));


export async function loadToolModule(id: ToolId): Promise<ToolModule> {
  const loader = registry.get(id);
  if (!loader) throw new Error(`No tool module registered for "${id}"`);
  return loader();
}

export function isToolRegistered(id: ToolId): boolean {
  return registry.has(id);
}

export type { ToolInfo, ToolProcessorFn, ToolInput, ToolOutput, ToolProgress } from '../tool-base';
```
