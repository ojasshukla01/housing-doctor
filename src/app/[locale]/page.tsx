import { TopicCard } from "@/components/TopicCard";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  dictionary,
  faqs,
  sectionGuide,
  serviceAreas,
  topics,
} from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";

type HomePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleHomePage({ params }: HomePageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];

  return (
    <>
      <PageHero
        eyebrow={copy.home.eyebrow}
        title={copy.home.title}
        subtitle={copy.home.subtitle}
        actions={
          <>
            <LinkButton href={`/${locale}/topics`} size="lg">
              {copy.home.primaryCta}
            </LinkButton>
            <LinkButton href={`/${locale}/expert-help`} variant="secondary" size="lg">
              {copy.home.secondaryCta}
            </LinkButton>
          </>
        }
        aside={
          <Card className="shadow-2xl shadow-amber-100">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-slate-500">
              {copy.common.launchFocus}
            </p>
            <div className="mt-5 grid gap-3">
              {serviceAreas.map((area) => (
                <Card key={area} variant="soft" padding="sm" className="rounded-2xl text-sm font-bold text-slate-700">
                  {area}
                </Card>
              ))}
            </div>
            <Card variant="dark" padding="sm" className="mt-6 rounded-2xl">
              <p className="text-3xl font-black">{topics.length}+</p>
              <p className="mt-1 text-sm text-slate-300">
                {copy.common.startingAreas}
              </p>
            </Card>
          </Card>
        }
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionHeader
          eyebrow="Housing Doctor"
          title={sectionGuide.title[locale]}
          subtitle={sectionGuide.subtitle[locale]}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sectionGuide.items.map((item) => (
            <Card
              as="article"
              key={item.id}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <h2 className="text-2xl font-black text-slate-950">
                  {item.title[locale]}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.summary[locale]}
                </p>
                <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold leading-6 text-amber-900">
                  {item.bestFor[locale]}
                </p>
              </div>
              <LinkButton
                href={`/${locale}${item.href}`}
                variant="secondary"
                className="mt-6 w-fit"
              >
                {item.title[locale]}
              </LinkButton>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <SectionHeader
          title={copy.home.categoriesTitle}
          subtitle={copy.home.categoriesSubtitle}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {topics.map((topic) => (
            <TopicCard key={topic.slug} locale={locale} topic={topic} />
          ))}
        </div>
      </section>

      <section className="bg-amber-100/60">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <h2 className="text-4xl font-black tracking-tight text-slate-950">
              {copy.home.expertTitle}
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-700">
              {copy.home.expertSubtitle}
            </p>
            <LinkButton
              href={`/${locale}/expert-help`}
              className="mt-8"
              size="lg"
            >
              {copy.home.secondaryCta}
            </LinkButton>
          </div>
          <div className="grid gap-4">
            {faqs.slice(0, 3).map((faq) => (
              <Card
                as="article"
                key={faq.question.en}
                className="shadow-sm shadow-amber-200"
              >
                <p className="text-lg font-black text-slate-950">
                  {faq.question[locale]}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {faq.answer[locale]}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
