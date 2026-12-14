# Retry: Fix `AppShell.astro` import path in `src/layouts/ToolLayout.astro`

Output file: `src/layouts/ToolLayout.astro`

Change `import AppShell from "../components/AppShell.astro";` to `import AppShell from "../components/layout/AppShell.astro";`. Keep everything else identical.
