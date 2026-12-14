# Task: Restore full `src/layouts/ToolLayout.astro` with `<Layout>`, `<AppShell>`, and `<slot name="tool-body" />`

Output file: `src/layouts/ToolLayout.astro`

Write this exact file:
```astro
---
import Layout from './Layout.astro';
import AppShell from '../components/layout/AppShell.astro';
import ToolHeader from '../components/tools/ToolHeader.astro';
import Breadcrumbs from '../components/shared/Breadcrumbs.astro';
import type { ToolConfig } from '../types';
import { softwareAppSchema, breadcrumbSchema } from '../lib/seo';
import type { LangCode } from '../i18n';

interface Props {
  tool: ToolConfig;
  lang?: LangCode;
}

const { tool, lang = 'en' } = Astro.props;

const schemas = tool.status === 'live'
  ? [
      softwareAppSchema({
        name: `ToolBox Image — ${tool.name}`,
        description: tool.longDescription ?? tool.description,
        url: `https://toolboximage.com${tool.path}`,
      }),
      breadcrumbSchema([
        { name: 'Home', href: '/' },
        { name: 'Image Tools', href: '/image-tools/' },
        { name: tool.name, href: tool.path },
      ]),
    ]
  : [
      breadcrumbSchema([
        { name: 'Home', href: '/' },
        { name: 'Image Tools', href: '/image-tools/' },
        { name: tool.name, href: tool.path },
      ]),
    ];
---

<Layout
  title={`Free Online ${tool.name} — ToolBox Image`}
  description={tool.longDescription ?? tool.description}
  ogImage={`/og-${tool.id}.png`}
  noIndex={tool.status !== 'live'}
  lang={lang}
  {schemas}
>
  <AppShell>
    <article class="sb-tool-page">
      <Breadcrumbs items={[
        { name: 'Tools', href: '/image-tools/' },
        { name: tool.category, href: '/image-tools/' },
        { name: tool.name, href: tool.path },
      ]} />
      <ToolHeader {tool} lang={lang} />
      <div class="sb-workspace-shell">
        <slot name="tool-body" />
      </div>
    </article>
  </AppShell>
</Layout>

<style>
  .sb-tool-page {
    max-width: 1120px;
    margin: 0 auto;
    padding: 32px 24px 64px;
  }

  .sb-workspace-shell {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 16px;
    padding: 24px;
    margin-top: 20px;
  }

  @media (max-width: 600px) {
    .sb-tool-page {
      padding: 24px 16px 48px;
    }
    .sb-workspace-shell {
      padding: 16px;
    }
  }
</style>
```
