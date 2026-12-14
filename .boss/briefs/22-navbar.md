# Task: Complete ground-up Sketchbook redesign of `src/components/nav/Navbar.astro`

Output file: `src/components/nav/Navbar.astro`

Build a clean, single-row Sketchbook top navigation bar matching `hf-A-home.jpg`:
- Props: `interface Props { currentPath?: string; lang?: string; }` (ignore `lang` or keep optional).
- Import `ThemeToggle` from `'../theme/ThemeToggle.astro'`.
- Outer `<header class="sb-nav">` on `var(--paper)` with `border-bottom: 1px solid var(--line)`.
- Inner `<nav class="sb-nav-inner" aria-label="Main navigation">` (`max-width: 1120px; margin: 0 auto; padding: 0 20px; height: 68px; display: flex; align-items: center; justify-content: space-between; gap: 16px;`):
  - Left: `<a href="/" class="sb-brand">` with a 28x28 rounded-square cobalt `#1F3FD1` SVG icon (two horizontal white bars) + `<span>toolbox image</span>` in `Bricolage Grotesque` 800.
  - Center `<div class="sb-nav-links">`: 4 clean links (`Tools` -> `/image-tools/`, `Blog` -> `/blog/`, `Guides` -> `/blog/`, `About` -> `/about/`), highlighting active route.
  - Right `<div class="sb-nav-actions">`: `<a href="/image-tools/" class="sb-btn-outline">All tools</a>` (`border: 1.5px solid var(--ink); background: var(--card); color: var(--ink); border-radius: 10px; padding: 7px 15px; font-weight: 600; font-size: 14px; text-decoration: none;`) + `<ThemeToggle />`.
- Responsive on mobile (`<= 640px`): hide center links or wrap cleanly without horizontal overflow.
