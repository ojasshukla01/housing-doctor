<div align="center">
  <img src="public/housing_doctor_main_logo.png" alt="Housing Doctor Logo" width="200" />
  <h1>Housing Doctor</h1>
  <p><strong>Clear society guidance before you call a lawyer, auditor, or consultant.</strong></p>
</div>

Housing Doctor is a professional platform designed for Mumbai, suburbs, and Maharashtra cooperative housing societies. It provides simplified guidance on complex matters such as Deemed Conveyance, Redevelopment, Statutory Audits, Elections, and Member Recovery.

**License:** Proprietary — see [`LICENSE`](./LICENSE). **Security / governance:** see [`docs/`](./docs/README.md).

---

## Key features

- **Multilingual support:** English, Marathi, and Hindi (`src/lib/i18n.ts`).
- **Expert routing:** Intake for society issues; routing toward qualified professionals (Expert Help flows).
- **Resource center:** Explainers, checklists, and first-step guides (`src/content/`).
- **Operational dashboard:** Society workspace demo — billing, complaints, notices, vault (role-gated), settings (`/[locale]/dashboard`).
- **Searchable knowledge base:** Guides and FAQs.

---

## Technology stack

| Layer | Choice |
|-------|--------|
| Framework | [Next.js 16 (App Router)](https://nextjs.org/) |
| Language | [TypeScript](https://www.typescript.org/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| Database | PostgreSQL / LibSQL-compatible (see [`docs/DATABASE.md`](./docs/DATABASE.md)) |
| ORM | [Drizzle ORM](https://orm.drizzle.team/) |
| UI | Radix primitives and custom components (`src/components/ui/`) |
| Tests | [Vitest [`npm test`](./package.json)] ; [Playwright [`npm run test:e2e`](./package.json)] |

---

## Repository layout

```text
├── docs/                 # Security, governance, compliance, conventions (start here for audits)
├── e2e/                  # Playwright specifications
├── public/               # Static assets
├── scripts/              # DB and maintenance scripts (Node / tsx)
├── src/
│   ├── app/              # Next.js routes, layouts, server actions entrypoints
│   ├── components/       # UI — dashboard/, ui/, feature components
│   ├── content/          # Copy, dictionaries, platform strings
│   ├── db/               # Drizzle client and schema
│   ├── lib/              # Shared utilities (logger, authz, i18n, validation)
│   └── __tests__/        # Vitest tests
├── supabase/migrations/  # Versioned SQL migrations
└── LICENSE               # Proprietary — all rights reserved
```

Generated artifacts (do **not** commit): `.next/`, `node_modules/`, `test-results/`, `playwright-report/`. See [`.gitignore`](./.gitignore).

---

## Getting started

### Prerequisites

- **Node.js 20+** (CI uses 20; see [`.github/workflows/ci.yml`](./.github/workflows/ci.yml))
- **npm**

### Install and run

```bash
git clone <repository-url>
cd housing-doctor
npm install
cp .env.local.example .env.local   # then fill values; never commit .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Quality gates (match CI)

```bash
npm run lint
npm test
npm run build
npm run test:e2e
```

`npm run test:e2e` on **GitHub Actions** runs Chromium-only projects (see `playwright.config.ts`). For **Mobile Safari** and **Tablet** projects locally, run `npx playwright install webkit` once, then unset `CI` (or run in a normal shell).

Contributors: [`docs/CONTRIBUTING.md`](./docs/CONTRIBUTING.md).

**Naming, file headers, comments:** Not every historical file is retrofitted. See the **Adoption status** table in [`docs/CODE_CONVENTIONS.md`](./docs/CODE_CONVENTIONS.md).

---

## Environment variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Database URL for Drizzle / LibSQL client (see `.env.local.example`) |
| `UPSTASH_REDIS_REST_URL` | Optional; Upstash Redis REST URL for global rate limits |
| `UPSTASH_REDIS_REST_TOKEN` | Optional; pairs with URL |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional; Cloudflare Turnstile site key (browser) |
| `TURNSTILE_SECRET_KEY` | Optional; server verification for Turnstile |
| `LEADS_WEBHOOK_URL` | Optional; JSON POST endpoint after saved lead |
| `LEADS_WEBHOOK_SECRET` | Optional; `Authorization: Bearer …` for webhook |
| `RESEND_API_KEY` | Resend API key for transactional email |
| `RESEND_FROM_EMAIL` | Verified sender |
| `RESEND_TO_EMAIL` | Inbox for notifications |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp CTAs (digits, country code, no `+`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional; reserved for Supabase client features |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional |

**Do not** log secrets or raw PII. Use [`src/lib/logger.ts`](./src/lib/logger.ts) per [`docs/CODE_CONVENTIONS.md`](./docs/CODE_CONVENTIONS.md).

---

## Transparency (security, legal, governance)

- **Security policy:** [`docs/SECURITY.md`](./docs/SECURITY.md) (reporting, secrets, data handling).
- **Governance / change discipline:** [`docs/GOVERNANCE.md`](./docs/GOVERNANCE.md).
- **Compliance and legal orientation:** [`docs/COMPLIANCE_AND_LEGAL.md`](./docs/COMPLIANCE_AND_LEGAL.md) — **not a substitute for counsel** for your deployment context.

---

## Disclaimer

Housing Doctor provides **general information only**. It is **not** a substitute for professional legal, financial, engineering, or architectural advice. Society decisions and statutory filings must be reviewed by **qualified professionals** and **competent authorities** before execution.

---

© 2026 Housing Doctor. All rights reserved.
