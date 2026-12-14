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
