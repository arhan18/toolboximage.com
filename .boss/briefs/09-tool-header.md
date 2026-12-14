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
