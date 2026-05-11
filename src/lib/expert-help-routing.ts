/**
 * @fileoverview Expert-help URLs, UTM params, WhatsApp/issue draft helpers tied to topic slugs.
 * @module lib/expert-help-routing
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { topics } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export const KNOWN_TOPIC_SLUGS = new Set(topics.map((t) => t.slug));

const SERVICE_PACKAGE_TO_TOPIC: Record<string, string> = {
  "deemed-conveyance-package": "deemed-conveyance",
  "redevelopment-advisory": "redevelopment",
  "accounts-audit-compliance": "accounts-audit",
  "defaulter-recovery": "defaulter-recovery",
  "society-formation-election": "chs-formation-maharashtra",
  "structural-audit": "structural-audit",
};

/** Maps a marketing service package slug to the closest topic guide slug, if any. */
export function topicSlugForServicePackage(serviceSlug: string): string | undefined {
  return SERVICE_PACKAGE_TO_TOPIC[serviceSlug];
}

export function isKnownTopicSlug(slug: string | null | undefined): boolean {
  return Boolean(slug && KNOWN_TOPIC_SLUGS.has(slug));
}

export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
};

function cleanUtm(value: string | null): string | undefined {
  const v = value?.trim();
  return v && v.length > 0 ? v.slice(0, 120) : undefined;
}

/** Build `/[locale]/expert-help` search string for CRM attribution and prefill. */
export function buildExpertHelpSearch(
  topicSlug?: string | null,
  utm?: UtmParams,
): string {
  const q = new URLSearchParams();
  if (topicSlug && isKnownTopicSlug(topicSlug)) {
    q.set("topic", topicSlug);
  }
  const us = cleanUtm(utm?.utm_source ?? null);
  const um = cleanUtm(utm?.utm_medium ?? null);
  const uc = cleanUtm(utm?.utm_campaign ?? null);
  const uco = cleanUtm(utm?.utm_content ?? null);
  const ut = cleanUtm(utm?.utm_term ?? null);
  if (us) q.set("utm_source", us);
  if (um) q.set("utm_medium", um);
  if (uc) q.set("utm_campaign", uc);
  if (uco) q.set("utm_content", uco);
  if (ut) q.set("utm_term", ut);
  const s = q.toString();
  return s ? `?${s}` : "";
}

export function buildExpertHelpPath(
  locale: string,
  topicSlug?: string | null,
  utm?: UtmParams,
): string {
  return `/${locale}/expert-help${buildExpertHelpSearch(topicSlug, utm)}`;
}

/** Parse UTM keys from URLSearchParams (client or server). */
export function utmFromSearchParams(searchParams: {
  get(name: string): string | null;
}): UtmParams {
  return {
    utm_source: cleanUtm(searchParams.get("utm_source")),
    utm_medium: cleanUtm(searchParams.get("utm_medium")),
    utm_campaign: cleanUtm(searchParams.get("utm_campaign")),
    utm_content: cleanUtm(searchParams.get("utm_content")),
    utm_term: cleanUtm(searchParams.get("utm_term")),
  };
}

const ISSUE_STUB: Record<Locale, (topicTitle: string) => string> = {
  en: (topicTitle) =>
    `[Topic: ${topicTitle}]\n\n` +
    `Please describe your society’s situation (city, registration no. if known), timeline, and what you want an expert to handle.\n`,
  mr: (topicTitle) =>
    `[विषय: ${topicTitle}]\n\n` +
    `तुमच्या सोसायटीची स्थिती (शहर, नोंदणी क्र. उपलब्ध असल्यास), कालावधी आणि तज्ञाने कोणते काम करावे हे स्पष्ट करा.\n`,
  hi: (topicTitle) =>
    `[विषय: ${topicTitle}]\n\n` +
    `अपनी सोसायटी की स्थिति (शहर, रजिस्ट्रेशन नं. यदि हो), समयसीमा और विशेषज्ञ से कौन सा काम कराना है, लिखें।\n`,
};

/** Initial textarea draft when landing with ?topic=… */
export function buildExpertHelpIssueDraft(
  locale: Locale,
  topicSlug: string | null,
): string {
  if (!isKnownTopicSlug(topicSlug)) return "";
  const topic = topics.find((t) => t.slug === topicSlug);
  if (!topic) return "";
  return ISSUE_STUB[locale](topic.title[locale]);
}

/** WhatsApp prefill when user clicks from a topic context */
export function buildWhatsAppExpertPrefill(
  locale: Locale,
  topicSlug: string | null,
): string {
  if (!isKnownTopicSlug(topicSlug)) {
    return locale === "mr"
      ? "नमस्कार! मला माझ्या सोसायटीच्या समस्येबद्दल तज्ञ मदत हवी आहे."
      : locale === "hi"
        ? "नमस्ते! मुझे अपनी सोसायटी के लिए विशेषज्ञ सहायता चाहिए."
        : "Hello! I’d like expert help with my housing society.";
  }
  const topic = topics.find((t) => t.slug === topicSlug)!;
  const title = topic.title[locale];
  return locale === "mr"
    ? `नमस्कार! मला "${title}" विषयावर माझ्या सोसायटीसाठी तज्ञ मदत हवी आहे.`
    : locale === "hi"
      ? `नमस्ते! मुझे "${title}" पर अपनी सोसायटी के लिए विशेषज्ञ सहायता चाहिए।`
      : `Hello! I’d like expert help with my housing society regarding: ${title}.`;
}
