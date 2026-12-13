from pathlib import Path

p = Path('/Volumes/Arhan/Antigravity/toolboximage.com/src/i18n/translations.ts')
lines = p.read_text(encoding='utf-8').splitlines(True)

header = [
    "export type LangCode = 'en';\n",
    "\n",
    "export const LANG_CODES: LangCode[] = ['en'];\n",
    "\n",
    "export const LANG_INFO: Record<LangCode, { label: string; flag: string }> = {\n",
    "  en: { label: 'English', flag: '🇬🇧' },\n",
    "};\n",
    "\n",
    "export type TranslationSection = 'nav' | 'footer' | 'hero' | 'features' | 'tools' | 'steps' | 'faq' | 'cta' | 'lang' | 'meta';\n",
    "\n",
]

# Find lines 26 ('export const t...') through 955 ('  },')
start_idx = next(i for i, l in enumerate(lines) if l.startswith('export const t:'))
es_idx = next(i for i, l in enumerate(lines) if l.startswith('  es: {'))
en_lines = lines[start_idx:es_idx]

new_lines = header + en_lines + ['};\n']
p.write_text(''.join(new_lines), encoding='utf-8')
print(f'Truncated translations.ts: {len(lines)} -> {len(new_lines)} lines')
