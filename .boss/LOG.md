# Boss Mode log

## Runs
| Task | Model | Tries | Result | Seconds | Files | Notes |
|---|---|---|---|---|---|---|
| 01 tool-audit spec | muse-ember-1.1-free | 1 | OK | 55 | e2e/audit/tool-audit.spec.ts | tsc+check clean |
| 02/03 HTML mockups | all opencode free | 4 each | FAILED (timeouts + provider errors) | - | none | replaced by Higgsfield mockups |
| 94 exam-encode DPI | explabs gpt-6-luna:free | chain | OK | 40 | src/lib/exam-encode.ts | native free models timed out |
| 95 exam tool ids | explabs gpt-6-luna:free | 2 | OK | 44 | src/components/tools/ExamPhotoTool.astro | first run: whole chain timed out |
| 96 exam page body | explabs deepseek-v4.1-flash:free | chain | OK | 85 | src/components/exam/ExamPageBody.astro | |
| 97 exam hub | explabs gpt-6-luna:free | chain | OK | 40 | src/pages/exam-photo-signature-size.astro | |
| 98 tool info section | explabs gpt-6-luna:free | 1 | OK | 24 | src/components/seo/ToolInfoSection.astro | |
