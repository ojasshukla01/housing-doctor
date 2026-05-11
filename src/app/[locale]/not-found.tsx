/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/not-found
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { LinkButton } from "@/components/ui/Button";
import { dictionary } from "@/content/site";
import { getLocale, isLocale } from "@/lib/i18n";

// This file is inside [locale]/ so Next.js passes locale via params.
// If params isn't available (root 404), fall back to English.
export default async function LocaleNotFound() {
  // Next.js does not pass params to not-found.tsx.
  // We render a locale-agnostic version using English copy as the default.
  const locale = getLocale("en");

  if (!isLocale(locale)) {
    notFound();
  }

  const copy = dictionary[locale];

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader locale={locale} />
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-blue-700">
          Housing Doctor
        </p>
        <h1 className="mt-4 text-5xl font-black tracking-tight text-slate-950">
          404
        </h1>
        <p className="mt-4 max-w-md text-xl font-semibold text-slate-700">
          Page not found
        </p>
        <p className="mt-3 max-w-md leading-7 text-slate-500">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Try browsing our guidance library or topics.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton href={`/${locale}/topics`} size="lg">
            {copy.nav.topics}
          </LinkButton>
          <LinkButton href={`/${locale}`} variant="secondary" size="lg">
            {copy.common.backToTopics}
          </LinkButton>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
