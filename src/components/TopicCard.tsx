/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/TopicCard
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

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
    <div className="relative z-0 h-full">
      <Link
        href={`/${locale}/topics/${topic.slug}`}
        className="group block h-full outline-none focus-visible:ring-4 focus-visible:ring-blue-100 rounded-[2.5rem]"
        prefetch
      >
        <Card
          as="article"
          className="flex h-full min-h-52 flex-col justify-between gap-6 transition group-hover:-translate-y-1 group-hover:border-blue-300 group-hover:shadow-xl"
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
          <div className="mt-auto flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-700/90">
              {copy.topics.cardExpertHint}
            </span>
            <span className="text-sm font-bold text-slate-950 group-hover:text-blue-700">
              {copy.common.readGuide}
            </span>
          </div>
        </Card>
      </Link>
    </div>
  );
}
