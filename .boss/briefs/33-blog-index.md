# Task: Complete Sketchbook redesign of `src/components/blog/BlogIndexPage.astro`

Output file: `src/components/blog/BlogIndexPage.astro`

Match `hf-C-blog.jpg` in Sketchbook style:
- Props: `interface Props { lang?: LangCode; category?: string; activeTag?: string; }`
- Import `{ posts, getFeaturedPosts, formatDate }` from `'../../lib/blog'` and `AdSlot` from `'./AdSlot.astro'`.
- Container: `<main class="sb-blog-page">` (`max-width: 1120px; margin: 0 auto; padding: 40px 24px 72px;`):
  - Header: `<h1 class="sb-page-h1"><span class="sketch-highlight">Guides</span></h1>` + `<p class="sb-page-sub">Plain answers about image formats, sizes and speed.</p>`
  - Category filter pills (`All`, `guides`, `tutorials`, `technology`, `privacy`) with `data-blog-pill`.
  - 2-column grid (`grid-template-columns: minmax(0, 1fr) 280px; gap: 32px; align-items: start;`, 1-col on `<= 960px`):
    - Left column:
      - Featured post card (`featured[0] ?? posts[0]`) in a crisp `#FFFFFF` card (`border: 1.25px solid var(--line-strong); border-radius: 16px; padding: 24px; position: relative;`) with coral `Excalifont` note `start here` (`class="sketch-note"`).
      - 2-column grid of remaining post cards (`title` in `Bricolage Grotesque 700`, `description` in `DM Sans`, `category · readingTime` in `JetBrains Mono`).
    - Right sidebar (`display: flex; flex-direction: column; gap: 20px;`):
      - `<AdSlot label="Advertisement" />`
      - Crisp `#FFFFFF` `Popular tools` card linking to `Image Compressor` (`/compressor/`), `Resize Image` (`/tools/resizer/`), `Convert Format` (`/tools/converter/`), `Remove Background` (`/tools/background-remover/`), `Image to PDF` (`/tools/image-to-pdf/`).
- Client `<script>` to filter `[data-blog-card]` by `data-cat` when clicking `[data-blog-pill]`.
