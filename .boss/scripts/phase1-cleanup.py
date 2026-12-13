import re
from pathlib import Path

ROOT = Path('/Volumes/Arhan/Antigravity/toolboximage.com')

# 1. Simplify src/i18n/translations.ts to English-only
tr_path = ROOT / 'src/i18n/translations.ts'
tr_text = tr_path.read_text(encoding='utf-8')
m = re.search(r"export const t: Record<LangCode, Record<string, string>> = \{\n  en: (\{.*?\n  \}),\n  es:", tr_text, re.DOTALL)
if m:
    en_block = m.group(1)
    new_tr = (
        "export type LangCode = 'en';\n\n"
        "export const LANG_CODES: LangCode[] = ['en'];\n\n"
        "export const LANG_INFO: Record<LangCode, { label: string; flag: string }> = {\n"
        "  en: { label: 'English', flag: '🇬🇧' },\n"
        "};\n\n"
        "export type TranslationSection = 'nav' | 'footer' | 'hero' | 'features' | 'tools' | 'steps' | 'faq' | 'cta' | 'lang' | 'meta';\n\n"
        f"export const t: Record<LangCode, Record<string, string>> = {{\n  en: {en_block},\n}};\n"
    )
    tr_path.write_text(new_tr, encoding='utf-8')
    print('Updated src/i18n/translations.ts')
else:
    print('WARNING: could not match en block in translations.ts')

# 2. Remove 4 tool configs from src/lib/tools.ts
tools_path = ROOT / 'src/lib/tools.ts'
tools_text = tools_path.read_text(encoding='utf-8')
for tid in ['avif-to-jpg', 'flipper', 'watermark-remover', 'text-to-image']:
    tools_text = re.sub(
        rf"  \{{\n    id: '{tid}',\n.*?\n  \}},\n",
        '',
        tools_text,
        flags=re.DOTALL,
    )
tools_path.write_text(tools_text, encoding='utf-8')
print('Updated src/lib/tools.ts')

# 3. Clean src/pages/tools/[tool].astro
tool_page_path = ROOT / 'src/pages/tools/[tool].astro'
tp = tool_page_path.read_text(encoding='utf-8')
tp = tp.replace("import FlipperTool from '../../components/tools/FlipperTool.astro';\n", '')
tp = tp.replace("import TextToImageTool from '../../components/tools/TextToImageTool.astro';\n", '')
tp = tp.replace("        ) : tool.id === 'flipper' ? (\n          <><FlipperTool /><ToolSeoContent toolId=\"flipper\" lang=\"en\" /></>\n", '')
tp = tp.replace("        ) : tool.id === 'avif-to-jpg' ? (\n          <><ConverterTool /><ToolSeoContent toolId=\"avif-to-jpg\" lang=\"en\" /></>\n", '')
tp = tp.replace("        ) : tool.id === 'text-to-image' ? (\n          <><TextToImageTool /><ToolSeoContent toolId=\"text-to-image\" lang=\"en\" /></>\n", '')
tool_page_path.write_text(tp, encoding='utf-8')
print('Updated src/pages/tools/[tool].astro')
