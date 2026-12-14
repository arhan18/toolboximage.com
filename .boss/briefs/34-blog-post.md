# Task: Complete Sketchbook redesign of `src/components/blog/BlogPostPage.astro`

Output file: `src/components/blog/BlogPostPage.astro`

Keep exact props:
```ts
import BlogPostContent from './BlogPostContent.astro';
import AdSlot from './AdSlot.astro';
import Breadcrumbs from '../shared/Breadcrumbs.astro';
import { formatDate } from '../../lib/blog';
import type { LangCode } from '../../i18n';
import type { BlogPost } from '../../lib/blog';

interface Props {
  post: BlogPost;
  lang?: LangCode;
}
```
Render inside `<article class="sb-article-page">` (`max-width: 820px; margin: 0 auto; padding: 40px 24px 72px;`):
- `<Breadcrumbs items={[{ name: 'Guides', href: '/blog/' }, { name: post.title, href: `/blog/${post.slug}/` }]} />`
- `<h1 class="sb-page-h1">{post.title}</h1>`
- Meta line in `JetBrains Mono`: `{formatDate(post.date)} · {post.readingTime}`
- Top `<AdSlot label="Advertisement" />`
- Crisp `#FFFFFF` article card (`background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 32px; margin: 24px 0;`) containing `<BlogPostContent content={post.content} />`.
- Bottom `<AdSlot label="Advertisement" />`
