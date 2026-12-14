# Task: Strip `<sodipodi:...>` and `<inkscape:...>` elements in `src/lib/svg-optimizer.ts`

Output file: `src/lib/svg-optimizer.ts`

In `stripMetadata(svg: string)`, add these two lines to strip `<sodipodi:...>` and `<inkscape:...>` elements (both self-closing and paired) in addition to the existing replacements:
```ts
    .replace(/<(?:sodipodi|inkscape):[a-zA-Z0-9_-]+(?:\s[^>]*)?\/>/gi, "")
    .replace(/<(?:sodipodi|inkscape):[a-zA-Z0-9_-]+(?:\s[^>]*)?>[\s\S]*?<\/(?:sodipodi|inkscape):[a-zA-Z0-9_-]+>/gi, "")
```
Keep all other functions and exports identical.
