/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/SiteHeader
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { dictionary } from "@/content/site";
import {
  LanguageSwitcherLinks,
  LanguageSwitcherLinksFallback,
} from "@/components/LanguageSwitcherLinks";
import { BrandMark } from "@/components/ui/BrandMark";
import { GlobalSearch } from "@/components/GlobalSearch";
import { buildExpertHelpPath } from "@/lib/expert-help-routing";
import type { Locale } from "@/lib/i18n";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const copy = dictionary[locale];
  const expertHref = buildExpertHelpPath(locale, null, {
    utm_source: "housing_doctor_site",
    utm_medium: "header_nav",
  });
  const navItems = [
    { href: `/${locale}/platform`, label: copy.nav.platform },
    { href: `/${locale}/services`, label: copy.nav.services },
    { href: `/${locale}/dashboard`, label: copy.nav.dashboard },
    { href: `/${locale}/topics`, label: copy.nav.topics },
    { href: `/${locale}/faqs`, label: copy.nav.faqs },
  ];

  function closeMobileMenu() {
    const el = mobileMenuRef.current;
    if (el) {
      el.open = false;
    }
  }

  useEffect(() => {
    closeMobileMenu();
  }, [pathname]);

  const languageSwitcher = (
    <Suspense fallback={<LanguageSwitcherLinksFallback locale={locale} />}>
      <LanguageSwitcherLinks locale={locale} />
    </Suspense>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-blue-100 bg-slate-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:hidden">
          <BrandMark locale={locale} />
          <div className="flex items-center gap-2">
            <GlobalSearch locale={locale} />
            <details ref={mobileMenuRef} className="relative" data-testid="mobile-menu-details">
              <summary
                data-testid="mobile-menu-toggle"
                className="list-none cursor-pointer rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-black text-slate-800 [&::-webkit-details-marker]:hidden"
                aria-controls="mobile-navigation"
              >
                {copy.common.menu}
              </summary>
              <nav
                id="mobile-navigation"
                className="absolute right-0 z-50 mt-3 grid w-64 gap-2 rounded-3xl border border-blue-100 bg-white p-4 text-sm font-semibold text-slate-700 shadow-xl shadow-blue-100"
              >
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    scroll={false}
                    onClick={closeMobileMenu}
                    aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                    className="rounded-full px-4 py-2 hover:bg-blue-50 hover:text-slate-950 aria-[current=page]:bg-blue-50 aria-[current=page]:text-slate-950"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href={expertHref}
                  scroll={false}
                  onClick={closeMobileMenu}
                  aria-current={
                    pathname.startsWith(`/${locale}/expert-help`) ? "page" : undefined
                  }
                  className="rounded-full bg-blue-600 px-4 py-2 text-white shadow-sm transition-colors duration-150 hover:bg-blue-700 hover:shadow-md"
                >
                  {copy.nav.expertHelp}
                </Link>
                {languageSwitcher}
              </nav>
            </details>
          </div>
        </div>

        <nav
          id="site-navigation"
          className="hidden items-center justify-between gap-4 text-sm font-semibold text-slate-700 sm:flex"
        >
          <BrandMark locale={locale} />
          <div className="flex flex-wrap items-center justify-end gap-2">
            <GlobalSearch locale={locale} />
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                scroll={false}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className="rounded-full px-4 py-2 hover:bg-white hover:text-slate-950 aria-[current=page]:bg-white aria-[current=page]:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={expertHref}
              scroll={false}
              aria-current={
                pathname.startsWith(`/${locale}/expert-help`) ? "page" : undefined
              }
              className="rounded-full bg-blue-600 px-4 py-2 text-white shadow-sm transition-colors duration-150 hover:bg-blue-700 hover:shadow-md"
            >
              {copy.nav.expertHelp}
            </Link>
            {languageSwitcher}
          </div>
        </nav>
      </div>
    </header>
  );
}
