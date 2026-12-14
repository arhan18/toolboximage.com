from pathlib import Path

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. src/types/index.ts
types_p = ROOT / 'src/types/index.ts'
ty = types_p.read_text(encoding='utf-8')
if "'merge-pdf'" not in ty:
    ty = ty.replace("  | 'split-pdf'\n", "  | 'merge-pdf'\n  | 'split-pdf'\n")
    types_p.write_text(ty, encoding='utf-8')
    print('Updated src/types/index.ts')

# 2. src/lib/tools.ts
tools_p = ROOT / 'src/lib/tools.ts'
tt = tools_p.read_text(encoding='utf-8')
if "'merge-pdf'" not in tt:
    merge_entry = """  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    shortName: 'Merge PDF',
    description: 'Combine multiple PDFs into one document locally in your browser — free, no uploads',
    icon: 'convert',
    path: '/tools/merge-pdf/',
    category: 'convert',
    status: 'live',
    inputFormats: ['application/pdf'],
    outputFormats: ['PDF'],
    maxInputs: 50,
    steps: ['upload', 'configure', 'process', 'results'],
  },
"""
    tt = tt.replace('export const tools: ToolConfig[] = [\n', 'export const tools: ToolConfig[] = [\n' + merge_entry)
    tools_p.write_text(tt, encoding='utf-8')
    print('Updated src/lib/tools.ts')

# 3. src/pages/tools/[tool].astro
tp_p = ROOT / 'src/pages/tools/[tool].astro'
tp = tp_p.read_text(encoding='utf-8')
if 'MergePdfTool' not in tp:
    tp = tp.replace(
        "import SplitPdfTool from '../../components/tools/SplitPdfTool.astro';",
        "import MergePdfTool from '../../components/tools/MergePdfTool.astro';\nimport SplitPdfTool from '../../components/tools/SplitPdfTool.astro';",
    )
    tp = tp.replace(
        "        ) : tool.id === 'split-pdf' ? (\n",
        "        ) : tool.id === 'merge-pdf' ? (\n          <><MergePdfTool /><ToolSeoContent toolId=\"merge-pdf\" lang=\"en\" /></>\n        ) : tool.id === 'split-pdf' ? (\n",
    )
    tp_p.write_text(tp, encoding='utf-8')
    print('Updated src/pages/tools/[tool].astro')

# 4. HomeContent.astro & image-tools.astro
hc_p = ROOT / 'src/components/home/HomeContent.astro'
hc = hc_p.read_text(encoding='utf-8')
if '/tools/merge-pdf/' not in hc:
    hc = hc.replace(
        '  { name: "Split PDF", category: "convert", categoryLabel: "Convert", href: "/tools/split-pdf/", description: "Extract PDF pages locally with zero uploads." },\n',
        '  { name: "Merge PDF", category: "convert", categoryLabel: "Convert", href: "/tools/merge-pdf/", description: "Combine multiple PDFs locally with zero uploads." },\n  { name: "Split PDF", category: "convert", categoryLabel: "Convert", href: "/tools/split-pdf/", description: "Extract PDF pages locally with zero uploads." },\n',
    )
    hc_p.write_text(hc, encoding='utf-8')
    print('Updated HomeContent.astro')

it_p = ROOT / 'src/pages/image-tools.astro'
it = it_p.read_text(encoding='utf-8')
if '/tools/merge-pdf/' not in it:
    it = it.replace(
        "  { name: 'Split PDF', href: '/tools/split-pdf/', cat: 'convert' },\n",
        "  { name: 'Merge PDF', href: '/tools/merge-pdf/', cat: 'convert' },\n  { name: 'Split PDF', href: '/tools/split-pdf/', cat: 'convert' },\n",
    )
    it_p.write_text(it, encoding='utf-8')
    print('Updated image-tools.astro')

