/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/topics/[slug]/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SourceReferencePanel } from "@/components/SourceReferencePanel";
import { CTASection } from "@/components/CTASection";
import { EducateExpertCallout } from "@/components/EducateExpertCallout";
import { dictionary, topics } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";
import { buildBreadcrumbSchema, buildHowToSchema } from "@/lib/json-ld";
import {
  buildExpertHelpPath,
  buildWhatsAppExpertPrefill,
} from "@/lib/expert-help-routing";

type TopicDetailPageProps = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    topics.map((topic) => ({
      locale,
      slug: topic.slug,
    })),
  );
}

export async function generateMetadata({ params }: TopicDetailPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = getLocale(localeParam);
  const topic = topics.find((item) => item.slug === slug);

  if (!topic) {
    return {
      title: "Topic not found",
    };
  }

  return {
    title: topic.title[locale],
    description: topic.summary[locale],
    openGraph: {
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(topic.title[locale])}&subtitle=${encodeURIComponent(topic.summary[locale])}`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function TopicDetailPage({ params }: TopicDetailPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = getLocale(localeParam);
  const topic = topics.find((item) => item.slug === slug);

  if (!topic) {
    notFound();
  }

  const copy = dictionary[locale];

  const BASE_URL = "https://housing-doctor.com";
  const topicAttribution = {
    utm_source: "housing_doctor_site",
    utm_medium: "topic_page",
    utm_content: topic.slug,
  } as const;

  return (
    <>
    <article
      className="mx-auto max-w-5xl px-6 py-16 lg:px-8"
      data-testid="topic-detail"
      data-topic-slug={topic.slug}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildHowToSchema({
              title: topic.title[locale],
              description: topic.summary[locale],
              steps: topic.steps[locale],
              locale,
              slug: topic.slug,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Housing Doctor", url: `${BASE_URL}/${locale}` },
              { name: copy.nav.topics, url: `${BASE_URL}/${locale}/topics` },
              { name: topic.title[locale], url: `${BASE_URL}/${locale}/topics/${topic.slug}` },
            ])
          ),
        }}
      />
      <Breadcrumbs
        locale={locale}
        crumbs={[
          { label: copy.nav.topics, href: `/${locale}/topics` },
          { label: topic.title[locale], href: `/${locale}/topics/${topic.slug}` },
        ]}
      />
      <Card padding="lg" className="mt-6 shadow-xl shadow-blue-100">
        <SectionHeader
          eyebrow={copy.common.guide}
          title={topic.title[locale]}
          subtitle={topic.summary[locale]}
        />
      </Card>

      <div className="mt-8">
        <EducateExpertCallout
          locale={locale}
          topicSlug={topic.slug}
          utm={topicAttribution}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card as="section" className="bg-blue-50">
          <h2 className="text-2xl font-black text-slate-950">
            {copy.topics.whyItMatters}
          </h2>
          <p className="mt-4 leading-7 text-slate-700">
            {topic.whyItMatters[locale]}
          </p>
        </Card>

        <Card as="section">
          <h2 className="text-2xl font-black text-slate-950">
            {copy.topics.firstSteps}
          </h2>
          <ol className="mt-5 grid gap-3">
            {topic.steps[locale].map((step, index) => (
              <li key={step} className="flex gap-3 text-slate-700">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card as="section">
          <h2 className="text-2xl font-black text-slate-950">
            {copy.topics.documents}
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {topic.documents[locale].map((document) => (
              <Badge key={document} variant="outline">{document}</Badge>
            ))}
          </div>
        </Card>

        <Card as="section" variant="dark">
          <h2 className="text-2xl font-black">{copy.topics.experts}</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {topic.expertTypes[locale].map((expert) => (
              <Badge key={expert} variant="secondary">{expert}</Badge>
            ))}
          </div>
          <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <LinkButton
              href={buildExpertHelpPath(locale, topic.slug, topicAttribution)}
              variant="accent"
            >
              {dictionary[locale].nav.expertHelp}
            </LinkButton>
            <span className="text-sm font-bold text-slate-400">or</span>
            <WhatsAppButton
              locale={locale}
              size="md"
              prefillMessage={buildWhatsAppExpertPrefill(locale, topic.slug)}
            />
          </div>
        </Card>
      </div>
      <SourceReferencePanel locale={locale} content={topic} />
    </article>
    <CTASection locale={locale} topicSlug={topic.slug} utm={topicAttribution} />
    </>
  );
}
