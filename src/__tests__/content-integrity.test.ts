/**
 * @fileoverview Vitest — content integrity and smoke route assumptions.
 * @module __tests__/content-integrity.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import { services } from "@/content/platform";
import { topics } from "@/content/site";
import { validateContentIntegrity } from "@/lib/content-integrity";
import { locales } from "@/lib/i18n";

describe("content integrity", () => {
  it("has no broken slugs or missing localized content", () => {
    const result = validateContentIntegrity();

    expect(result.errors).toEqual([]);
    expect(result.ok).toBe(true);
  });

  it("can generate smoke routes for core localized pages", () => {
    const staticRoutes = locales.flatMap((locale) => [
      `/${locale}`,
      `/${locale}/platform`,
      `/${locale}/services`,
      `/${locale}/dashboard`,
      `/${locale}/topics/${topics[0].slug}`,
      `/${locale}/services/${services[0].slug}`,
    ]);

    expect(staticRoutes).toContain("/en/platform");
    expect(staticRoutes).toContain("/mr/services");
    expect(staticRoutes).toContain("/hi/dashboard");
    expect(staticRoutes.every((route) => route.startsWith("/"))).toBe(true);
  });
});
