<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:content-tone -->
Topic and service copy is **educational orientation only**: do not promise outcomes, timelines, or approvals; always steer users toward qualified experts (and the expert-help flow) for society-specific filings and decisions.
<!-- END:content-tone -->

<!-- BEGIN:engineering-docs -->
## Engineering discipline (this repository)

- **Conventions:** Read [`docs/CODE_CONVENTIONS.md`](./docs/CODE_CONVENTIONS.md) before adding files (naming, file headers for new/changed modules, logging).
- **Security / secrets / PII:** [`docs/SECURITY.md`](./docs/SECURITY.md) — never commit `.env.local` or log tokens, sessions, or unredacted PII; prefer `createLogger` from `@/lib/logger`.
- **Legal / governance copy:** [`docs/COMPLIANCE_AND_LEGAL.md`](./docs/COMPLIANCE_AND_LEGAL.md) and [`docs/GOVERNANCE.md`](./docs/GOVERNANCE.md) when changes touch disclaimers, retention, or operational policy text.
- **Database:** [`docs/DATABASE.md`](./docs/DATABASE.md); migrations live in `supabase/migrations/`.
- **Docs index:** [`docs/README.md`](./docs/README.md).
<!-- END:engineering-docs -->
