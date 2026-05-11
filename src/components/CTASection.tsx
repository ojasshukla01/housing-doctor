/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/CTASection
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { dictionary } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { buildExpertHelpPath, type UtmParams } from "@/lib/expert-help-routing";
import { LinkButton } from "./ui/Button";
import { WhatsAppButton } from "./ui/WhatsAppButton";

type CTASectionProps = {
  locale: Locale;
  title?: string;
  subtitle?: string;
  topicSlug?: string | null;
  utm?: UtmParams;
};

export function CTASection({
  locale,
  title,
  subtitle,
  topicSlug,
  utm,
}: CTASectionProps) {
  const copy = dictionary[locale];
  const expertHref = buildExpertHelpPath(locale, topicSlug ?? undefined, {
    utm_medium: "cta_band",
    utm_source: "housing_doctor_site",
    ...utm,
  });

  return (
    <section className="border-y border-slate-200 bg-slate-50 py-24 text-slate-950 transition-colors duration-200 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.03),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-black tracking-tight sm:text-5xl text-slate-950">
          {title || copy.home.expertTitle}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          {subtitle || copy.home.expertSubtitle}
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <LinkButton
            href={expertHref}
            variant="accent"
            size="lg"
            className="w-full transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
          >
            {copy.nav.expertHelp}
          </LinkButton>
          <WhatsAppButton
            locale={locale}
            size="lg"
            className="w-full transition-transform duration-150 hover:scale-[1.02] sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
