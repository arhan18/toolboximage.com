from pathlib import Path
import re

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

LOGO_SVG = '''<svg class="sb-brand-mark" width="30" height="30" viewBox="0 0 30 30" role="img" aria-label="toolbox image logo">
        <rect width="30" height="30" rx="8" fill="#1F3FD1"></rect>
        <rect x="6" y="7" width="18" height="16" rx="3" fill="none" stroke="#FFFFFF" stroke-width="2"></rect>
        <circle cx="11.5" cy="12" r="1.8" fill="#FFD84D"></circle>
        <path d="M8.5 20l4.5-5 3.5 3.5 2.5-2.5 3.5 4" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>'''

# 1. Navbar.astro: remove duplicate Guides link + upgrade logo
nav_p = ROOT / 'src/components/nav/Navbar.astro'
nav = nav_p.read_text(encoding='utf-8')
nav = nav.replace("  { label: 'Guides', href: '/blog/' },\n", '')
nav = re.sub(r'<svg\s+class="sb-brand-mark".*?</svg>', LOGO_SVG, nav, flags=re.DOTALL)
nav_p.write_text(nav, encoding='utf-8')
print('Updated Navbar.astro')

# 2. Footer.astro: upgrade logo
foot_p = ROOT / 'src/components/base/Footer.astro'
foot = foot_p.read_text(encoding='utf-8')
foot = re.sub(r'<svg[^>]*>.*?</svg>', LOGO_SVG, foot, count=1, flags=re.DOTALL)
foot_p.write_text(foot, encoding='utf-8')
print('Updated Footer.astro')

# 3. BlogIndexPage.astro: fix hardcoded #FFFFFF -> var(--card) and active pill contrast
blog_p = ROOT / 'src/components/blog/BlogIndexPage.astro'
blog = blog_p.read_text(encoding='utf-8')
blog = blog.replace('background: #FFFFFF;', 'background: var(--card);')
blog = blog.replace('background: #ffffff;', 'background: var(--card);')
if '.sb-pill.is-active' not in blog:
    blog = blog.replace(
        '</style>',
        '  .sb-pill.is-active { background: var(--cobalt) !important; color: #FFFFFF !important; border-color: var(--cobalt) !important; }\n</style>',
    )
blog_p.write_text(blog, encoding='utf-8')
print('Updated BlogIndexPage.astro')

# 4. BlogPostPage.astro: remove top AdSlot so ads never interrupt reading
bp_p = ROOT / 'src/components/blog/BlogPostPage.astro'
bp = bp_p.read_text(encoding='utf-8')
bp = bp.replace('<AdSlot label="Advertisement" />', '', 1)
bp_p.write_text(bp, encoding='utf-8')
print('Updated BlogPostPage.astro (bottom-only AdSlot)')

# 5. image-tools.astro: fix active pill contrast, [hidden], and category colors
it_p = ROOT / 'src/pages/image-tools.astro'
it = it_p.read_text(encoding='utf-8')
if '.sb-tool-card[hidden]' not in it:
    it = it.replace(
        '</style>',
        '''  .sb-tool-card[hidden] { display: none !important; }
  .sb-pill.is-active { background: var(--cobalt) !important; color: #FFFFFF !important; border-color: var(--cobalt) !important; }
  .sb-tool-card[data-cat="compress"] { border-top: 3px solid var(--cat-compress, #1F3FD1); }
  .sb-tool-card[data-cat="convert"] { border-top: 3px solid var(--cat-convert, #0D9488); }
  .sb-tool-card[data-cat="resize"] { border-top: 3px solid var(--cat-resize, #D97706); }
  .sb-tool-card[data-cat="edit"] { border-top: 3px solid var(--cat-edit, #E4572E); }
  .sb-tool-card[data-cat="analyze"] { border-top: 3px solid var(--cat-analyze, #7C3AED); }
  .sb-tool-card[data-cat="creators"] { border-top: 3px solid var(--cat-creators, #DB2777); }
</style>''',
    )
    it_p.write_text(it, encoding='utf-8')
    print('Updated image-tools.astro')

# 6. HomeContent.astro: right-side coral note + [hidden] + category accent borders
hc_p = ROOT / 'src/components/home/HomeContent.astro'
hc = hc_p.read_text(encoding='utf-8')
hc = hc.replace(
    '@media (min-width: 1024px) { .sb-drop-note { position: absolute; right: -175px; top: 38%; width: 160px; text-align: left; } .sb-drop-arrow { margin: 0 0 4px; transform: none; } }',
    '@media (min-width: 960px) { .sb-drop-note { position: absolute; left: calc(100% + 16px); top: 36%; width: 150px; text-align: left; } .sb-drop-arrow { margin: 0 0 4px; transform: none; } }',
)
if '.sb-tool-card[hidden]' not in hc:
    hc = hc.replace(
        '</style>',
        '''  .sb-tool-card[hidden] { display: none !important; }
  .sb-tool-card[data-category="compress"] { border-left: 3px solid var(--cat-compress, #1F3FD1); }
  .sb-tool-card[data-category="convert"] { border-left: 3px solid var(--cat-convert, #0D9488); }
  .sb-tool-card[data-category="resize"] { border-left: 3px solid var(--cat-resize, #D97706); }
  .sb-tool-card[data-category="edit"] { border-left: 3px solid var(--cat-edit, #E4572E); }
  .sb-tool-card[data-category="analyze"] { border-left: 3px solid var(--cat-analyze, #7C3AED); }
</style>''',
    )
hc_p.write_text(hc, encoding='utf-8')
print('Updated HomeContent.astro')

# 7. sketchbook.css: category color tokens + [hidden]
sk_p = ROOT / 'src/styles/sketchbook.css'
sk = sk_p.read_text(encoding='utf-8')
if '--cat-compress' not in sk:
    sk += '''
:root, [data-theme="light"] {
  --cat-compress: #1F3FD1;
  --cat-convert: #0D9488;
  --cat-resize: #D97706;
  --cat-edit: #E4572E;
  --cat-analyze: #7C3AED;
  --cat-creators: #DB2777;
}
[data-theme="dark"] {
  --cat-compress: #5C7CFA;
  --cat-convert: #2DD4BF;
  --cat-resize: #FBBF24;
  --cat-edit: #FF7852;
  --cat-analyze: #A78BFA;
  --cat-creators: #F472B6;
}
[hidden] { display: none !important; }
'''
    sk_p.write_text(sk, encoding='utf-8')
    print('Updated sketchbook.css')
