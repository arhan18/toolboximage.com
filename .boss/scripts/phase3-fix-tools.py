from pathlib import Path
import re

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. Layout.astro: sketchbook.css, enableAds, Google Fonts, theme-color
layout_p = ROOT / 'src/layouts/Layout.astro'
lt = layout_p.read_text(encoding='utf-8')
if "../styles/sketchbook.css" not in lt:
    lt = lt.replace("import '../styles/global.css';", "import '../styles/global.css';\nimport '../styles/sketchbook.css';")
if "enableAds?: boolean;" not in lt:
    lt = lt.replace("  schemas?: Record<string, unknown>[];\n}", "  schemas?: Record<string, unknown>[];\n  enableAds?: boolean;\n}")
    lt = lt.replace("  schemas,\n} = Astro.props;", "  schemas,\n  enableAds = false,\n} = Astro.props;")
lt = lt.replace(
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
    '<link rel="preconnect" href="https://fonts.googleapis.com" />\n    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Caveat:wght@600&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" />',
)
lt = lt.replace('<meta name="theme-color" content="#171717" media="(prefers-color-scheme: light)" />', '<meta name="theme-color" content="#F7F5EE" media="(prefers-color-scheme: light)" />')
lt = lt.replace('<meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />', '<meta name="theme-color" content="#141518" media="(prefers-color-scheme: dark)" />')
lt = lt.replace(
    '    <!-- AdSense -->\n    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8576044511592722" crossorigin="anonymous"></script>',
    '    <!-- AdSense (blog only) -->\n    {enableAds && (\n      <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8576044511592722" crossorigin="anonymous"></script>\n    )}',
)
layout_p.write_text(lt, encoding='utf-8')
print('Updated Layout.astro')

# 2. Blog pages: pass enableAds={true}
for bp in (ROOT / 'src/pages/blog').glob('*.astro'):
    bt = bp.read_text(encoding='utf-8')
    if 'enableAds' not in bt and '<Layout' in bt:
        bt = bt.replace('<Layout\n', '<Layout\n  enableAds={true}\n', 1)
        bp.write_text(bt, encoding='utf-8')
        print(f'Updated {bp.name}')

# 3. ResizerTool.astro: define snapEdge
resizer_p = ROOT / 'src/components/tools/ResizerTool.astro'
rt = resizer_p.read_text(encoding='utf-8')
if 'const snapEdge' not in rt and 'cropX = snapEdge(' in rt:
    rt = rt.replace(
        '      cropX = snapEdge(cropX, cropImgW - cropW);',
        '      const snapEdge = (v: number, max: number): number => Math.max(0, Math.min(max, Math.round(v)));\n      cropX = snapEdge(cropX, cropImgW - cropW);',
    )
    resizer_p.write_text(rt, encoding='utf-8')
    print('Fixed snapEdge in ResizerTool.astro')

# 4. Fix 6 PNG-as-JPG bloated tools to use MIME-matched encoding
mime_helper = "const outMime = currentFile?.type === 'image/png' ? 'image/png' : currentFile?.type === 'image/webp' ? 'image/webp' : 'image/jpeg';"
for name in ['RotatorTool.astro', 'SharpenTool.astro', 'BlurImageTool.astro', 'DenoiseImageTool.astro', 'WatermarkTool.astro', 'ColorCorrectionTool.astro']:
    tp = ROOT / 'src/components/tools' / name
    txt = tp.read_text(encoding='utf-8')
    if "canvas.toDataURL('image/png')" in txt:
        txt = txt.replace(
            "canvas.toDataURL('image/png')",
            "(currentFile?.type === 'image/png' ? canvas.toDataURL('image/png') : currentFile?.type === 'image/webp' ? canvas.toDataURL('image/webp', 0.88) : canvas.toDataURL('image/jpeg', 0.88))",
        )
        tp.write_text(txt, encoding='utf-8')
        print(f'Fixed MIME encoding in {name}')

# 5. SVGOptimizerTool.astro: use local optimizeSvg instead of CDN svgo@4
svg_p = ROOT / 'src/components/tools/SVGOptimizerTool.astro'
st = svg_p.read_text(encoding='utf-8')
if "import { optimizeSvg }" not in st:
    st = st.replace("<script>\n", "<script>\n  import { optimizeSvg } from '../../lib/svg-optimizer';\n", 1)
    st = re.sub(
        r"  const loadSVGO = async \(\): Promise<void> => \{.*?\n  \};",
        "  const loadSVGO = async (): Promise<void> => { svgoReady = true; };",
        st,
        flags=re.DOTALL,
    )
    st = re.sub(
        r"    await loadSVGO\(\);\n\n    const svgo = window\.svgo \|\| window\.SVGO;\n    if \(!svgo\?\.optimize\) throw new Error\('SVGO not loaded'\);\n\n    const result = svgo\.optimize\(svg, config\);",
        "    const result = optimizeSvg(svg);",
        st,
    )
    svg_p.write_text(st, encoding='utf-8')
    print('Fixed SVGOptimizerTool.astro to use local optimizeSvg')

# 6. scripts/generate-og-images.mjs: remove og-text-to-image
og_p = ROOT / 'scripts/generate-og-images.mjs'
if og_p.exists():
    og_t = og_p.read_text(encoding='utf-8')
    og_t = re.sub(r".*og-text-to-image.*\n?", "", og_t)
    og_p.write_text(og_t, encoding='utf-8')
    print('Cleaned generate-og-images.mjs')
