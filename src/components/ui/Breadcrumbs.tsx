/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/ui/Breadcrumbs
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { dictionary } from "@/content/site";

type Crumb = {
  label: string;
  href: string;
};

type BreadcrumbsProps = {
  locale: Locale;
  crumbs: Crumb[];
};

export function Breadcrumbs({ locale, crumbs }: BreadcrumbsProps) {
  const copy = dictionary[locale];

  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex">
      <ol className="flex items-center space-x-2 text-sm text-slate-500">
        <li>
          <Link
            href={`/${locale}`}
            className="flex items-center hover:text-slate-950 transition-colors"
          >
            <Home className="h-4 w-4" />
            <span className="sr-only">{copy.common.tagline}</span>
          </Link>
        </li>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={crumb.href} className="flex items-center space-x-2">
              <ChevronRight className="h-4 w-4 text-slate-300" />
              {isLast ? (
                <span
                  className="font-medium text-slate-900 line-clamp-1"
                  aria-current="page"
                >
                  {crumb.label}
                </span>
              ) : (
                <Link
                  href={crumb.href}
                  className="hover:text-slate-950 transition-colors line-clamp-1"
                >
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
