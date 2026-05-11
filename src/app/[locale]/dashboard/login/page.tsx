/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/dashboard/login/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { DashboardLoginForm } from "@/components/dashboard/DashboardLoginForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dashboardPageCopy } from "@/content/platform";
import { readDashboardSession } from "@/lib/dashboard-session";
import { getLocale, isLocale, locales } from "@/lib/i18n";

export const dynamic = "force-dynamic";

type LoginPageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LoginPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const pageCopy = dashboardPageCopy[locale];
  return {
    title: `${pageCopy.eyebrow} · ${pageCopy.loginPageTitle}`,
    description: pageCopy.subtitle,
  };
}

export default async function DashboardLoginPage({ params }: LoginPageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) {
    notFound();
  }
  const locale = getLocale(localeParam);
  const pageCopy = dashboardPageCopy[locale];
  const existing = await readDashboardSession();
  if (existing) {
    redirect(`/${locale}/dashboard`);
  }

  return (
    <section className="mx-auto max-w-2xl px-6 py-16 lg:px-8">
      <SectionHeader
        eyebrow={pageCopy.eyebrow}
        title={pageCopy.loginHeroTitle}
        subtitle={pageCopy.loginHeroSubtitle}
      />
      <div className="mt-10">
        <DashboardLoginForm locale={locale} />
      </div>
    </section>
  );
}
