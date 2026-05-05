<div align="center">
  <img src="public/housing_doctor_main_logo.png" alt="Housing Doctor Logo" width="200" />
  <h1>Housing Doctor</h1>
  <p><strong>Clear society guidance before you call a lawyer, auditor, or consultant.</strong></p>
</div>

Housing Doctor is a professional platform designed for Mumbai, suburbs, and Maharashtra cooperative housing societies. It provides simplified guidance on complex matters such as Deemed Conveyance, Redevelopment, Statutory Audits, Elections, and Member Recovery.

---

## 🌟 Key Features

- **Multilingual Support**: Available in English, Marathi, and Hindi to ensure accessibility for all society members.
- **Expert Routing**: Automated intake for society issues, routing users to qualified Lawyers, Auditors, Engineers, and Architects.
- **Resource Center**: Practical explainers on cooperative laws, useful document checklists, and first-step guides.
- **Operational Dashboard**: A high-fidelity demo of daily society management, including billing, complaints, and meeting management.
- **Searchable Knowledge Base**: Global search across all guides and FAQs for instant society assistance.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescript.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **UI Components**: Radix UI & Custom Design System
- **Testing**: [Vitest](https://vitest.dev/) & [Playwright](https://playwright.dev/)

---

## 📂 Project Structure

```text
├── public/              # Static assets (Logos, Icons, Favicons)
├── src/
│   ├── app/             # Next.js App Router (i18n segments)
│   ├── components/      # UI Components & Feature-specific blocks
│   │   ├── ui/          # Core design system (Buttons, Cards, Badges)
│   │   └── dashboard/   # Dashboard-specific demo components
│   ├── content/         # Site copy, guides, and multilingual dictionaries
│   ├── db/              # Database schema and connection logic
│   ├── lib/             # Shared utilities (i18n, formatting, validation)
│   └── tests/           # Unit and E2E test suites
├── supabase/            # Database migrations and seed data
└── tests/               # Playwright end-to-end tests
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/housing-doctor.git
   cd housing-doctor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env.local` file based on `.env.local.example`:
   ```bash
   cp .env.local.example .env.local
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to see the platform.

---

## 📄 Environment Variables

| Variable | Description |
| :--- | :--- |
| `DATABASE_URL` | Supabase connection string |
| `RESEND_API_KEY` | API key for automated email notifications |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Target number for expert help routing |

---

## ⚖️ Disclaimer

Housing Doctor provides general information only. It is not a substitute for professional legal, financial, or architectural advice. All society decisions should be reviewed by qualified professionals before execution.

---

© 2026 Housing Doctor. All rights reserved.
