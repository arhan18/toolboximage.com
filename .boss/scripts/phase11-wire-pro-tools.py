from pathlib import Path

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. src/types/index.ts
types_p = ROOT / 'src/types/index.ts'
ty = types_p.read_text(encoding='utf-8')
if "'screenshot-mockup'" not in ty:
    ty = ty.replace("  | 'compressor'\n", "  | 'compressor'\n  | 'screenshot-mockup'\n  | 'image-upscaler'\n")
    types_p.write_text(ty, encoding='utf-8')
    print('Updated src/types/index.ts')

# 2. src/lib/tools.ts
tools_p = ROOT / 'src/lib/tools.ts'
tt = tools_p.read_text(encoding='utf-8')
if "'screenshot-mockup'" not in tt:
    pro_entries = """  {
    id: 'screenshot-mockup',
    name: 'Screenshot Mockup Maker',
    shortName: 'Mockup',
    description: 'Wrap screenshots in clean browser or window frames with custom backgrounds — 100% local',
    icon: 'image',
    path: '/tools/screenshot-mockup/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp'],
    outputFormats: ['PNG'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'image-upscaler',
    name: '2x / 4x Image Upscaler',
    shortName: 'Upscaler',
    description: 'Upscale photos 2x or 4x locally in your browser with unsharp-mask sharpening',
    icon: 'sparkles',
    path: '/tools/image-upscaler/',
    category: 'transform',
    status: 'live',
    inputFormats: ['image/jpeg', 'image/png', 'image/webp'],
    outputFormats: ['PNG', 'JPEG', 'WebP'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },
"""
    tt = tt.replace('export const tools: ToolConfig[] = [\n', 'export const tools: ToolConfig[] = [\n' + pro_entries)
    tools_p.write_text(tt, encoding='utf-8')
    print('Updated src/lib/tools.ts')

# 3. src/pages/tools/[tool].astro
tp_p = ROOT / 'src/pages/tools/[tool].astro'
tp = tp_p.read_text(encoding='utf-8')
if 'ScreenshotMockupTool' not in tp:
    tp = tp.replace(
        "import ToolSeoContent from '../../components/seo/ToolSeoContent.astro';",
        "import ScreenshotMockupTool from '../../components/tools/ScreenshotMockupTool.astro';\nimport ImageUpscalerTool from '../../components/tools/ImageUpscalerTool.astro';\nimport ToolSeoContent from '../../components/seo/ToolSeoContent.astro';",
    )
    tp = tp.replace(
        "        ) : tool.id === 'svg-optimizer' ? (\n          <><SVGOptimizerTool /><ToolSeoContent toolId=\"svg-optimizer\" lang=\"en\" /></>\n",
        "        ) : tool.id === 'svg-optimizer' ? (\n          <><SVGOptimizerTool /><ToolSeoContent toolId=\"svg-optimizer\" lang=\"en\" /></>\n        ) : tool.id === 'screenshot-mockup' ? (\n          <><ScreenshotMockupTool /><ToolSeoContent toolId=\"screenshot-mockup\" lang=\"en\" /></>\n        ) : tool.id === 'image-upscaler' ? (\n          <><ImageUpscalerTool /><ToolSeoContent toolId=\"image-upscaler\" lang=\"en\" /></>\n",
    )
    tp_p.write_text(tp, encoding='utf-8')
    print('Updated src/pages/tools/[tool].astro')

# 4. HomeContent.astro & image-tools.astro
hc_p = ROOT / 'src/components/home/HomeContent.astro'
hc = hc_p.read_text(encoding='utf-8')
if '/tools/screenshot-mockup/' not in hc:
    hc = hc.replace(
        '  { name: "Color Picker", category: "analyze", categoryLabel: "Analyze", href: "/tools/color-picker/", description: "Sample exact HEX and RGB colors from any image." },\n',
        '  { name: "Color Picker", category: "analyze", categoryLabel: "Analyze", href: "/tools/color-picker/", description: "Sample exact HEX and RGB colors from any image." },\n  { name: "Screenshot Mockup", category: "edit", categoryLabel: "Edit", href: "/tools/screenshot-mockup/", description: "Wrap screenshots in clean browser frames locally." },\n  { name: "Upscale 2x/4x", category: "edit", categoryLabel: "Edit", href: "/tools/image-upscaler/", description: "Upscale images 2x or 4x in your browser." },\n',
    )
    hc_p.write_text(hc, encoding='utf-8')
    print('Updated HomeContent.astro')

