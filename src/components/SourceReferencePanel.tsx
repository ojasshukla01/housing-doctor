/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/SourceReferencePanel
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import {
  getLegalSource,
  getSourceReferenceHref,
  type SourceBackedContent,
} from "@/content/legalSources";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Locale } from "@/lib/i18n";

type SourceReferencePanelProps = {
  locale: Locale;
  content: SourceBackedContent;
};

const copy = {
  en: {
    title: "Source-backed guidance",
    subtitle: "Use these references to check the legal or by-law basis for this guidance.",
    lastReviewed: "Last reviewed",
    source: "Source",
    sections: "Relevant sections",
    relevance: "Why it matters here",
    viewSource: "View source",
    sourceHint: "Opens the source with the referenced section or search hint where supported.",
    disclaimer:
      "This guidance is for general understanding. Society-specific bye-laws, registered amendments, resolutions, orders, and professional advice may change the final answer.",
    status: {
      officially_sourced: "Officially sourced",
      cross_checked: "Cross-checked",
      expert_review_required: "Expert review required",
      society_specific: "Society specific",
    },
  },
  mr: {
    title: "स्रोतांवर आधारित मार्गदर्शन",
    subtitle: "या मार्गदर्शनाचा कायदेशीर किंवा बायलॉज आधार तपासण्यासाठी हे संदर्भ वापरा.",
    lastReviewed: "शेवटचे पुनरावलोकन",
    source: "स्रोत",
    sections: "संबंधित विभाग",
    relevance: "येथे का महत्त्वाचे आहे",
    viewSource: "स्रोत पाहा",
    sourceHint: "जिथे शक्य आहे तिथे संबंधित विभाग किंवा शोध संकेतासह स्रोत उघडतो.",
    disclaimer:
      "ही माहिती सामान्य समजासाठी आहे. सोसायटीचे विशिष्ट बायलॉज, नोंदणीकृत दुरुस्त्या, ठराव, आदेश आणि तज्ञ सल्ला अंतिम उत्तर बदलू शकतात.",
    status: {
      officially_sourced: "अधिकृत स्रोत",
      cross_checked: "क्रॉस-चेक केलेले",
      expert_review_required: "तज्ञ पुनरावलोकन आवश्यक",
      society_specific: "सोसायटी-विशिष्ट",
    },
  },
  hi: {
    title: "स्रोत-आधारित गाइडेंस",
    subtitle: "इस गाइडेंस का कानूनी या बायलॉज आधार जांचने के लिए ये संदर्भ देखें.",
    lastReviewed: "अंतिम समीक्षा",
    source: "स्रोत",
    sections: "संबंधित सेक्शन",
    relevance: "यहां क्यों महत्वपूर्ण है",
    viewSource: "स्रोत देखें",
    sourceHint: "जहां समर्थित हो, स्रोत संबंधित सेक्शन या सर्च संकेत के साथ खुलता है.",
    disclaimer:
      "यह जानकारी सामान्य समझ के लिए है. सोसायटी के विशेष बायलॉज, रजिस्टर्ड संशोधन, प्रस्ताव, आदेश और विशेषज्ञ सलाह अंतिम जवाब बदल सकते हैं.",
    status: {
      officially_sourced: "आधिकारिक स्रोत",
      cross_checked: "क्रॉस-चेक किया गया",
      expert_review_required: "विशेषज्ञ समीक्षा जरूरी",
      society_specific: "सोसायटी-विशिष्ट",
    },
  },
} satisfies Record<
  Locale,
  {
    title: string;
    subtitle: string;
    lastReviewed: string;
    source: string;
    sections: string;
    relevance: string;
    viewSource: string;
    sourceHint: string;
    disclaimer: string;
    status: Record<SourceBackedContent["verificationStatus"], string>;
  }
>;

export function SourceReferencePanel({
  locale,
  content,
}: SourceReferencePanelProps) {
  const labels = copy[locale];
  const statusBadgeVariant =
    content.verificationStatus === "expert_review_required" ||
    content.verificationStatus === "society_specific"
      ? "secondary"
      : "success";

  return (
    <Card as="section" className="mt-8 border-slate-200">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Badge variant={statusBadgeVariant}>
            {labels.status[content.verificationStatus]}
          </Badge>
          <h2 className="mt-4 text-3xl font-black text-slate-950">
            {labels.title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {labels.subtitle}
          </p>
        </div>
        <p className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-600">
          {labels.lastReviewed}: {content.lastReviewedAt}
        </p>
      </div>

      <div className="mt-6 grid gap-4">
        {content.sourceRefs.map((reference) => {
          const source = getLegalSource(reference.sourceId);
          const sourceHref = getSourceReferenceHref(reference);

          return (
            <article
              key={`${reference.sourceId}-${reference.sections.join("-")}`}
              className="rounded-3xl border border-slate-100 bg-slate-50 p-5 transition-colors hover:bg-slate-100"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <Badge variant="primary" className="uppercase tracking-[0.16em]">
                    {labels.source}
                  </Badge>
                  <h3 className="mt-2 text-lg font-black text-slate-950">
                    {source?.title ?? reference.sourceId}
                  </h3>
                  {source ? (
                    <p className="mt-1 text-sm font-semibold text-slate-500">
                      {source.publisher}
                    </p>
                  ) : null}
                </div>
                {sourceHref ? (
                  <a
                    href={sourceHref}
                    target="_blank"
                    rel="noreferrer"
                    title={labels.sourceHint}
                    className="rounded-full bg-slate-950 px-4 py-2 text-sm font-black text-white hover:bg-slate-800"
                  >
                    {labels.viewSource}
                  </a>
                ) : null}
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-black text-slate-800">
                    {labels.sections}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {reference.sections.map((section) => (
                      <Badge key={section} variant="outline">
                        {section}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-black text-slate-800">
                    {labels.relevance}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {reference.relevance[locale]}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-5 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-semibold leading-6 text-blue-900">
        {content.reviewNote[locale]} {labels.disclaimer}
      </p>
    </Card>
  );
}
