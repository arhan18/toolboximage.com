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
# Task: Fix duplicate "Live Live" badge in `src/components/tools/ToolHeader.astro`

Output file: `src/components/tools/ToolHeader.astro`

Change `<Badge tone={badge.tone} eyebrow={badge.label}>{badge.label}</Badge>` to `<Badge tone={badge.tone}>{badge.label}</Badge>`. Keep everything else identical:

```astro
---
import type { ToolConfig } from '../../types';
import Badge from '../ui/Badge.astro';
import { useTranslations, type LangCode } from '../../i18n';

interface Props {
  tool: ToolConfig;
  lang?: LangCode;
}

const { tool, lang = 'en' } = Astro.props;
const _ = useTranslations(lang);

const statusBadge: Record<string, { tone: 'info' | 'warning' | 'neutral' | 'success'; label: string }> = {
  live: { tone: 'success', label: _('tools.live') },
  beta: { tone: 'info', label: 'Beta' },
  'coming-soon': { tone: 'warning', label: _('tools.soon') },
  planned: { tone: 'neutral', label: _('nav.planned') },
};

const badge = statusBadge[tool.status] ?? statusBadge.planned;
---

<header class="tool-header">
  <div class="tool-header-eyebrow">
    <Badge tone={badge.tone}>{badge.label}</Badge>
  </div>
  <h1 class="text-display-lg tool-header-title">{tool.name}</h1>
  <p class="text-body-md tool-header-desc">{tool.longDescription ?? tool.description}</p>
  <slot name="header-meta" />
</header>

<style>
  .tool-header {
    max-width: 640px;
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  .tool-header-eyebrow {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  .tool-header-title {
    margin: 0;
  }

  .tool-header-desc {
    color: var(--color-body);
    margin: 0;
  }
</style>
```
