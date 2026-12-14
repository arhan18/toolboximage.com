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
# Task: Update `src/components/compressor/ImageToolsLinks.astro`

Output file: `src/components/compressor/ImageToolsLinks.astro`

Remove `{ href: '/tools/flipper/', label: 'Flip Image', desc: 'Flip horizontally, vertically, or both' },` from `imageTools`. Keep everything else identical to the original file:

```astro
---
import Reveal from '../shared/Reveal.astro';

interface Props {
  currentPath: string;
}

const { currentPath } = Astro.props;

const imageTools = [
  { href: '/compress-jpeg/', label: 'Compress JPEG', desc: 'Optimize JPEG images with mozJPEG' },
  { href: '/compress-png/', label: 'Compress PNG', desc: 'Lossless and lossy PNG compression' },
  { href: '/compress-webp/', label: 'Compress WebP', desc: 'WebP optimization with libwebp' },
  { href: '/compress-avif/', label: 'Compress AVIF', desc: 'AVIF encoding with the AV1 codec' },
  { href: '/image-compressor/', label: 'Image Compressor', desc: 'All-in-one image compression' },
  { href: '/compress-for-email/', label: 'Email Compressor', desc: 'Compress images for email attachments' },
  { href: '/compress-for-whatsapp/', label: 'WhatsApp Compressor', desc: 'Optimize images for WhatsApp sharing' },
  { href: '/compress-for-instagram/', label: 'Instagram Compressor', desc: 'Resize and compress for Instagram' },
  { href: '/tools/resizer/', label: 'Resize Image', desc: 'Resize to exact dimensions or aspect ratios' },
  { href: '/tools/cropper/', label: 'Crop Image', desc: 'Crop with preset ratios or freeform' },
  { href: '/tools/converter/', label: 'Convert Image', desc: 'Convert between JPEG, PNG, WebP, AVIF' },
  { href: '/tools/rotator/', label: 'Rotate Image', desc: 'Rotate 90°, 180°, 270°, or custom angle' },
  { href: '/tools/flipper/', label: 'Flip Image', desc: 'Flip horizontally, vertically, or both' },
  { href: '/jpeg-vs-png-compression/', label: 'JPEG vs PNG', desc: 'Compare JPEG and PNG compression formats' },
];
---

<section class="band band-soft image-tools-links">
  <div class="container stack stack-3xl">
    <Reveal>
      <h2 class="text-display-md links-title">All image tools</h2>
      <p class="text-body-md links-lead">
        Compress, resize, crop, convert, and more — all in your browser.
      </p>
    </Reveal>
    <div class="links-grid">
      {imageTools.filter((l) => l.href !== currentPath).map((link, i) => (
        <Reveal delay={i * 40}>
          <a href={link.href} class="link-card">
            <h3 class="text-display-sm link-card-title">{link.label}</h3>
            <p class="text-body-sm link-card-desc">{link.desc}</p>
          </a>
        </Reveal>
      ))}
    </div>
  </div>
</section>

<style>
  .image-tools-links {
    position: relative;
  }

  .links-title {
    margin: 0;
  }

  .links-lead {
    color: var(--color-body);
    margin: var(--space-xs) 0 0;
    max-width: 48ch;
  }

  .links-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: var(--space-md);
  }

  .link-card {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    padding: var(--space-lg);
    background-color: var(--color-canvas);
    border: 1px solid var(--color-hairline);
    border-radius: var(--radius-md);
    text-decoration: none;
    transition:
      transform var(--dur-base) var(--ease-out-quart),
      box-shadow var(--dur-base) var(--ease-out-quart),
      border-color var(--dur-base) var(--ease-out-quart);
  }

  .link-card:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-2);
    border-color: var(--color-hairline-strong);
  }

  .link-card-title {
    margin: 0;
    color: var(--color-link);
    font-size: var(--text-body-md);
    font-weight: var(--weight-semibold);
  }

  .link-card-desc {
    margin: 0;
    color: var(--color-body);
    font-size: var(--text-body-sm);
  }

  @media (max-width: 1023px) {
    .links-grid { grid-template-columns: repeat(3, 1fr); }
  }

  @media (max-width: 600px) {
    .links-grid { grid-template-columns: repeat(2, 1fr); }
  }
</style>
```
