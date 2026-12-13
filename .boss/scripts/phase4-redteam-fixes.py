from pathlib import Path
import re

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. svg-optimizer.ts: strip <sodipodi:...> and <inkscape:...> elements
svg_lib = ROOT / 'src/lib/svg-optimizer.ts'
s = svg_lib.read_text(encoding='utf-8')
if '<(?:sodipodi|inkscape):' not in s:
    s = s.replace(
        '.replace(/sodipodi:[a-zA-Z0-9_-]+="[^"]*"/g, "");',
        '.replace(/sodipodi:[a-zA-Z0-9_-]+="[^"]*"/g, "")\n    .replace(/<(?:sodipodi|inkscape):[a-zA-Z0-9_-]+(?:\\s[^>]*)?\\/>/gi, "")\n    .replace(/<(?:sodipodi|inkscape):[a-zA-Z0-9_-]+(?:\\s[^>]*)?>[\\s\\S]*?<\\/(?:sodipodi|inkscape):[a-zA-Z0-9_-]+>/gi, "");',
    )
    svg_lib.write_text(s, encoding='utf-8')
    print('Fixed svg-optimizer.ts')

# 2. download.ts: sanitizeZipEntryName
dl_p = ROOT / 'src/lib/download.ts'
dl = dl_p.read_text(encoding='utf-8')
if 'sanitizeZipEntryName' not in dl:
    helper = (
        "export function sanitizeZipEntryName(name: string): string {\n"
        "  const cleaned = name\n"
        "    .replace(/[\\x00-\\x1f\\x7f]/g, '')\n"
        "    .replace(/^[a-zA-Z]:/, '')\n"
        "    .replace(/\\\\/g, '/');\n"
        "  const parts = cleaned.split('/').filter((seg) => seg && seg !== '.' && seg !== '..');\n"
        "  return parts.length ? parts[parts.length - 1] : 'file';\n"
        "}\n\n"
    )
    dl = dl.replace('export async function downloadAsZip', helper + 'export async function downloadAsZip')
    dl = dl.replace('const nameBytes = UTF8.encode(entry.name);', 'const nameBytes = UTF8.encode(sanitizeZipEntryName(entry.name));')
    dl_p.write_text(dl, encoding='utf-8')
    print('Fixed download.ts (Zip Slip)')

# 3. CompressorTool.astro: add data-ba-divider and data-ba-handle
comp_p = ROOT / 'src/components/tools/CompressorTool.astro'
comp = comp_p.read_text(encoding='utf-8')
if 'data-ba-divider' not in comp:
    comp = comp.replace('<div class="ba-divider"', '<div class="ba-divider" data-ba-divider')
    comp = comp.replace('<button class="ba-handle"', '<button class="ba-handle" data-ba-handle')
    comp_p.write_text(comp, encoding='utf-8')
    print('Fixed CompressorTool.astro (data-ba-divider / data-ba-handle)')

# 4. SVGOptimizerTool.astro: unshadow optimizeSvg + enable optimizeBtn
svg_tool = ROOT / 'src/components/tools/SVGOptimizerTool.astro'
st = svg_tool.read_text(encoding='utf-8')
st = st.replace('const optimizeSvg = async', 'const runOptimizeSvg = async')
st = st.replace('await optimizeSvg(', 'await runOptimizeSvg(')
st = st.replace('if (svgoReady && optimizeBtn) optimizeBtn.disabled = false;', 'if (optimizeBtn) optimizeBtn.disabled = false;')
svg_tool.write_text(st, encoding='utf-8')
print('Fixed SVGOptimizerTool.astro')

# 5. ImageToPdfTool.astro: escapeHtml + processing finally
pdf_p = ROOT / 'src/components/tools/ImageToPdfTool.astro'
pt = pdf_p.read_text(encoding='utf-8')
if 'escapeHtml' not in pt:
    pt = pt.replace(
        '<script>\n',
        "<script>\n  const escapeHtml = (s: string) => s.replace(/[&<>\"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', \"'\": '&#39;' }[c]!));\n",
        1,
    )
    pt = pt.replace('${item.file.name}', '${escapeHtml(item.file.name)}')
    pt = pt.replace('${n}', '${escapeHtml(n)}')
    pdf_p.write_text(pt, encoding='utf-8')
    print('Fixed ImageToPdfTool.astro (escapeHtml)')

# 6. tools/[tool].astro: guard dataUrlToBlob null match
tp_p = ROOT / 'src/pages/tools/[tool].astro'
tp = tp_p.read_text(encoding='utf-8')
tp = tp.replace(
    'const mime = parts[0].match(/:(.*?);/)![1];',
    "const m = parts[0].match(/:(.*?);/);\n      if (!m) return new Blob([], { type: 'image/png' });\n      const mime = m[1];",
)
tp_p.write_text(tp, encoding='utf-8')
print('Fixed tools/[tool].astro (dataUrlToBlob guard)')
