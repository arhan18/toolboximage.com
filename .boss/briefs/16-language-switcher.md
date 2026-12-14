# Task: Simplify `src/components/ui/LanguageSwitcher.astro` to English-only no-op

Output file: `src/components/ui/LanguageSwitcher.astro`

Output an empty no-op component so Navbar and Footer compile without rendering a language switcher:
```astro
---
interface Props {
  variant?: 'nav' | 'footer';
}
const _props = Astro.props;
---
```
