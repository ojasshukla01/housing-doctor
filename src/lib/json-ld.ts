/**
 * @fileoverview Schema.org JSON-LD builders (WebSite, Organization, FAQ, HowTo, Breadcrumb).
 * @module lib/json-ld
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 *
 * Site-wide graphs: `GET /jsonld/website`, `GET /jsonld/organization`.
 */

const BASE_URL = "https://housing-doctor.com";

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Housing Doctor",
    url: BASE_URL,
    description:
      "Practical guidance, FAQs, checklists, and expert help for cooperative housing societies in Mumbai, suburbs, and Maharashtra.",
    inLanguage: ["en-IN", "mr-IN", "hi-IN"],
    publisher: {
      "@type": "Organization",
      name: "Housing Doctor",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/icon.svg`,
      },
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/en/topics`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Housing Doctor",
    url: BASE_URL,
    logo: `${BASE_URL}/icon.svg`,
    description:
      "Housing society guidance, FAQs, and expert help for Maharashtra cooperative housing society members, secretaries, and committees.",
    areaServed: [
      "Mumbai",
      "Thane",
      "Navi Mumbai",
      "Kalyan-Dombivli",
      "Pune",
      "Maharashtra",
    ],
    serviceType: [
      "Housing society guidance",
      "Deemed conveyance assistance",
      "Redevelopment guidance",
      "Society audit guidance",
      "Society elections guidance",
    ],
  };
}

export function buildFaqPageSchema(
  faqs: Array<{
    question: { en: string };
    answer: { en: string };
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question.en,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer.en,
      },
    })),
  };
}

export function buildHowToSchema({
  title,
  description,
  steps,
  locale,
  slug,
}: {
  title: string;
  description: string;
  steps: string[];
  locale: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: title,
    description,
    inLanguage: locale === "mr" ? "mr-IN" : locale === "hi" ? "hi-IN" : "en-IN",
    url: `${BASE_URL}/${locale}/topics/${slug}`,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step,
    })),
  };
}

export function buildBreadcrumbSchema(
  crumbs: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}
