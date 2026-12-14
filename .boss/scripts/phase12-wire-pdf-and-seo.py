from pathlib import Path

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. src/types/index.ts
types_p = ROOT / 'src/types/index.ts'
ty = types_p.read_text(encoding='utf-8')
if "'split-pdf'" not in ty:
    ty = ty.replace("  | 'image-to-pdf'\n", "  | 'image-to-pdf'\n  | 'split-pdf'\n  | 'pdf-to-image'\n")
    types_p.write_text(ty, encoding='utf-8')
    print('Updated src/types/index.ts')

# 2. src/lib/tools.ts
tools_p = ROOT / 'src/lib/tools.ts'
tt = tools_p.read_text(encoding='utf-8')
if "'split-pdf'" not in tt:
    pdf_entries = """  {
    id: 'split-pdf',
    name: 'Split PDF',
    shortName: 'Split PDF',
    description: 'Extract pages or ranges from a PDF locally in your browser — free, no uploads',
    icon: 'convert',
    path: '/tools/split-pdf/',
    category: 'convert',
    status: 'live',
    inputFormats: ['application/pdf'],
    outputFormats: ['PDF'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },
  {
    id: 'pdf-to-image',
    name: 'PDF to Image',
    shortName: 'PDF to Image',
    description: 'Convert PDF pages to high-res PNG or JPEG images locally in your browser',
    icon: 'image',
    path: '/tools/pdf-to-image/',
    category: 'convert',
    status: 'live',
    inputFormats: ['application/pdf'],
    outputFormats: ['PNG', 'JPEG'],
    maxInputs: 1,
    steps: ['upload', 'configure', 'process', 'results'],
  },
"""
    tt = tt.replace('export const tools: ToolConfig[] = [\n', 'export const tools: ToolConfig[] = [\n' + pdf_entries)
    tools_p.write_text(tt, encoding='utf-8')
    print('Updated src/lib/tools.ts')

# 3. src/pages/tools/[tool].astro
tp_p = ROOT / 'src/pages/tools/[tool].astro'
tp = tp_p.read_text(encoding='utf-8')
if 'SplitPdfTool' not in tp:
    tp = tp.replace(
        "import ToolSeoContent from '../../components/seo/ToolSeoContent.astro';",
        "import SplitPdfTool from '../../components/tools/SplitPdfTool.astro';\nimport PdfToImageTool from '../../components/tools/PdfToImageTool.astro';\nimport ToolSeoContent from '../../components/seo/ToolSeoContent.astro';",
    )
    tp = tp.replace(
        "        ) : tool.id === 'image-to-pdf' ? (\n          <><ImageToPdfTool /><ToolSeoContent toolId=\"image-to-pdf\" lang=\"en\" /></>\n",
        "        ) : tool.id === 'image-to-pdf' ? (\n          <><ImageToPdfTool /><ToolSeoContent toolId=\"image-to-pdf\" lang=\"en\" /></>\n        ) : tool.id === 'split-pdf' ? (\n          <><SplitPdfTool /><ToolSeoContent toolId=\"split-pdf\" lang=\"en\" /></>\n        ) : tool.id === 'pdf-to-image' ? (\n          <><PdfToImageTool /><ToolSeoContent toolId=\"pdf-to-image\" lang=\"en\" /></>\n",
    )
    tp_p.write_text(tp, encoding='utf-8')
    print('Updated src/pages/tools/[tool].astro')

# 4. HomeContent.astro & image-tools.astro
hc_p = ROOT / 'src/components/home/HomeContent.astro'
hc = hc_p.read_text(encoding='utf-8')
if '/tools/split-pdf/' not in hc:
    hc = hc.replace(
        '  { name: "Image to PDF", category: "convert", categoryLabel: "Convert", href: "/tools/image-to-pdf/", description: "Combine images into a clean, shareable PDF." },\n',
        '  { name: "Image to PDF", category: "convert", categoryLabel: "Convert", href: "/tools/image-to-pdf/", description: "Combine images into a clean, shareable PDF." },\n  { name: "Split PDF", category: "convert", categoryLabel: "Convert", href: "/tools/split-pdf/", description: "Extract PDF pages locally with zero uploads." },\n  { name: "PDF to Image", category: "convert", categoryLabel: "Convert", href: "/tools/pdf-to-image/", description: "Convert PDF pages to PNG or JPEG locally." },\n',
    )
    hc_p.write_text(hc, encoding='utf-8')
    print('Updated HomeContent.astro')

it_p = ROOT / 'src/pages/image-tools.astro'
it = it_p.read_text(encoding='utf-8')
if '/tools/split-pdf/' not in it:
    it = it.replace(
        "  { name: 'Image to PDF', href: '/tools/image-to-pdf/', cat: 'convert' },\n",
        "  { name: 'Image to PDF', href: '/tools/image-to-pdf/', cat: 'convert' },\n  { name: 'Split PDF', href: '/tools/split-pdf/', cat: 'convert' },\n  { name: 'PDF to Image', href: '/tools/pdf-to-image/', cat: 'convert' },\n",
    )
    it_p.write_text(it, encoding='utf-8')
    print('Updated image-tools.astro')
