# ToolBox Image — Design System (Sketchbook)

Approved direction based on `.boss/DESIGN-DRAFT.md` and Higgsfield mockups (`.boss/mockups/hf-A-home.jpg`, `hf-B-tool.jpg`, `hf-C-blog.jpg`).

## 1. Visual Direction
- **Family:** Sketchbook — warm paper surface, crisp ink text, cobalt primary action, sunflower highlighter swipe, coral hand-written margin notes, browser-frame demos.
- **Hard bans:** Zero gradients, zero glassmorphism, zero neon glows, zero stock photos, zero fake testimonials.

## 2. Color Tokens (`src/styles/global.css`)

### Light Theme (Default)
| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F7F5EE` | Page background |
| `--paper-2` | `#EFECE2` | Alt band, tool settings panel |
| `--card` | `#FFFFFF` | Cards, tool workspace |
| `--ink` | `#16181D` | Headings, primary body |
| `--ink-2` | `#3F4450` | Secondary text |
| `--ink-3` | `#5E6470` | Meta text, captions |
| `--line` | `#E4E0D4` | Hairline borders |
| `--line-strong` | `#C9C3B2` | Hover/active borders |
| `--cobalt` | `#1F3FD1` | Primary buttons, links, focus ring |
| `--cobalt-700` | `#1832A8` | Primary hover |
| `--cobalt-soft` | `#E8EDFB` | Active chip/badge fill |
| `--sun` | `#FFD84D` | Highlighter swipe, "new" badges (background only) |
| `--coral` | `#E4572E` | Hand-written notes and arrows only |
| `--ok` | `#1E7A46` | Success, "saved 62%" |
| `--ok-soft` | `#E6F4EC` | Success badge background |
| `--err` | `#C42B2B` | Error text |
| `--err-soft` | `#FDECEC` | Error background |

### Dark Theme (`[data-theme="dark"]`)
| Token | Hex | Role |
|---|---|---|
| `--paper` | `#141518` | Warm charcoal page background |
| `--paper-2` | `#1C1E23` | Alt band, tool settings panel |
| `--card` | `#22252B` | Cards, tool workspace |
| `--ink` | `#F4F2EB` | Headings, primary body |
| `--ink-2` | `#C2C0B8` | Secondary text |
| `--ink-3` | `#8F8E87` | Meta text, captions |
| `--line` | `#31343D` | Hairline borders |
| `--line-strong` | `#454955` | Hover/active borders |
| `--cobalt` | `#5C7CFA` | Primary buttons, links, focus ring |
| `--cobalt-700` | `#748FFC` | Primary hover |
| `--cobalt-soft` | `#1E2749` | Active chip/badge fill |
| `--sun` | `#E6BF35` | Highlighter swipe (background only, dark `--ink` text `#16181D`) |
| `--coral` | `#FF7852` | Hand-written notes and arrows only |
| `--ok` | `#38B26A` | Success |
| `--ok-soft` | `#142D1F` | Success badge background |
| `--err` | `#F06565` | Error text |
| `--err-soft` | `#361919` | Error background |

**Contrast rule:** All text meets WCAG AA (>= 4.5:1). `--sun` is background-only with dark ink (`#16181D`). `--coral` is reserved strictly for hand-written notes and arrows.

## 3. Typography
- **Headings:** `Bricolage Grotesque` (800 display/`h1`, 700 `h2`/`h3`), tight tracking (`-0.025em`).
- **Body / UI:** `DM Sans` (400, 500, 600).
- **Technical / Metrics:** `JetBrains Mono` (400, 500, `tabular-nums`) for file sizes, dimensions, and savings percentages.
- **Hand-written margin notes:** `Excalifont` (fallback `Caveat`), `<= 6` words, `--coral`, `-2deg` tilt.
- **Loading:** Self-hosted `.woff2` or Google Fonts with `font-display: swap` and preloaded critical faces.

## 4. Layout & Spacing
- **Container:** `max-width: 1200px`, centered, `16px`–`24px` horizontal padding.
- **Section rhythm:** `64px`–`96px` desktop, `40px`–`56px` mobile.
- **Scale:** `8px` spacing grid.
- **Surfaces:** `1px solid var(--line)`, `10px`–`14px` border radius, subtle paper-offset shadow (`0 1px 0 var(--line)` / `0 2px 8px rgb(22 24 29 / 0.05)`).

## 5. Core Screens
1. **Home (`/`):**
   - Single-row nav: Logo, Tools link/dropdown, Blog link, Theme toggle (no language switcher).
   - Hero `h1`: "Every image tool you need. Nothing leaves your device." with "Nothing leaves your device." highlighted in `--sun`.
   - Browser-framed interactive drop zone with coral Excalifont note "try it, no upload".
   - Tools grid in 5 groups: **Compress**, **Convert**, **Resize & Crop**, **Edit**, **Analyze** (Creator Safe-Zone tools grouped under Resize & Crop or a dedicated Creator strip).
   - Zero ads on Home.
2. **Tool Workspace (`/compressor/`, `/tools/<slug>/`):**
   - Unified `ToolWorkspace` two-column layout on desktop (stacked on mobile): left = live preview + before/after comparison slider (when applicable); right = `--paper-2` settings panel.
   - Clear result bar: `old size -> new size`, `% saved` in `--ok` JetBrains Mono, and cobalt `Download` button.
   - No duplicate "Live Live" status badge.
   - SEO content + FAQ below workspace. Zero ads on tool pages.
3. **Blog (`/blog/`, `/blog/<slug>/`):**
   - Clean list with category chips and one featured post card.
   - `68ch` readable article column.
   - Ads ONLY on blog pages: at most 2 fixed-height reserved slots (to prevent CLS), clearly labelled "Advertisement".

## 6. Accessibility & Motion
- Respect `prefers-reduced-motion: reduce`.
- `2px solid var(--cobalt)` `focus-visible` ring on all interactive elements.
- Skip-to-content link, keyboard-accessible before/after slider and drop zone.
- Zero horizontal scroll from `320px` to `1920px`.
