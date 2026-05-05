"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { dictionary } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { GlobalSearch } from "@/components/GlobalSearch";
import { localeLabels, locales, type Locale } from "@/lib/i18n";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = dictionary[locale];
  const navItems = [
    { href: `/${locale}/platform`, label: copy.nav.platform },
    { href: `/${locale}/services`, label: copy.nav.services },
    { href: `/${locale}/dashboard`, label: copy.nav.dashboard },
    { href: `/${locale}/topics`, label: copy.nav.topics },
    { href: `/${locale}/faqs`, label: copy.nav.faqs },
  ];

  // Close menu on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  // Menu closes automatically because pathname changes trigger
  // re-render; nav links have onClick that sets menuOpen to false.

  const languageLinks = (
    <div className="flex rounded-full border border-blue-200 bg-white p-1">
      {locales.map((item) => (
        <Link
          key={item}
          href={pathname.replace(/^\/(en|mr|hi)(?=\/|$)/, `/${item}`)}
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

  return (
    <header className="sticky top-0 z-20 border-b border-blue-100 bg-slate-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:px-8">
        {/* Mobile header row */}
        <div className="flex items-center justify-between gap-4 sm:hidden">
          <BrandMark locale={locale} />
          <div className="flex items-center gap-2">
            <GlobalSearch locale={locale} />
            <div className="relative">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? copy.common.closeMenu : copy.common.menu}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="list-none rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-black text-slate-800"
            >
              {copy.common.menu}
            </button>
            {menuOpen && (
              <nav
                id="mobile-navigation"
                className="absolute right-0 mt-3 grid w-64 gap-2 rounded-3xl border border-blue-100 bg-white p-4 text-sm font-semibold text-slate-700 shadow-xl shadow-blue-100"
              >
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                    className="rounded-full px-4 py-2 hover:bg-blue-50 hover:text-slate-950 aria-[current=page]:bg-blue-50 aria-[current=page]:text-slate-950"
                  >
                    {item.label}
                  </Link>
                ))}
                  <Link
                    href={`/${locale}/expert-help`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={pathname.startsWith(`/${locale}/expert-help`) ? "page" : undefined}
                    className="rounded-full bg-blue-600 px-4 py-2 text-white shadow-sm hover:bg-blue-700"
                  >
                    {copy.nav.expertHelp}
                  </Link>
                {languageLinks}
              </nav>
            )}
          </div>
          </div>
        </div>

        {/* Desktop nav */}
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
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className="rounded-full px-4 py-2 hover:bg-white hover:text-slate-950 aria-[current=page]:bg-white aria-[current=page]:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={`/${locale}/expert-help`}
            aria-current={pathname.startsWith(`/${locale}/expert-help`) ? "page" : undefined}
            className="rounded-full bg-blue-600 px-4 py-2 text-white shadow-sm hover:bg-blue-700"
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
