# Task: Remove `CreatorToolsSection` from `src/pages/index.astro`

Output file: `src/pages/index.astro`

Remove `import CreatorToolsSection from '../components/home/CreatorToolsSection.astro';` and `<CreatorToolsSection />`. Keep everything else identical:
```astro
---
import Layout from '../layouts/Layout.astro';
import AppShell from '../components/layout/AppShell.astro';
import HomeContent from '../components/home/HomeContent.astro';
import { softwareAppSchema, breadcrumbSchema } from '../lib/seo';
---
<Layout
  title="ToolBox Image — Free Image Tools"
  description="Free online image tools — compress, resize, convert, crop, and edit images instantly in your browser. No uploads. No limits. No sign-up."
  lang="en"
  ogImage="/og-image.png"
  ogType="website"
  schemas={[
    softwareAppSchema(),
    breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Image Tools', href: '/image-tools' }]),
  ]}
>
  <AppShell>
    <HomeContent lang="en" />
  </AppShell>
</Layout>
```
