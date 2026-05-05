import type { Metadata } from "next";
import { SocietyDashboardDemo } from "@/components/dashboard/SocietyDashboardDemo";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dashboardModules, dashboardPageCopy } from "@/content/platform";
import { dictionary } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";
import { db } from "@/db";
import { dashboardRecords } from "@/db/schema";
import { desc } from "drizzle-orm";

type DashboardPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: DashboardPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const pageCopy = dashboardPageCopy[locale];
  return {
    title: pageCopy.title,
    description: pageCopy.subtitle,
  };
}

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];
  const pageCopy = dashboardPageCopy[locale];

  let initialRecords: Array<typeof dashboardRecords.$inferSelect> = [];
  try {
    initialRecords = await db
      .select()
      .from(dashboardRecords)
      .orderBy(desc(dashboardRecords.createdAt));
  } catch (error) {
    // Silently fallback to empty array; SocietyDashboardDemo will use default static data
    // This prevents noisy terminal errors when running locally without a real Supabase DB.
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <SectionHeader
          eyebrow={pageCopy.eyebrow}
          title={pageCopy.title}
          subtitle={pageCopy.subtitle}
        />
        <Card variant="dark">
          <SectionHeader
            eyebrow={pageCopy.stackEyebrow}
            title={copy.nav.dashboard}
            inverse
            className="max-w-none"
          />
          <div className="mt-4 grid gap-3 text-sm font-semibold text-slate-300">
            {pageCopy.stackItems.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <LinkButton
            href={`/${locale}/services`}
            variant="accent"
            className="mt-6"
          >
            {copy.nav.services}
          </LinkButton>
        </Card>
      </div>

      <div className="mt-10">
        <SocietyDashboardDemo 
          locale={locale} 
          modules={dashboardModules} 
          initialDbRecords={initialRecords}
        />
      </div>
    </section>
  );
}
