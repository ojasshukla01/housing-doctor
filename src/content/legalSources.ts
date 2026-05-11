/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module content/legalSources
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Locale } from "@/lib/i18n";

export type VerificationStatus =
  | "officially_sourced"
  | "cross_checked"
  | "expert_review_required"
  | "society_specific";

export type LegalSource = {
  id: string;
  title: string;
  publisher: string;
  sourceType: "official" | "statute" | "rule" | "portal" | "secondary";
  url: string;
  versionDate?: string;
  note?: string;
};

export type SourceReference = {
  sourceId: string;
  sections: string[];
  sourceUrlFragment?: string;
  relevance: Record<Locale, string>;
};

export type SourceBackedContent = {
  verificationStatus: VerificationStatus;
  lastReviewedAt: string;
  reviewNote: Record<Locale, string>;
  sourceRefs: SourceReference[];
};

export const legalSources: LegalSource[] = [
  {
    id: "maha-model-bylaws-2014",
    title: "Model Bye-Laws of Co-operative Housing Society, 2014",
    publisher: "Commissioner for Co-operation and Registrar, Co-operative Societies, Maharashtra",
    sourceType: "official",
    url: "https://sahakarayukta.maharashtra.gov.in/SITE/PDF/Rules_Acts_Bylaws/Model_Bye_Laws_of_Coop_Housing_Society_New_Flatowner_Type_(2-9-14)%20(1).pdf",
    versionDate: "2014-09-02",
    note: "Official model bye-laws are a baseline. A specific society may have adopted amendments or older bye-laws.",
  },
  {
    id: "mcs-act-1960",
    title: "Maharashtra Co-operative Societies Act, 1960",
    publisher: "India Code / Government of India",
    sourceType: "statute",
    url: "https://www.indiacode.nic.in/handle/123456789/10103?view_type=browse",
    note: "Statutory source for co-operative society administration, audit, recovery, and dispute framework.",
  },
  {
    id: "mcs-election-rules-2014",
    title: "Maharashtra Co-operative Societies (Election to Committee) Rules, 2014",
    publisher: "India Code / Government of India",
    sourceType: "rule",
    url: "https://upload.indiacode.nic.in/showfile?actid=AC_MH_166_1464_00001_00001_1609743024291&filename=election_rules_6_04_2021_english_housign_rules.pdf&type=rule",
    versionDate: "2021-04-06",
    note: "Includes election process references and later housing society amendments.",
  },
  {
    id: "maha-deemed-conveyance-system",
    title: "Online Deemed Conveyance Management System",
    publisher: "Department of Co-operation, Marketing and Textiles, Maharashtra",
    sourceType: "portal",
    url: "https://mahasahakar.maharashtra.gov.in/en/online-deemed-conveyance-management-system/",
    note: "Official government portal explaining deemed conveyance process and online application flow.",
  },
  {
    id: "mofa-section-11-deemed-conveyance",
    title: "MOFA Section 11 deemed conveyance framework",
    publisher: "Maharashtra Government / Deemed Conveyance system reference",
    sourceType: "statute",
    url: "https://mahasahakar.maharashtra.gov.in/en/online-deemed-conveyance-management-system/",
    note: "Used for high-level deemed conveyance context. Final filing should be verified against the current MOFA text and competent authority requirements.",
  },
  {
    id: "rera-2016",
    title: "Real Estate (Regulation and Development) Act, 2016",
    publisher: "India Code / Government of India",
    sourceType: "statute",
    url: "https://www.indiacode.nic.in/handle/123456789/2158?view_type=browse",
    versionDate: "2016-03-25",
    note: "National RERA framework for promoters, allottees, and association formation. Confirm amendments, Maharashtra RERA rules, and MahaRERA portal forms for filing.",
  },
  {
    id: "society-specific-bylaws",
    title: "Society-specific registered bye-laws and amendments",
    publisher: "Individual co-operative housing society",
    sourceType: "official",
    url: "#",
    note: "Placeholder source for future uploaded society bye-laws, registered amendments, resolutions, and society-specific documents.",
  },
];

export function getLegalSource(sourceId: string) {
  return legalSources.find((source) => source.id === sourceId);
}

export function getSourceReferenceHref(reference: SourceReference) {
  const source = getLegalSource(reference.sourceId);

  if (!source || source.url === "#") {
    return undefined;
  }

  if (reference.sourceUrlFragment) {
    return `${source.url}${reference.sourceUrlFragment}`;
  }

  if (source.url.toLowerCase().includes(".pdf") && reference.sections[0]) {
    return `${source.url}#search=${encodeURIComponent(reference.sections[0])}`;
  }

  return source.url;
}
