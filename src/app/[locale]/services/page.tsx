import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services, servicesPageCopy } from "@/content/platform";
import { dictionary } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";

type ServicesPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];
  const pageCopy = servicesPageCopy[locale];

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeader
            eyebrow={pageCopy.eyebrow}
            title={pageCopy.title}
            subtitle={pageCopy.subtitle}
          />
          <LinkButton
            href={`/${locale}/expert-help`}
            className="mt-8"
            size="lg"
          >
            {copy.nav.expertHelp}
          </LinkButton>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/${locale}/services/${service.slug}`}
              className="group block h-full"
            >
              <Card as="article" className="h-full transition group-hover:-translate-y-1 group-hover:border-amber-300 group-hover:shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-700">
                  {pageCopy.cardEyebrow}
                </p>
                <h2 className="mt-4 text-2xl font-black text-slate-950">
                  {service.title[locale]}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {service.summary[locale]}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.experts[locale].slice(0, 3).map((expert) => (
                    <Badge key={expert}>{expert}</Badge>
                  ))}
                </div>
                <p className="mt-6 text-sm font-black text-slate-950 group-hover:text-amber-700">
                  {pageCopy.viewPackage}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
