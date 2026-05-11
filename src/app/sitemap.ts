/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/sitemap
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { MetadataRoute } from "next";
import { topics } from "@/content/site";
import { services } from "@/content/platform";
import { locales } from "@/lib/i18n";

// Update this to your production domain before deploying
const BASE_URL = "https://housing-doctor.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  // Static locale-level pages
  const staticPages = [
    "",         // home
    "/platform",
    "/services",
    "/dashboard",
    "/topics",
    "/faqs",
    "/expert-help",
  ];

  const staticEntries: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    staticPages.map((path) => ({
      url: `${BASE_URL}/${locale}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${BASE_URL}/${l}${path}`])
        ),
      },
    }))
  );

  // Topic detail pages
  const topicEntries: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    topics.map((topic) => ({
      url: `${BASE_URL}/${locale}/topics/${topic.slug}`,
      lastModified: topic.lastReviewedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${BASE_URL}/${l}/topics/${topic.slug}`])
        ),
      },
    }))
  );

  // Service detail pages
  const serviceEntries: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    services.map((service) => ({
      url: `${BASE_URL}/${locale}/services/${service.slug}`,
      lastModified: service.lastReviewedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${BASE_URL}/${l}/services/${service.slug}`])
        ),
      },
    }))
  );

  return [...staticEntries, ...topicEntries, ...serviceEntries];
}
