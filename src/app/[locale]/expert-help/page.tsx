/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/expert-help/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import { ExpertHelpForm } from "@/components/ExpertHelpForm";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { buildWhatsAppExpertPrefill } from "@/lib/expert-help-routing";
import { dictionary, topics } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";

type ExpertHelpPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: ExpertHelpPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];
  return {
    title: copy.expertHelp.title,
    description: copy.expertHelp.subtitle,
  };
}

export default async function ExpertHelpPage({ params }: ExpertHelpPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];

  return (
    <>
      <PageHero
        eyebrow="Housing Doctor"
        title={copy.expertHelp.title}
        subtitle={copy.expertHelp.subtitle}
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:py-12">
        <div>
          <p className="leading-7 text-slate-700">{copy.expertHelp.valueProp}</p>
          <Card className="mt-8 bg-blue-100 transition-shadow duration-200 hover:shadow-md">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-800">
              {copy.common.expertAreas}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {topics.flatMap((topic) =>
                topic.expertTypes[locale].slice(0, 2).map((expert) => (
                  <Badge key={`${topic.slug}-${expert}`} variant="outline">
                    {expert}
                  </Badge>
                )),
              )}
            </div>
          </Card>
          <p className="mt-6 text-sm leading-6 text-slate-500">
            {copy.expertHelp.note}
          </p>
          <div className="mt-8 flex items-center justify-start gap-4 border-t border-slate-200 pt-8">
            <WhatsAppButton
              locale={locale}
              prefillMessage={buildWhatsAppExpertPrefill(locale, null)}
            />
          </div>
        </div>
        <ExpertHelpForm locale={locale} />
      </section>
    </>
  );
}
