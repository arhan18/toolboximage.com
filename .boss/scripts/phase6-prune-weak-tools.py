from pathlib import Path
import re

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

PRUNE_IDS = [
    'art-filter', 'meme-generator', 'qr-code-generator', 'sharpen',
    'blur-image', 'denoiser', 'color-correction', 'signature',
    'batch-renamer', 'dominant-color-extractor', 'image-to-base64',
    'aspect-ratio-calculator', 'image-dimension-checker',
]

PRUNE_COMPONENTS = [
    'ArtFilterTool.astro', 'MemeGeneratorTool.astro', 'QrCodeGeneratorTool.astro',
    'SharpenTool.astro', 'BlurImageTool.astro', 'DenoiseImageTool.astro',
    'ColorCorrectionTool.astro', 'SignatureTool.astro', 'BatchRenamerTool.astro',
    'DominantColorExtractorTool.astro', 'ImageToBase64Tool.astro',
    'AspectRatioTool.astro', 'ImageDimensionCheckerTool.astro',
]

# 1. Delete component files
for name in PRUNE_COMPONENTS:
    p = ROOT / 'src/components/tools' / name
    if p.exists():
        p.unlink()
        print(f'Deleted {name}')

# 2. Remove from src/lib/tools.ts
tools_p = ROOT / 'src/lib/tools.ts'
tt = tools_p.read_text(encoding='utf-8')
for tid in PRUNE_IDS:
    tt = re.sub(rf"  \{{\n    id: '{tid}',\n.*?\n  \}},\n", '', tt, flags=re.DOTALL)
tools_p.write_text(tt, encoding='utf-8')
print('Pruned src/lib/tools.ts')

# 3. Remove from src/types/index.ts
types_p = ROOT / 'src/types/index.ts'
ty = types_p.read_text(encoding='utf-8')
for tid in PRUNE_IDS:
    ty = ty.replace(f"  | '{tid}'\n", '')
types_p.write_text(ty, encoding='utf-8')
print('Pruned src/types/index.ts')

# 4. Remove from src/pages/tools/[tool].astro
tp_p = ROOT / 'src/pages/tools/[tool].astro'
tp = tp_p.read_text(encoding='utf-8')
for comp in PRUNE_COMPONENTS:
    base = comp.replace('.astro', '')
    tp = re.sub(rf"import {base} from '.*?';\n", '', tp)
for tid in PRUNE_IDS:
    tp = re.sub(rf"        \) : tool\.id === '{tid}' \? \(\n.*?\n", '', tp)
tp_p.write_text(tp, encoding='utf-8')
print('Pruned src/pages/tools/[tool].astro')

# 5. Remove from e2e/audit/tool-audit.spec.ts
audit_p = ROOT / 'e2e/audit/tool-audit.spec.ts'
au = audit_p.read_text(encoding='utf-8')
au_lines = [l for l in au.splitlines(True) if not any(f'/tools/{tid}/' in l for tid in PRUNE_IDS)]
audit_p.write_text(''.join(au_lines), encoding='utf-8')
print('Pruned e2e/audit/tool-audit.spec.ts')

# 6. Append 301 redirects to public/_redirects
redir_p = ROOT / 'public/_redirects'
rd = redir_p.read_text(encoding='utf-8')
extra_redirects = [
    '/tools/blur-image /tools/image-redactor/ 301',
    '/tools/blur-image/* /tools/image-redactor/ 301',
    '/tools/signature /tools/resizer/ 301',
    '/tools/signature/* /tools/resizer/ 301',
    '/tools/dominant-color-extractor /tools/color-picker/ 301',
    '/tools/dominant-color-extractor/* /tools/color-picker/ 301',
    '/tools/image-dimension-checker /tools/metadata/ 301',
    '/tools/image-dimension-checker/* /tools/metadata/ 301',
]
for tid in ['art-filter', 'meme-generator', 'qr-code-generator', 'sharpen', 'denoiser', 'color-correction', 'batch-renamer', 'image-to-base64', 'aspect-ratio-calculator']:
    extra_redirects.append(f'/tools/{tid} /image-tools/ 301')
    extra_redirects.append(f'/tools/{tid}/* /image-tools/ 301')

for line in extra_redirects:
    if line not in rd:
        rd += '\n' + line
redir_p.write_text(rd.strip() + '\n', encoding='utf-8')
print('Updated public/_redirects')
