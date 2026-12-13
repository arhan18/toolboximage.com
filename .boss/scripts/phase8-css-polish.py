from pathlib import Path

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. HomeContent.astro: Choose files button contrast, right-side coral note, active pill, category borders
hc_p = ROOT / 'src/components/home/HomeContent.astro'
hc = hc_p.read_text(encoding='utf-8')
polish_hc = '''
  .sb-drop-wrap { max-width: 620px !important; }
  .sb-drop-note, .sb-drop-note .sketch-note { color: var(--coral) !important; }
  .sb-drop-btn, [data-home-choose] { background: var(--cobalt) !important; color: #FFFFFF !important; border-color: var(--cobalt) !important; }
  .sb-pill.is-active, .sb-pill[aria-pressed="true"] { background: var(--cobalt) !important; color: #FFFFFF !important; border-color: var(--cobalt) !important; }
  .sb-tool-card[data-category="compress"] { border-left: 4px solid var(--cat-compress, #1F3FD1) !important; }
  .sb-tool-card[data-category="convert"] { border-left: 4px solid var(--cat-convert, #0D9488) !important; }
  .sb-tool-card[data-category="resize"] { border-left: 4px solid var(--cat-resize, #D97706) !important; }
  .sb-tool-card[data-category="edit"] { border-left: 4px solid var(--cat-edit, #E4572E) !important; }
  .sb-tool-card[data-category="analyze"] { border-left: 4px solid var(--cat-analyze, #7C3AED) !important; }
</style>'''
hc = hc.replace('</style>', polish_hc)
hc_p.write_text(hc, encoding='utf-8')
print('Polished HomeContent.astro')

# 2. image-tools.astro: active pill contrast
it_p = ROOT / 'src/pages/image-tools.astro'
it = it_p.read_text(encoding='utf-8')
it = it.replace(
    '.sb-pill.is-active { background: var(--cobalt) !important; color: #FFFFFF !important; border-color: var(--cobalt) !important; }',
    '.sb-pill.is-active, .sb-pill[aria-pressed="true"] { background: var(--cobalt) !important; color: #FFFFFF !important; border-color: var(--cobalt) !important; }',
)
it_p.write_text(it, encoding='utf-8')
print('Polished image-tools.astro')
