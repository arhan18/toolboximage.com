# Retry 2: Fix `src/lib/svg-optimizer.test.ts`

Output file: `src/lib/svg-optimizer.test.ts`

In `preserves geometry while removing editor metadata`, remove `expect(result.data).not.toContain("<title>");` (since `<title>` is an accessibility element, not editor metadata) and assert `expect(result.data).not.toContain("inkscape:");` instead. Keep everything else identical.
