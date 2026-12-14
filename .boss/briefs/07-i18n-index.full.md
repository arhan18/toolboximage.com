IMPORTANT: Do NOT call any tools, do NOT read files, and do NOT run shell commands. Output ONLY exact === FILE: relative/path.ext === ... === END === blocks as plain text.

# Worker rules
- Output format per file, nothing else outside blocks:
  === FILE: relative/path.ext ===
  <full file contents>
  === END ===
- Write only the files named in the brief. Full file contents, no diffs, no "rest unchanged".
- Use exactly the imports, interfaces, and copy given in the brief. Invent nothing.
- Stack: Astro 7 + TypeScript (strict) + Tailwind v4. Playwright for e2e tests. Client JS in <script> tags inside .astro files.
- Design: use only the tokens/CSS variables from DESIGN.md (colors, fonts, spacing). No raw hex or arbitrary px in components.
- Accessibility: semantic HTML, one h1 per page, alt text on images, visible focus states, WCAG AA contrast, buttons are <button>, links are <a>/<Link>.
- Real copy only: use the exact text given in the brief. Never invent business names, phone numbers, prices, or testimonials.
- Banned: lorem ipsum, TODO, FIXME, placeholder, "your text here", console.log leftovers.
# Task: Simplify `src/i18n/index.ts` to English-only + missing fallback keys

Output file: `src/i18n/index.ts`

Keep all existing exported symbols (`LangCode`, `LANG_CODES`, `LANG_INFO`, `NOINDEX_TRANSLATIONS`, `getLangFromUrl`, `useTranslations`, `removeLangPrefix`, `langPath`, `translatePath`, `currentLangFromPath`, `localeFromLang`, `dirFromLang`, `ogLocaleFromLang`) compatible with the rest of the codebase, but simplify to English-only (`'en'`).
In `useTranslations`, merge `CREATOR_I18N_FALLBACK` and add these fallback keys so no raw i18n keys ever appear:
- `'artFilter.apply': 'Apply Filter'`
- `'artFilter.strength': 'Strength'`
- `'artFilter.original': 'Original'`
- `'artFilter.result': 'Result'`
- `'artFilter.downloadBtn': 'Download'`
- `'dimensionChecker.landscape': 'Landscape'`
- `'dimensionChecker.portrait': 'Portrait'`
- `'dimensionChecker.square': 'Square'`
- `'dimensionChecker.matchLabel': 'Platform Match'`
- `'aspectRatio.landscape': 'Landscape'`
- `'aspectRatio.portrait': 'Portrait'`
- `'aspectRatio.square': 'Square'`

Original `src/i18n/index.ts`:
```ts
import { t, type LangCode, LANG_CODES, LANG_INFO } from './translations';
import { CREATOR_TOOL_CONFIGS } from '../lib/tools/creator-tool-configs';

export type { LangCode };
export { LANG_CODES, LANG_INFO };

const CREATOR_I18N_FALLBACK: Record<string, string> = Object.fromEntries(
  Object.values(CREATOR_TOOL_CONFIGS).flatMap((tool) => [
    [`tools.${tool.id}`, tool.name],
    [`tools.${tool.id}Desc`, tool.description],
  ]),
);

export const NOINDEX_TRANSLATIONS = true;

export function getLangFromUrl(_url: URL): LangCode {
  return 'en';
}

export function useTranslations(_lang: LangCode = 'en') {
  const dict = t.en;
  return (key: string): string => dict[key] || FALLBACK_KEYS[key] || CREATOR_I18N_FALLBACK[key] || key;
}

export function removeLangPrefix(path: string): string {
  return path.replace(/^\/en(?=\/|$)/, '') || '/';
}

export function langPath(_lang: LangCode, path: string): string {
  return path || '/';
}

export function translatePath(path: string, _fromLang: LangCode, _toLang: LangCode): string {
  return removeLangPrefix(path.startsWith('/') ? path : `/${path}`);
}

export function currentLangFromPath(_path: string): LangCode {
  return 'en';
}

export function localeFromLang(_lang: LangCode): string {
  return 'en-US';
}

export function dirFromLang(_lang: LangCode): 'ltr' | 'rtl' {
  return 'ltr';
}

export function ogLocaleFromLang(_lang: LangCode): string {
  return 'en_US';
}
```
