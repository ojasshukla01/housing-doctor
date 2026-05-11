/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import { TopicCard } from "@/components/TopicCard";
import { EducateExpertCallout } from "@/components/EducateExpertCallout";
import { CTASection } from "@/components/CTASection";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  dictionary,
  sectionGuide,
  serviceAreas,
  topics,
} from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";

type HomePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];
  return {
    title: copy.home.title,
    description: copy.home.subtitle,
  };
}

export default async function LocaleHomePage({ params }: HomePageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];

  return (
    <>
      <PageHero
        eyebrow={copy.home.eyebrow}
        title={copy.home.title}
        subtitle={copy.home.subtitle}
        actions={
          <>
            <LinkButton href={`/${locale}/topics`} size="lg">
              {copy.home.primaryCta}
            </LinkButton>
            <LinkButton href={`/${locale}/expert-help`} variant="secondary" size="lg">
              {copy.home.secondaryCta}
            </LinkButton>
          </>
        }
        aside={
          <Card className="shadow-2xl shadow-blue-100">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-500">
              {copy.common.launchFocus}
            </p>
            <div className="mt-5 grid gap-3">
              {serviceAreas.map((area) => (
                <Card key={area} variant="soft" padding="sm" className="rounded-2xl text-sm font-bold text-slate-700">
                  {area}
                </Card>
              ))}
            </div>
            <Card variant="dark" padding="sm" className="mt-6 rounded-2xl">
              <p className="text-3xl font-black">{topics.length}+</p>
              <p className="mt-1 text-sm text-slate-300">
                {copy.common.startingAreas}
              </p>
            </Card>
          </Card>
        }
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionHeader
          eyebrow="Housing Doctor"
          title={sectionGuide.title[locale]}
          subtitle={sectionGuide.subtitle[locale]}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sectionGuide.items.map((item) => (
            <Card
              as="article"
              key={item.id}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <h2 className="text-2xl font-black text-slate-950">
                  {item.title[locale]}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.summary[locale]}
                </p>
                <p className="mt-4 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-semibold leading-6 text-blue-900">
                  {item.bestFor[locale]}
                </p>
              </div>
              <LinkButton
                href={`/${locale}${item.href}`}
                variant="secondary"
                className="mt-6 w-fit"
              >
                {item.title[locale]}
              </LinkButton>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionHeader
          title={copy.home.categoriesTitle}
          subtitle={copy.home.categoriesSubtitle}
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <EducateExpertCallout
            locale={locale}
            utm={{
              utm_source: "housing_doctor_site",
              utm_medium: "home_topics",
            }}
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {topics.map((topic) => (
            <TopicCard key={topic.slug} locale={locale} topic={topic} />
          ))}
        </div>
      </section>

      <CTASection
        locale={locale}
        utm={{ utm_source: "housing_doctor_site", utm_medium: "home_footer" }}
      />
    </>
  );
}
