/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/services/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { EducateExpertCallout } from "@/components/EducateExpertCallout";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { services, servicesPageCopy } from "@/content/platform";
import { dictionary } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";

type ServicesPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: ServicesPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const pageCopy = servicesPageCopy[locale];
  return {
    title: pageCopy.title,
    description: pageCopy.subtitle,
  };
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];
  const pageCopy = servicesPageCopy[locale];

  return (
    <>
    <PageHero
      eyebrow={pageCopy.eyebrow}
      title={pageCopy.title}
      subtitle={pageCopy.subtitle}
      actions={
        <LinkButton href={`/${locale}/expert-help`} size="lg">
          {copy.nav.expertHelp}
        </LinkButton>
      }
      aside={
        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/${locale}/services/${service.slug}`}
              className="group block h-full"
            >
              <Card
                as="article"
                hover
                padding="sm"
                className="h-full border-slate-100 group-hover:border-blue-200"
              >
                <Badge variant="secondary">{pageCopy.cardEyebrow}</Badge>
                <h2 className="mt-4 text-xl font-black text-slate-950">
                  {service.title[locale]}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.experts[locale].slice(0, 2).map((expert) => (
                    <Badge key={expert} variant="outline">
                      {expert}
                    </Badge>
                  ))}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      }
    />
    <section className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
      <EducateExpertCallout
        locale={locale}
        compact
        utm={{ utm_source: "housing_doctor_site", utm_medium: "services_index" }}
      />
    </section>
    <CTASection
      locale={locale}
      utm={{ utm_source: "housing_doctor_site", utm_medium: "services_footer" }}
    />
    </>
  );
}
