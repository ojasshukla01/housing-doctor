import Link from "next/link";
import { dictionary } from "@/content/site";
import { Card } from "@/components/ui/Card";
import type { Topic } from "@/content/site";
import type { Locale } from "@/lib/i18n";

type TopicCardProps = {
  locale: Locale;
  topic: Topic;
};

export function TopicCard({ locale, topic }: TopicCardProps) {
  const copy = dictionary[locale];

  return (
    <Link href={`/${locale}/topics/${topic.slug}`} className="group block h-full">
      <Card
        as="article"
        className="flex h-full min-h-52 flex-col justify-between gap-8 transition group-hover:-translate-y-1 group-hover:border-amber-300 group-hover:shadow-xl"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-600">
            {copy.common.guide}
          </p>
          <h3 className="mt-4 text-2xl font-black tracking-tight text-slate-950">
            {topic.title[locale]}
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {topic.summary[locale]}
          </p>
        </div>
        <span className="text-sm font-bold text-slate-950 group-hover:text-amber-700">
          {copy.common.readGuide}
        </span>
      </Card>
    </Link>
  );
}
