# Code conventions

Conventions for **naming**, **file layout**, **comments**, and **logging** in
this repository.

## Repository layout

| Path | Purpose |
|------|---------|
| `src/app/` | Next.js App Router — routes, layouts, `page.tsx`, API routes |
| `src/components/` | React components; `ui/` for design-system primitives |
| `src/content/` | Copy, dictionaries, platform strings (i18n source) |
| `src/db/` | Drizzle schema and DB client |
| `src/lib/` | Shared utilities (no React UI) |
| `src/__tests__/` | Vitest unit/integration tests |
| `e2e/` | Playwright end-to-end tests |
| `scripts/` | One-off and CI helper scripts (Node / tsx) |
| `supabase/migrations/` | SQL migrations (source of truth for remote DB) |

## Naming

- **React components**: `PascalCase.tsx` (for example `ExpertHelpForm.tsx`).
- **Hooks**: `use-thing.ts` (`use-*`) in `src/lib/` or next to feature as appropriate.
- **Utilities / server** (`src/lib/`): **`kebab-case.ts`**. Short conventional
  names (`cn.ts`, `csv.ts`, `i18n.ts`) are allowed.
- **Route segments** (App Router folders): **lowercase**, kebab-case when multi
  word (for example `expert-help`).
- **Tests**: `kebab-case.test.ts` / `.test.tsx` under `src/__tests__/`.
- **Env vars**: `SCREAMING_SNAKE_CASE`; document in `README.md` and
  `.env.local.example`.

Avoid bulk renames without updating every import (and running `npm test`).

## Adoption status (checklist)

| Goal | Status |
|------|--------|
| **`src/lib/` file names** | **Yes** — all use **kebab-case** (or short conventional `cn` / `csv` / `i18n`). |
| **Standard `@fileoverview` header on `src/**/*.ts(x)`** | **Yes** — batch applied; re-run `npm run docs:file-headers` on new files if needed. |
| **Custom one-line `@fileoverview` per module** | **Optional** — many files use the generic line from the script; tighten when you touch a file. |
| **`createLogger` everywhere** | **No** — adopt when touching server code. |
| **Markdown / legal docs** | **Yes** — see [`README.md`](./README.md). |

## File header maintenance

After adding new `src/**/*.ts` / `*.tsx` files, run:

```bash
npm run docs:file-headers
```

(Idempotent: skips files that already contain `@fileoverview`.)

## Standard file header (preferred shape when editing a file)

Place at the **top** of the file (adjust the `Module` line per file):

```text
/**
 * @fileoverview Brief one-line purpose of this module.
 * @module path/from/src (e.g. lib/logger or app/[locale]/dashboard)
 * Housing Doctor — https://github.com/ (private)
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */
```

For **non-code** assets (CSS, static JSON), a one-line leading comment is
optional.

## Comments

- Prefer **why** over **what** when the code is self-explanatory.
- Document **non-obvious invariants**, security boundaries, and **data shape**
  at module boundaries (actions, API routes, DB adapters).

## Logging

- Use **`createLogger` from `@/lib/logger`** with a **short scope** string.
- **Never** log secrets, tokens, full cookies, or unredacted PII. Use opaque
  identifiers (for example record `id` prefix only) if needed for debugging.

## Database

- Schema changes: **only** through new files in `supabase/migrations/` plus
  Drizzle schema updates as applicable.
- Do not embed credentials in source; use environment configuration.

## Markdown documentation

- **Legal / security / governance** updates belong in `docs/` and must stay
  **precise**; avoid speculative compliance claims.