# 5. Append 3 iLovePDF SEO blog posts to src/lib/blog.ts & src/lib/blog-content.ts
blog_p = ROOT / 'src/lib/blog.ts'
bt = blog_p.read_text(encoding='utf-8')
if 'free-ilovepdf-alternative-no-uploads' not in bt:
    new_posts = """  {
    slug: 'free-ilovepdf-alternative-no-uploads',
    title: 'Best Free iLovePDF Alternative That Never Uploads Your Files (2026)',
    description: 'Merge PDFs, split pages, and convert PDF to JPG 100% locally in your browser with no file limits, no sign-up, and zero server uploads.',
    date: '2026-12-14',
    readingTime: '5 min read',
    category: 'guides',
    tags: ['ilovepdf alternative', 'merge pdf', 'privacy'],
    featured: false,
  },
  {
    slug: 'free-ilovepdf-pro-features-browser',
    title: 'Free iLovePDF Pro Features in Your Browser — Merge, Split & PDF to JPG Locally',
    description: 'Get unlimited batch processing, PDF splitting, PDF to image conversion, and 2x/4x upscaling free without a subscription.',
    date: '2026-12-14',
    readingTime: '4 min read',
    category: 'guides',
    tags: ['ilovepdf pro', 'pdf to image', 'free tools'],
    featured: false,
  },
  {
    slug: 'merge-split-pdf-offline-browser-guide',
    title: 'How to Merge, Split & Convert PDFs to Images Free Without File Limits',
    description: 'Step-by-step guide to combining PDFs, extracting page ranges, and exporting high-res PNGs directly on your device.',
    date: '2026-12-14',
    readingTime: '4 min read',
    category: 'tutorials',
    tags: ['split pdf', 'merge pdf', 'pdf to jpg'],
    featured: false,
  },
];"""
    bt = bt.replace('];', new_posts, 1)
    blog_p.write_text(bt, encoding='utf-8')
    print('Added 3 SEO posts to src/lib/blog.ts')

bc_p = ROOT / 'src/lib/blog-content.ts'
bc = bc_p.read_text(encoding='utf-8')
if 'free-ilovepdf-alternative-no-uploads' not in bc:
    new_content = """  'free-ilovepdf-alternative-no-uploads': `
<h2>Why switch to a browser-local iLovePDF alternative?</h2>
<p>Traditional online PDF and image tools upload your contracts, IDs, and photos to remote servers, then cap free users behind file-size limits or paid Pro tiers. ToolBox Image runs every tool locally in your browser using WebAssembly, pdf-lib, and HTML5 Canvas — nothing ever leaves your device.</p>
<h3>What you get free</h3>
<ul>
  <li><strong>Merge PDF:</strong> Combine multiple PDFs into one file with zero upload wait.</li>
  <li><strong>Split PDF:</strong> Extract exact page ranges like <code>1-3, 5</code> in seconds.</li>
  <li><strong>PDF to Image:</strong> Export crisp PNG or JPEG pages locally.</li>
  <li><strong>Image Compressor &amp; Converter:</strong> Unlimited batch processing with zero watermarks.</li>
</ul>
`,
  'free-ilovepdf-pro-features-browser': `
<h2>Pro PDF &amp; Image Tools Without the Subscription</h2>
<p>Features that competitors lock behind monthly paywalls — batch compression, 2x/4x upscaling, screenshot mockups, PDF merging, and PDF splitting — run directly on your CPU/GPU in ToolBox Image.</p>
<p>Try <a href="/tools/merge-pdf/">Merge PDF</a>, <a href="/tools/split-pdf/">Split PDF</a>, or <a href="/tools/pdf-to-image/">PDF to Image</a> right in your browser.</p>
`,
  'merge-split-pdf-offline-browser-guide': `
<h2>Merge, Split, and Convert PDFs Locally</h2>
<ol>
  <li>Open <a href="/tools/merge-pdf/">Merge PDF</a> to combine multiple PDFs into a single document.</li>
  <li>Open <a href="/tools/split-pdf/">Split PDF</a> and enter page ranges such as <code>1-2, 4</code>.</li>
  <li>Open <a href="/tools/pdf-to-image/">PDF to Image</a> to render pages as PNG or JPEG.</li>
</ol>
<p>Every step runs locally in your browser with zero server uploads.</p>
`,
};"""
    bc = bc.replace('};', new_content, 1)
    bc_p.write_text(bc, encoding='utf-8')
    print('Added 3 SEO post bodies to src/lib/blog-content.ts')
