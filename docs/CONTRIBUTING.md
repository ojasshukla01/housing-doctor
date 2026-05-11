# Contributing

## Before you start

1. Read [CODE_CONVENTIONS.md](./CODE_CONVENTIONS.md) (naming, headers, logging).
2. Read [SECURITY.md](./SECURITY.md) (secrets, logging, reporting).
3. For legal-facing or disclaimer copy, align with
   [COMPLIANCE_AND_LEGAL.md](./COMPLIANCE_AND_LEGAL.md).

## Workflow

1. Branch from `main` (or the active release branch agreed by maintainers).
2. Make **focused** changes; avoid unrelated refactors in the same PR.
3. New or header-less files under `src/`: run `npm run docs:file-headers`
   (idempotent).
4. Run locally:
   - `npm run lint`
   - `npm test`
   - `npm run build`
   - For UI flows: `npm run test:e2e` (or targeted `*.spec.ts`). On CI, only **Chromium**
     projects run (see `playwright.config.ts`). For **Mobile Safari** and **Tablet** locally,
     run `npx playwright install webkit` first.
5. Open a PR with:
   - **What** changed and **why**
   - **Risk** (data migration, auth, PII)
   - Screenshots for visible UI changes where helpful

## Database

- Add a migration under `supabase/migrations/` and describe upgrade/downgrade
  thinking in the PR.

## Generated artifacts

Do not commit:

- `.next/`, `node_modules/`, `.env.local`
- `test-results/`, `playwright-report/` (Playwright output)

These are listed in `.gitignore`.
