# Security

This document describes **security expectations and operational practices** for
the Housing Doctor codebase and deployments. It is **informational** and does
not, by itself, constitute a certification or statutory compliance guarantee.

## Reporting a vulnerability

- **Do not** open public issues for undisclosed security defects.
- Contact maintainers through the **private security advisory** channel
  configured for this repository (GitHub **Security → Advisories**), or the
  organization’s designated security contact.
- Include: affected component or route, reproduction steps, impact assessment,
  and any suggested fix (optional).

## Secrets and configuration

- **Never** commit secrets. `.env*` files are git-ignored; use
  `.env.local.example` as a **non-secret** inventory of variables.
- Load production secrets only through the hosting provider’s **secret store**
  (for example Vercel **Environment Variables**).
- Rotate credentials on suspected compromise and after personnel changes.

## Data handling (application)

- Treat **personally identifiable information (PII)** and society operational
  data as **confidential**. Minimize collection to what the feature requires.
- **Do not** log raw request bodies, emails, phone numbers, tokens, cookies,
  session identifiers, or database connection strings. Use the project logger
  (`src/lib/logger.ts`) with **redacted / high-level** messages only.
- Expert-help and lead flows may be rate-limited (see `UPSTASH_*` in
  `.env.local.example` when enabled). Bot mitigation may use Cloudflare
  Turnstile where configured.

## Transport and dependencies

- Deploy behind **HTTPS** only in production.
- Keep frameworks and dependencies **patched** (`npm audit`, Dependabot or
  equivalent). Record breaking upgrades in change logs / PR descriptions.

## Database

- Use **least-privilege** database roles in production (read/write scoped to
  application needs; no superuser from app servers).
- Migrations are versioned under `supabase/migrations/` and applied through the
  project’s documented migration path — **never** apply ad-hoc DDL in production
  without review.

## Incident response (baseline)

1. Contain: revoke keys, block abusive IPs, disable affected routes if needed.
2. Assess: scope, data classes touched, timeline.
3. Notify: per **legal / organizational policy** (this document does not
   prescribe statutory breach notifications).
4. Remediate: patch, rotate secrets, post-incident review.

## Related documents

- [Compliance and legal posture](./COMPLIANCE_AND_LEGAL.md)
- [Governance](./GOVERNANCE.md)
