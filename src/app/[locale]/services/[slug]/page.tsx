/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/services/[slug]/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SourceReferencePanel } from "@/components/SourceReferencePanel";
import { CTASection } from "@/components/CTASection";
import { EducateExpertCallout } from "@/components/EducateExpertCallout";
import { serviceDetailCopy, services } from "@/content/platform";
import { dictionary } from "@/content/site";
import {
  buildExpertHelpPath,
  topicSlugForServicePackage,
} from "@/lib/expert-help-routing";
import { getLocale, locales } from "@/lib/i18n";

type ServiceDetailPageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    services.map((service) => ({
      locale,
      slug: service.slug,
    })),
  );
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = getLocale(localeParam);
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service not found",
    };
  }

  return {
    title: service.title[locale],
    description: service.summary[locale],
    openGraph: {
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(service.title[locale])}&subtitle=${encodeURIComponent(service.summary[locale])}`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = getLocale(localeParam);
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const copy = dictionary[locale];
  const detailCopy = serviceDetailCopy[locale];
  const linkedTopicSlug = topicSlugForServicePackage(service.slug);
  const serviceUtm = {
    utm_source: "housing_doctor_site",
    utm_medium: "service_package",
    utm_content: service.slug,
  } as const;

  return (
    <>
    <article
      className="mx-auto max-w-6xl px-6 py-16 lg:px-8"
      data-testid="service-detail"
      data-service-slug={service.slug}
    >
      <Breadcrumbs
        locale={locale}
        crumbs={[
          { label: copy.nav.services, href: `/${locale}/services` },
          { label: service.title[locale], href: `/${locale}/services/${service.slug}` },
        ]}
      />
      <div className="mt-6 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Card as="section" variant="dark" padding="lg" className="shadow-xl shadow-blue-100">
          <SectionHeader
            eyebrow={detailCopy.eyebrow}
            title={service.title[locale]}
            subtitle={service.summary[locale]}
            inverse
          />
          <LinkButton
            href={buildExpertHelpPath(locale, linkedTopicSlug, serviceUtm)}
            variant="accent"
            className="mt-8 transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
            size="lg"
          >
            {copy.nav.expertHelp}
          </LinkButton>
        </Card>

        <section className="grid gap-5">
          <Card>
            <h2 className="text-2xl font-black text-slate-950">
              {detailCopy.outcomes}
            </h2>
            <div className="mt-4 grid gap-3">
              {service.outcomes[locale].map((outcome) => (
                <p
                  key={outcome}
                  className="rounded-2xl bg-blue-50 px-4 py-3 text-sm font-bold text-slate-700"
                >
                  {outcome}
                </p>
              ))}
            </div>
          </Card>
          <div className="grid gap-5 sm:grid-cols-2">
            <Card>
              <h2 className="text-xl font-black text-slate-950">
                {detailCopy.documents}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.documents[locale].map((document) => (
                  <Badge key={document} variant="outline">{document}</Badge>
                ))}
              </div>
            </Card>
            <Card>
              <h2 className="text-xl font-black text-slate-950">
                {detailCopy.experts}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.experts[locale].map((expert) => (
                  <Badge key={expert} variant="primary">{expert}</Badge>
                ))}
              </div>
            </Card>
          </div>
        </section>
      </div>

      <Card as="section" padding="lg" className="mt-8">
        <h2 className="text-3xl font-black text-slate-950">
          {detailCopy.process}
        </h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {service.process[locale].map((step, index) => (
            <li key={step} className="flex gap-4 rounded-3xl bg-slate-50 p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-300 text-sm font-black text-slate-950">
                {index + 1}
              </span>
              <span className="font-semibold leading-7 text-slate-700">{step}</span>
            </li>
          ))}
        </ol>
      </Card>
      <div className="mt-8 max-w-3xl">
        <EducateExpertCallout
          locale={locale}
          compact
          topicSlug={linkedTopicSlug ?? null}
          utm={serviceUtm}
        />
      </div>
      <SourceReferencePanel locale={locale} content={service} />
    </article>
    <CTASection
      locale={locale}
      topicSlug={linkedTopicSlug ?? null}
      utm={serviceUtm}
    />
    </>
  );
}
