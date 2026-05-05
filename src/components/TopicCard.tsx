import Link from "next/link";
import * as motion from "framer-motion/client";
import { dictionary } from "@/content/site";
import { Card } from "@/components/ui/Card";
import type { Topic } from "@/content/site";
import type { Locale } from "@/lib/i18n";

type TopicCardProps = {
  locale: Locale;
  topic: Topic;
  index?: number;
};

export function TopicCard({ locale, topic, index = 0 }: TopicCardProps) {
  const copy = dictionary[locale];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/${locale}/topics/${topic.slug}`} className="group block h-full">
      <Card
        as="article"
        className="flex h-full min-h-52 flex-col justify-between gap-8 transition group-hover:-translate-y-1 group-hover:border-blue-300 group-hover:shadow-xl"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-blue-600">
            {copy.common.guide}
          </p>
          <h3 className="mt-4 text-2xl font-black tracking-tight text-slate-950">
            {topic.title[locale]}
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {topic.summary[locale]}
          </p>
        </div>
        <span className="text-sm font-bold text-slate-950 group-hover:text-blue-700">
          {copy.common.readGuide}
        </span>
      </Card>
      </Link>
    </motion.div>
  );
}
