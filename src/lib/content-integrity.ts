/**
 * @fileoverview Validates topics, services, FAQs, and source-backed content invariants for CI/build.
 * @module lib/content-integrity
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import {
  capabilityCoverage,
  dashboardModules,
  platformModules,
  services,
} from "@/content/platform";
import { legalSources, type SourceBackedContent } from "@/content/legalSources";
import { faqs, topics } from "@/content/site";
import { locales, type Locale } from "@/lib/i18n";

type LocalizedRecord = Partial<Record<Locale, unknown>>;

function hasEveryLocale(value: LocalizedRecord) {
  return locales.every((locale) => {
    const entry = value[locale];
    return Array.isArray(entry) ? entry.length > 0 : Boolean(entry);
  });
}

function collectDuplicateSlugs(items: { slug: string }[]) {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const item of items) {
    if (seen.has(item.slug)) {
      duplicates.add(item.slug);
    }
    seen.add(item.slug);
  }

  return [...duplicates];
}

function validateSourceBackedContent(
  content: SourceBackedContent,
  label: string,
  knownSourceIds: Set<string>,
) {
  const errors: string[] = [];

  if (!content.verificationStatus) {
    errors.push(`${label} is missing verification status`);
  }

  if (!content.lastReviewedAt) {
    errors.push(`${label} is missing last reviewed date`);
  }

  if (!hasEveryLocale(content.reviewNote)) {
    errors.push(`${label} is missing localized review note`);
  }

  if (content.sourceRefs.length === 0) {
    errors.push(`${label} must have at least one source reference`);
  }

  for (const reference of content.sourceRefs) {
    if (!knownSourceIds.has(reference.sourceId)) {
      errors.push(`${label} references unknown source: ${reference.sourceId}`);
    }
    if (reference.sections.length === 0) {
      errors.push(`${label} has a source reference without sections`);
    }
    if (!hasEveryLocale(reference.relevance)) {
      errors.push(`${label} has a source reference without localized relevance`);
    }
  }

  return errors;
}

export function validateContentIntegrity() {
  const errors: string[] = [];
  const topicSlugs = new Set(topics.map((topic) => topic.slug));
  const knownSourceIds = new Set(legalSources.map((source) => source.id));
  const serviceDuplicates = collectDuplicateSlugs(services);
  const topicDuplicates = collectDuplicateSlugs(topics);

  for (const source of legalSources) {
    if (!source.id || !source.title || !source.publisher || !source.url) {
      errors.push(`Legal source is missing required fields: ${source.id}`);
    }
  }

  if (topicDuplicates.length > 0) {
    errors.push(`Duplicate topic slugs: ${topicDuplicates.join(", ")}`);
  }

  if (serviceDuplicates.length > 0) {
    errors.push(`Duplicate service slugs: ${serviceDuplicates.join(", ")}`);
  }

  for (const faq of faqs) {
    if (!topicSlugs.has(faq.topicSlug)) {
      errors.push(`FAQ references missing topic slug: ${faq.topicSlug}`);
    }
    if (!hasEveryLocale(faq.question) || !hasEveryLocale(faq.answer)) {
      errors.push(`FAQ is missing localized content: ${faq.question.en}`);
    }
  }

  for (const topic of topics) {
    if (
      !hasEveryLocale(topic.title) ||
      !hasEveryLocale(topic.summary) ||
      !hasEveryLocale(topic.whyItMatters) ||
      !hasEveryLocale(topic.steps) ||
      !hasEveryLocale(topic.documents) ||
      !hasEveryLocale(topic.expertTypes)
    ) {
      errors.push(`Topic is missing localized content: ${topic.slug}`);
    }
    errors.push(
      ...validateSourceBackedContent(topic, `Topic ${topic.slug}`, knownSourceIds),
    );
  }

  for (const platformModule of platformModules) {
    if (
      !hasEveryLocale(platformModule.title) ||
      !hasEveryLocale(platformModule.summary) ||
      !hasEveryLocale(platformModule.features)
    ) {
      errors.push(`Platform module is missing localized content: ${platformModule.slug}`);
    }
  }

  for (const coverage of capabilityCoverage) {
    if (
      !hasEveryLocale(coverage.title) ||
      !hasEveryLocale(coverage.summary) ||
      !hasEveryLocale(coverage.inclusions)
    ) {
      errors.push(`Capability coverage is missing localized content: ${coverage.slug}`);
    }
  }

  for (const service of services) {
    if (
      !hasEveryLocale(service.title) ||
      !hasEveryLocale(service.summary) ||
      !hasEveryLocale(service.outcomes) ||
      !hasEveryLocale(service.documents) ||
      !hasEveryLocale(service.experts) ||
      !hasEveryLocale(service.process)
    ) {
      errors.push(`Service is missing localized content: ${service.slug}`);
    }
    errors.push(
      ...validateSourceBackedContent(
        service,
        `Service ${service.slug}`,
        knownSourceIds,
      ),
    );
  }

  for (const dashboardModule of dashboardModules) {
    if (dashboardModule.fields.length !== 3) {
      errors.push(`Dashboard module should have 3 demo fields: ${dashboardModule.slug}`);
    }
    if (dashboardModule.records.length === 0) {
      errors.push(`Dashboard module has no seed records: ${dashboardModule.slug}`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
  };
}
