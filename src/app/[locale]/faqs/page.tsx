/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/faqs/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { EducateExpertCallout } from "@/components/EducateExpertCallout";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { dictionary, faqs, topics } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";
import { buildFaqPageSchema } from "@/lib/json-ld";

type FaqsPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: FaqsPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];
  return {
    title: copy.faqs.title,
    description: copy.faqs.subtitle,
  };
}

export default async function FaqsPage({ params }: FaqsPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqPageSchema(faqs)),
        }}
      />
      <PageHero
        eyebrow="Housing Doctor"
        title={copy.faqs.title}
        subtitle={copy.faqs.subtitle}
      />
      <section className="mx-auto max-w-3xl px-6 pt-8 lg:px-8">
        <EducateExpertCallout
          locale={locale}
          compact
          utm={{ utm_source: "housing_doctor_site", utm_medium: "faqs" }}
        />
      </section>
      <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
        <div className="grid gap-6">
          {faqs.map((faq, index) => {
            const topic = topics.find((item) => item.slug === faq.topicSlug);

            return (
              <Card
                as="article"
                id={`faq-${index}`}
                key={`${faq.topicSlug}-${index}`}
                className="border-slate-100 scroll-mt-24"
              >
                {topic ? (
                  <Link
                    href={`/${locale}/topics/${topic.slug}`}
                  >
                    <Badge variant="secondary">{topic.title[locale]}</Badge>
                  </Link>
                ) : null}
                <h2 className="mt-4 text-2xl font-black text-slate-950">
                  {faq.question[locale]}
                </h2>
                <p className="mt-3 leading-7 text-slate-600">
                  {faq.answer[locale]}
                </p>
              </Card>
            );
          })}
        </div>
      </section>
      <CTASection
        locale={locale}
        utm={{ utm_source: "housing_doctor_site", utm_medium: "faqs_footer" }}
      />
    </>
  );
}
