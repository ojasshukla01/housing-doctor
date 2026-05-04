import { TopicCard } from "@/components/TopicCard";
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

export default async function TopicsPage({ params }: TopicsPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <SectionHeader
        eyebrow="Housing Doctor"
        title={copy.topics.title}
        subtitle={copy.topics.subtitle}
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {topics.map((topic) => (
          <TopicCard key={topic.slug} locale={locale} topic={topic} />
        ))}
      </div>
    </section>
  );
}
