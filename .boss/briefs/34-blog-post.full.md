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
