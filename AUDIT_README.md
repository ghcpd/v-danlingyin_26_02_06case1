# Documentation Audit — Reviewer Guide

What was reviewed

- The project README and source file `input.ts`.
- Goal: identify exported features that lacked documentation and add concise usage guidance.

Missing documentation that was found and fixed

- `setCache` — store value with TTL (added to README under "Cache API").
- `getCache` — retrieve value or `null` when missing/expired (added to README).
- `CacheOptions` — interface for TTL (documented in README).
- `clearCache` — clears module-scoped cache (documented in README).

How to confirm completeness

1. Open [input.ts](input.ts) and list exported symbols: `CacheOptions`, `setCache`, `getCache`, `clearCache`.
2. Open [README.md](README.md) and confirm there is a **Cache API** section covering each symbol.
3. Verify examples in README use the same function names and parameter shapes as `input.ts` (TS examples).
4. Run basic manual validation:

```bash
node -e "console.log('Manual review: open README.md and input.ts')"
```

Notes for reviewers

- This audit only covers missing documentation (not incorrect or outdated docs).
- No code changes were made — only documentation files were added or updated.

Files added/updated in this audit

- README_backup.md — original README saved unchanged.
- README.md — updated with Cache API docs and examples.
- report.json — machine-readable audit summary.
- doc_validation.md — mapping of changes to code.
- AUDIT_README.md — this guide.
