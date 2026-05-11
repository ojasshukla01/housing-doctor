/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/LanguageSwitcherLinks
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { localeLabels, locales, type Locale } from "@/lib/i18n";
import { swapLocaleInPathname } from "@/lib/locale-switch";

type LanguageSwitcherLinksProps = {
  locale: Locale;
};

/**
 * Preserves the current query string when switching language (e.g. dashboard `?tab=&module=`).
 * Uses `scroll={false}` to avoid jumping to the top on each switch.
 */
export function LanguageSwitcherLinks({ locale }: LanguageSwitcherLinksProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const qs = searchParams.toString();
  const querySuffix = qs ? `?${qs}` : "";

  return (
    <div className="flex rounded-full border border-blue-200 bg-white p-1">
      {locales.map((item) => (
        <Link
          key={item}
          href={`${swapLocaleInPathname(pathname, item)}${querySuffix}`}
          scroll={false}
          prefetch={false}
          aria-current={item === locale ? "true" : undefined}
          className={`rounded-full px-3 py-1.5 text-xs ${
            item === locale
              ? "bg-blue-300 text-slate-950"
              : "text-slate-500 hover:text-slate-950"
          }`}
        >
          {localeLabels[item]}
        </Link>
      ))}
    </div>
  );
}

/** Static shell while `useSearchParams` suspends (avoids dropping the query string in the fallback). */
export function LanguageSwitcherLinksFallback({ locale }: LanguageSwitcherLinksProps) {
  return (
    <div
      className="flex rounded-full border border-blue-200 bg-white p-1 opacity-80"
      aria-hidden
    >
      {locales.map((item) => (
        <span
          key={item}
          className={`rounded-full px-3 py-1.5 text-xs ${
            item === locale ? "bg-blue-300 text-slate-950" : "text-slate-500"
          }`}
        >
          {localeLabels[item]}
        </span>
      ))}
    </div>
  );
}
