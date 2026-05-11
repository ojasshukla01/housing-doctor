/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/DashboardExpertNextStep
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { dictionary } from "@/content/site";
import {
  buildExpertHelpPath,
  type UtmParams,
} from "@/lib/expert-help-routing";
import type { DashboardExpertSuggestion } from "@/lib/dashboard-expert-suggestion";
import type { Locale } from "@/lib/i18n";

type DashboardExpertNextStepProps = {
  locale: Locale;
  suggestion: DashboardExpertSuggestion;
};

export function DashboardExpertNextStep({
  locale,
  suggestion,
}: DashboardExpertNextStepProps) {
  const copy = dictionary[locale].dashboard;
  const utm: UtmParams = {
    utm_source: "housing_doctor_site",
    utm_medium: "dashboard_suggestion",
    utm_content: suggestion.topicSlug,
  };
  const expertHref = buildExpertHelpPath(locale, suggestion.topicSlug, utm);

  return (
    <Card
      as="aside"
      padding="lg"
      className="mt-10 border border-blue-200/80 bg-gradient-to-br from-blue-50/90 via-white to-slate-50 shadow-md shadow-blue-100/50 transition-shadow duration-200 hover:shadow-lg"
    >
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-blue-700">
        {copy.suggestedNextEyebrow}
      </p>
      <h2 className="mt-3 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
        {copy.suggestedNextTitlePrefix} {suggestion.expertHint}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600">
        {suggestion.reason[locale]}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <LinkButton href={expertHref} variant="accent" size="md">
          {copy.suggestedNextCtaExpert}
        </LinkButton>
        <LinkButton
          href={`/${locale}/topics/${suggestion.topicSlug}`}
          variant="secondary"
          size="md"
        >
          {copy.suggestedNextCtaTopic.replace("{title}", suggestion.topicTitle)}
        </LinkButton>
      </div>
    </Card>
  );
}
