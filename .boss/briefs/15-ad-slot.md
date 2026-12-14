# Task: Create `src/components/blog/AdSlot.astro`

Output file: `src/components/blog/AdSlot.astro`

Create a fixed-height labelled blog-only AdSense slot component:
```astro
---
interface Props {
  slotId?: string;
  label?: string;
}

const { slotId = '', label = 'Advertisement' } = Astro.props;
---

<aside class="ad-slot" aria-label={label}>
  <span class="ad-slot-label">{label}</span>
  {slotId ? (
    <ins
      class="adsbygoogle"
      style="display:block"
      data-ad-client="ca-pub-8576044511592722"
      data-ad-slot={slotId}
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
  ) : null}
</aside>
```
