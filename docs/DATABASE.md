# Database

## Stack

- **ORM:** [Drizzle ORM](https://orm.drizzle.team/) (`src/db/schema.ts`,
  `src/db/index.ts`).
- **Remote / production-style:** PostgreSQL via **Supabase** (connection URL in
  `DATABASE_URL` or compatible LibSQL/Turso configuration per environment —
  see `.env.local.example` and deployment docs).
- **Local / CI:** May use file-backed SQLite for LibSQL-compatible testing —
  see `src/lib/sqliteEnv.ts` and environment variables there.

## Migrations

- **Authoritative SQL migrations** live in `supabase/migrations/`.
- Apply migrations using the repository scripts documented in `README.md`
  (`npm run db:migrate`, etc.). **Do not** hand-edit production schema without a
  migration file and review.

## Conventions

- **Tables and columns:** `snake_case` in SQL; Drizzle schema maps to TypeScript
  property names as defined in `schema.ts`.
- **No secrets** in schema or migration files.
- **PII** (member names, emails, society identifiers) — treat as confidential;
  access only through application layers with auth checks (see dashboard
  session helpers).

## Related

- [Security](./SECURITY.md) — least-privilege DB roles, incident handling.
- [Code conventions](./CODE_CONVENTIONS.md) — naming and change discipline.
