/**
 * @fileoverview Derives expert-help topic hints from dashboard register rows / society focus.
 * @module lib/dashboard-expert-suggestion
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { dashboardModules } from "@/content/platform";
import { topics } from "@/content/site";
import type { dashboardRecords } from "@/db/schema";
import type { Locale } from "@/lib/i18n";

const ATTENTION_STATUSES = new Set([
  "Recovery",
  "Pending",
  "Unpaid",
  "Review due",
  "Draft",
  "Open",
  "Missing",
  "Review needed",
  "Nominee pending",
]);

/** Dashboard module → closest topic guide for expert routing */
const MODULE_TO_TOPIC_SLUG: Record<string, string> = {
  notices: "statutory-registers-chs",
  complaints: "defaulter-recovery",
  members: "nomination-transfer",
  vendors: "redevelopment",
  billing: "defaulter-recovery",
  audit: "accounts-audit",
  documents: "statutory-registers-chs",
  meetings: "society-elections",
};

const MODULE_PRIORITY = [
  "billing",
  "meetings",
  "audit",
  "documents",
  "members",
  "complaints",
  "notices",
  "vendors",
] as const;

function countAttention(
  records: Array<typeof dashboardRecords.$inferSelect>,
  moduleSlug: string,
): number {
  return records.filter(
    (r) =>
      r.moduleSlug === moduleSlug && ATTENTION_STATUSES.has(r.status),
  ).length;
}

export type DashboardExpertSuggestion = {
  topicSlug: string;
  topicTitle: string;
  expertHint: string;
  reason: Record<Locale, string>;
};

/** Pick a topic + expert hint from society dashboard rows (open items) or society.focus_topic_slug. */
export function getDashboardExpertSuggestion(
  locale: Locale,
  dbRecords: Array<typeof dashboardRecords.$inferSelect>,
  focusTopicSlug: string | null | undefined,
): DashboardExpertSuggestion | null {
  const slugs = new Set(topics.map((t) => t.slug));
  if (focusTopicSlug && slugs.has(focusTopicSlug)) {
    const topic = topics.find((t) => t.slug === focusTopicSlug)!;
    return {
      topicSlug: topic.slug,
      topicTitle: topic.title[locale],
      expertHint: topic.expertTypes[locale][0] ?? topic.expertTypes.en[0],
      reason: {
        en: "Your society profile flags this area as a priority for professional support.",
        mr: "तुमच्या सोसायटी प्रोफाइलनुसार या विषयासाठी तज्ञ मदतीला प्राधान्य आहे.",
        hi: "आपकी सोसायटी प्रोफाइल के अनुसार इस विषय के लिए विशेषज्ञ सहायता प्राथमिक है।",
      },
    };
  }

  let bestSlug: string | null = null;
  let bestScore = 0;
  for (const slug of MODULE_PRIORITY) {
    const score = countAttention(dbRecords, slug);
    if (score > bestScore) {
      bestScore = score;
      bestSlug = MODULE_TO_TOPIC_SLUG[slug] ?? null;
    }
  }

  if (!bestSlug || bestScore === 0) {
    const fallback = topics.find((t) => t.slug === "accounts-audit");
    if (!fallback) return null;
    return {
      topicSlug: fallback.slug,
      topicTitle: fallback.title[locale],
      expertHint: fallback.expertTypes[locale][0] ?? fallback.expertTypes.en[0],
      reason: {
        en: "Keep a co-operative auditor or society consultant on call for filings and year-end compliance.",
        mr: "फाइलिंग आणि वर्ष अंत अनुपालनासाठी सहकारी ऑडिटर किंवा सोसायटी सल्लागार तयार ठेवा.",
        hi: "दाखिल और वर्ष-अंत अनुपालन के लिए सहकारी ऑडिटर या सोसायटी सलाहकार से जुड़े रहें।",
      },
    };
  }

  const topic = topics.find((t) => t.slug === bestSlug);
  if (!topic) return null;

  const modLabel =
    dashboardModules.find((m) => MODULE_TO_TOPIC_SLUG[m.slug] === bestSlug)
      ?.title ?? topic.title.en;

  return {
    topicSlug: topic.slug,
    topicTitle: topic.title[locale],
    expertHint: topic.expertTypes[locale][0] ?? topic.expertTypes.en[0],
    reason: {
      en: `Your “${modLabel}” board has items that usually need a professional — we suggest starting with a ${topic.expertTypes.en[0]}.`,
      mr: `"${modLabel}" मॉड्यूलमध्ये अशी नोंदी आहेत ज्यासाठी साधारणतः तज्ञ लागतो — सुरुवात ${topic.expertTypes.mr[0] ?? topic.expertTypes.en[0]} पासून करा.`,
      hi: `"${modLabel}" मॉड्यूल में ऐसे आइटम हैं जिनमें अक्सर विशेषज्ञ चाहिए — ${topic.expertTypes.hi[0] ?? topic.expertTypes.en[0]} से शुरुआत करें।`,
    },
  };
}
