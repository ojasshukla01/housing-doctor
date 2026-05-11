/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/topics/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import { TopicCard } from "@/components/TopicCard";
import { EducateExpertCallout } from "@/components/EducateExpertCallout";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { dictionary, topics } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";

type TopicsPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: TopicsPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];
  return {
    title: copy.topics.title,
    description: copy.topics.subtitle,
  };
}

export default async function TopicsPage({ params }: TopicsPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];

  return (
    <>
      <PageHero
        eyebrow="Housing Doctor"
        title={copy.topics.title}
        subtitle={copy.topics.subtitle}
      />
      <section className="mx-auto max-w-3xl px-6 pt-8 lg:px-8">
        <EducateExpertCallout
          locale={locale}
          compact
          utm={{
            utm_source: "housing_doctor_site",
            utm_medium: "topics_index",
          }}
        />
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {topics.map((topic) => (
            <TopicCard key={topic.slug} locale={locale} topic={topic} />
          ))}
        </div>
      </section>
      <CTASection
        locale={locale}
        utm={{ utm_source: "housing_doctor_site", utm_medium: "topics_footer" }}
      />
    </>
  );
}
