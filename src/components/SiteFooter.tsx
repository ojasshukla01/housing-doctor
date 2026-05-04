import { dictionary, serviceAreas } from "@/content/site";
import { Badge } from "@/components/ui/Badge";
import { BrandMark } from "@/components/ui/BrandMark";
import { LinkButton } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";

type SiteFooterProps = {
  locale: Locale;
};

export function SiteFooter({ locale }: SiteFooterProps) {
  const copy = dictionary[locale];

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <BrandMark locale={locale} inverse />
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
            {copy.expertHelp.note}
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-200">
            {copy.common.serviceAreas}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <Badge
                key={area}
                variant="inverse"
                className="bg-white/10 text-sm text-slate-100 ring-1 ring-white/10"
              >
                {area}
              </Badge>
            ))}
          </div>
          <LinkButton
            href={`/${locale}/expert-help`}
            variant="accent"
            className="mt-5"
          >
            {copy.nav.expertHelp}
          </LinkButton>
        </div>
      </div>
    </footer>
  );
}
