/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/EducateExpertCallout
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { dictionary } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

import {
  buildExpertHelpPath,
  buildWhatsAppExpertPrefill,
  type UtmParams,
} from "@/lib/expert-help-routing";

type EducateExpertCalloutProps = {
  locale: Locale;
  /** Omit body for shorter displays (e.g. narrow columns). */
  compact?: boolean;
  /** Prefills expert form / WhatsApp when set (valid topic slug). */
  topicSlug?: string | null;
  /** Optional UTM tags for CRM (expert-help and lead payloads). */
  utm?: UtmParams;
};

export function EducateExpertCallout({
  locale,
  compact = false,
  topicSlug = null,
  utm,
}: EducateExpertCalloutProps) {
  const copy = dictionary[locale];
  const t = copy.topics;
  const expertHref = buildExpertHelpPath(locale, topicSlug ?? undefined, utm);

  return (
    <Card
      as="aside"
      padding="lg"
      className="border border-blue-200/80 bg-gradient-to-br from-blue-50/90 via-white to-slate-50/80 shadow-md shadow-blue-100/50"
    >
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-blue-700">
        {t.howWeHelpEyebrow}
      </p>
      <h2 className="mt-3 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
        {t.howWeHelpTitle}
      </h2>
      {!compact ? (
        <p className="mt-4 leading-7 text-slate-700">{t.howWeHelpBody}</p>
      ) : null}
      <p
        className={`text-sm font-semibold text-slate-600 ${compact ? "mt-3" : "mt-4"}`}
      >
        {t.howWeHelpDisclaimer}
      </p>
      <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <LinkButton href={expertHref} variant="accent" size="md">
          {copy.nav.expertHelp}
        </LinkButton>
        <span className="hidden text-sm font-bold text-slate-400 sm:inline">
          ·
        </span>
        <WhatsAppButton
          locale={locale}
          size="md"
          className="sm:flex-initial transition-transform duration-150 hover:scale-[1.02]"
          prefillMessage={buildWhatsAppExpertPrefill(locale, topicSlug ?? null)}
        />
      </div>
    </Card>
  );
}
