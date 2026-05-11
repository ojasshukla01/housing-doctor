/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/platform/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import Link from "next/link";
import {
  authRoles,
  capabilityCoverage,
  dashboardModules,
  dashboardModuleCopy,
  platformPageCopy,
  platformModules,
  services,
} from "@/content/platform";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CTASection } from "@/components/CTASection";
import { EducateExpertCallout } from "@/components/EducateExpertCallout";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getLocale, locales } from "@/lib/i18n";

type PlatformPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PlatformPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const pageCopy = platformPageCopy[locale];
  return {
    title: pageCopy.title,
    description: pageCopy.subtitle,
  };
}

export default async function PlatformPage({ params }: PlatformPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const pageCopy = platformPageCopy[locale];
  const moduleCopy = dashboardModuleCopy[locale];

  return (
    <>
      <PageHero
        inverse
        eyebrow={pageCopy.eyebrow}
        title={pageCopy.title}
        subtitle={pageCopy.subtitle}
        actions={
          <>
            <LinkButton href={`/${locale}/services`} variant="accent" size="lg">
              {pageCopy.servicesCta}
            </LinkButton>
            <LinkButton href={`/${locale}/dashboard`} variant="inverse" size="lg">
              {pageCopy.dashboardCta}
            </LinkButton>
          </>
        }
        aside={
          <div className="grid gap-4">
            {platformModules.map((module) => (
              <Card
                as="article"
                key={module.slug}
                variant="glass"
              >
                <h2 className="text-2xl font-black">{module.title[locale]}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {module.summary[locale]}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {module.features[locale].map((feature) => (
                    <Badge key={feature} variant="secondary">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionHeader
          eyebrow={pageCopy.capabilityEyebrow}
          title={pageCopy.capabilityTitle}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {capabilityCoverage.map((item) => (
            <Card
              as="article"
              key={item.slug}
            >
              <h3 className="text-2xl font-black text-slate-950">
                {item.title[locale]}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.summary[locale]}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.inclusions[locale].map((inclusion) => (
                  <Badge key={inclusion} variant="secondary">
                    {inclusion}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-blue-100/70">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeader
                eyebrow={pageCopy.modulesEyebrow}
                title={pageCopy.modulesTitle}
                subtitle={pageCopy.modulesSubtitle}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {dashboardModules.map((module) => (
                <Link
                  key={module.slug}
                  href={`/${locale}/dashboard#${module.slug}`}
                  className="rounded-2xl bg-white p-4 text-sm font-bold text-slate-800 shadow-sm hover:text-blue-700"
                >
                  {moduleCopy[module.slug].title}
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <Card>
              <p className="text-4xl font-black text-slate-950">
                {services.length}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-600">
                {pageCopy.serviceMetric}
              </p>
            </Card>
            <Card>
              <p className="text-4xl font-black text-slate-950">
                {dashboardModules.length}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-600">
                {pageCopy.moduleMetric}
              </p>
            </Card>
            <Card variant="dark">
              <p className="text-4xl font-black">3</p>
              <p className="mt-2 text-sm font-semibold text-slate-300">
                {pageCopy.languageMetric}
              </p>
            </Card>
          </div>
          <Card className="mt-8 shadow-sm shadow-blue-200">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-blue-800">
              {pageCopy.roleEyebrow}
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {authRoles.map((role) => (
                <Card
                  as="article"
                  key={role.role.en}
                  variant="soft"
                  padding="sm"
                >
                  <h3 className="font-black text-slate-950">
                    {role.role[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {role.access[locale]}
                  </p>
                </Card>
              ))}
            </div>
          </Card>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
        <EducateExpertCallout
          locale={locale}
          compact
          utm={{ utm_source: "housing_doctor_site", utm_medium: "platform" }}
        />
      </section>
      <CTASection
        locale={locale}
        utm={{ utm_source: "housing_doctor_site", utm_medium: "platform_footer" }}
      />
    </>
  );
}
