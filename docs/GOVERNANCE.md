# Governance

High-level **repository and change governance** for Housing Doctor. Refine
with your organization’s procurement, audit, and IT policies when deploying
for regulated or public-sector contexts.

## Roles and accountability

| Role | Typical responsibilities |
|------|---------------------------|
| **Maintainers** | Merge gated changes, manage releases, security triage |
| **Contributors** | Propose changes via PR, follow `docs/CODE_CONVENTIONS.md` |
| **Operators** | Runtime configuration, monitoring, backups, access control |

## Change control

- **Production-bound changes** go through **reviewed pull requests** (except
  emergencies — document and follow up with a retrospective PR).
- **Database changes** require a **tracked migration** under
  `supabase/migrations/` and a note in the PR on rollback considerations.
- **Breaking UX or legal-facing copy** (disclaimers, consent, data retention
  statements) must be reviewed by **product + legal/designated approver**
  before release.

## Records and traceability

- Prefer **meaningful commit messages** and PR descriptions that state **intent**
  and **risk** (security, privacy, data migration).
- Tag **releases** when deploying to environments subject to audit (for example
  `vYYYY.MM.patch`).

## Third-party services

- Maintain a current list of **subprocessors** and **data flows** (email,
  database host, analytics if any) appropriate to your deployment.
- Store **Data Processing Agreements (DPAs)** and vendor security artifacts
  outside this repository if required by policy.

## Security linkage

Security expectations and vulnerability reporting: [SECURITY.md](./SECURITY.md).
