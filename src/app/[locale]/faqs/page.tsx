import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dictionary, faqs, topics } from "@/content/site";
import { getLocale, locales } from "@/lib/i18n";

type FaqsPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function FaqsPage({ params }: FaqsPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const copy = dictionary[locale];

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
      <SectionHeader
        eyebrow="Housing Doctor"
        title={copy.faqs.title}
        subtitle={copy.faqs.subtitle}
      />

      <div className="mt-10 grid gap-5">
        {faqs.map((faq) => {
          const topic = topics.find((item) => item.slug === faq.topicSlug);

          return (
            <Card
              as="article"
              key={faq.question.en}
            >
              {topic ? (
                <Link
                  href={`/${locale}/topics/${topic.slug}`}
                  className="text-xs font-bold uppercase tracking-[0.24em] text-amber-700"
                >
                  {topic.title[locale]}
                </Link>
              ) : null}
              <h2 className="mt-3 text-2xl font-black text-slate-950">
                {faq.question[locale]}
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                {faq.answer[locale]}
              </p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
