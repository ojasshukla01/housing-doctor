import type { Metadata } from "next";
import { TopicCard } from "@/components/TopicCard";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dictionary, topics } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";

type TopicsPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: TopicsPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];
  return {
    title: copy.topics.title,
    description: copy.topics.subtitle,
  };
}

export default async function TopicsPage({ params }: TopicsPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];

  return (
    <>
      <PageHero
        eyebrow="Housing Doctor"
        title={copy.topics.title}
        subtitle={copy.topics.subtitle}
      />
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {topics.map((topic, index) => (
            <TopicCard key={topic.slug} locale={locale} topic={topic} index={index} />
          ))}
        </div>
      </section>
      <CTASection locale={locale} />
    </>
  );
}