it_p = ROOT / 'src/pages/image-tools.astro'
it = it_p.read_text(encoding='utf-8')
if '/tools/screenshot-mockup/' not in it:
    it = it.replace(
        "  { name: 'Image Redactor', href: '/tools/image-redactor/', cat: 'edit' },\n",
        "  { name: 'Image Redactor', href: '/tools/image-redactor/', cat: 'edit' },\n  { name: 'Screenshot Mockup Maker', href: '/tools/screenshot-mockup/', cat: 'edit' },\n  { name: '2x / 4x Image Upscaler', href: '/tools/image-upscaler/', cat: 'edit' },\n",
    )
    it_p.write_text(it, encoding='utf-8')
    print('Updated image-tools.astro')

# 5. e2e/audit/tool-audit.spec.ts
au_p = ROOT / 'e2e/audit/tool-audit.spec.ts'
au = au_p.read_text(encoding='utf-8')
if '/tools/screenshot-mockup/' not in au:
    au = au.replace(
        "  { url: '/tools/svg-optimizer/', file: IMG_SVG },\n",
        "  { url: '/tools/svg-optimizer/', file: IMG_SVG },\n  { url: '/tools/screenshot-mockup/', file: IMG_JPG },\n  { url: '/tools/image-upscaler/', file: IMG_JPG },\n",
    )
    au_p.write_text(au, encoding='utf-8')
    print('Updated e2e/audit/tool-audit.spec.ts')

# 6. ToolLayout.astro: Next step SEO workflow chaining bar
tl_p = ROOT / 'src/layouts/ToolLayout.astro'
tl = tl_p.read_text(encoding='utf-8')
if 'sb-next-step' not in tl:
    next_bar = '''      <nav class="sb-next-step" aria-label="Next step">
        <span class="sb-next-label">Next step:</span>
        <a href="/compressor/">Compress</a>
        <a href="/tools/converter/">Convert</a>
        <a href="/tools/resizer/">Resize</a>
        <a href="/tools/image-upscaler/">Upscale 2x/4x</a>
        <a href="/tools/screenshot-mockup/">Screenshot Mockup</a>
        <a href="/tools/image-to-pdf/">Image to PDF</a>
      </nav>
    </article>'''
    tl = tl.replace('    </article>', next_bar)
    tl = tl.replace(
        '</style>',
        '''  .sb-next-step { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 20px; padding: 14px 18px; background: var(--paper-2); border: 1px solid var(--line); border-radius: 12px; font-size: 14px; }
  .sb-next-label { font-weight: 700; color: var(--ink); }
  .sb-next-step a { color: var(--cobalt); font-weight: 600; text-decoration: none; padding: 4px 10px; background: var(--card); border: 1px solid var(--line); border-radius: 8px; }
  .sb-next-step a:hover { border-color: var(--cobalt); }
</style>''',
    )
    tl_p.write_text(tl, encoding='utf-8')
    print('Added Next step workflow chaining to ToolLayout.astro')

# 7. Layout.astro: wire initHumanAnalytics()
la_p = ROOT / 'src/layouts/Layout.astro'
la = la_p.read_text(encoding='utf-8')
if 'initHumanAnalytics' not in la:
    la = la.replace('</body>', '<script>\n  import { initHumanAnalytics } from "../lib/analytics";\n  initHumanAnalytics();\n</script>\n</body>')
    la_p.write_text(la, encoding='utf-8')
    print('Wired initHumanAnalytics in Layout.astro')

# 8. migrations/0001_analytics.sql
mig_dir = ROOT / 'migrations'
mig_dir.mkdir(exist_ok=True)
(mig_dir / '0001_analytics.sql').write_text(
    '''CREATE TABLE IF NOT EXISTS daily_stats (
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  event TEXT NOT NULL,
  country TEXT NOT NULL,
  humans INTEGER NOT NULL DEFAULT 0,
  bots INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, path, event, country)
);
''',
    encoding='utf-8',
)
print('Created migrations/0001_analytics.sql')
