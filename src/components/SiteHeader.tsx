"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dictionary } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { localeLabels, locales, type Locale } from "@/lib/i18n";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const copy = dictionary[locale];
  const navItems = [
    { href: `/${locale}/platform`, label: copy.nav.platform },
    { href: `/${locale}/services`, label: copy.nav.services },
    { href: `/${locale}/dashboard`, label: copy.nav.dashboard },
    { href: `/${locale}/topics`, label: copy.nav.topics },
    { href: `/${locale}/faqs`, label: copy.nav.faqs },
  ];
  const languageLinks = (
    <div className="flex rounded-full border border-amber-200 bg-white p-1">
      {locales.map((item) => (
        <Link
          key={item}
          href={pathname.replace(/^\/(en|mr|hi)(?=\/|$)/, `/${item}`)}
          className={`rounded-full px-3 py-1.5 text-xs ${
            item === locale
              ? "bg-amber-300 text-slate-950"
              : "text-slate-500 hover:text-slate-950"
          }`}
        >
          {localeLabels[item]}
        </Link>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-amber-100 bg-stone-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:hidden">
          <BrandMark locale={locale} />
          <details className="relative">
            <summary className="list-none rounded-full border border-amber-200 bg-white px-4 py-2 text-sm font-black text-slate-800 marker:hidden">
              {copy.common.menu}
            </summary>
            <nav className="absolute right-0 mt-3 grid w-64 gap-2 rounded-3xl border border-amber-100 bg-white p-4 text-sm font-semibold text-slate-700 shadow-xl shadow-amber-100">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 hover:bg-amber-50 hover:text-slate-950"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={`/${locale}/expert-help`}
                className="rounded-full bg-slate-950 px-4 py-2 text-white hover:bg-slate-800"
              >
                {copy.nav.expertHelp}
              </Link>
              {languageLinks}
            </nav>
          </details>
        </div>

        <nav
          id="site-navigation"
          className="hidden items-center justify-between gap-4 text-sm font-semibold text-slate-700 sm:flex"
        >
          <BrandMark locale={locale} />
          <div className="flex flex-wrap items-center justify-end gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 hover:bg-white hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={`/${locale}/expert-help`}
            className="rounded-full bg-slate-950 px-4 py-2 text-white hover:bg-slate-800"
          >
            {copy.nav.expertHelp}
          </Link>
          {languageLinks}
          </div>
        </nav>
      </div>
    </header>
  );
}
