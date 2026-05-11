/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/legalSources.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import { getSourceReferenceHref, legalSources } from "@/content/legalSources";
import { services } from "@/content/platform";
import { topics } from "@/content/site";
import { locales } from "@/lib/i18n";

describe("legal source references", () => {
  it("has complete legal source records", () => {
    for (const source of legalSources) {
      expect(source.id).toBeTruthy();
      expect(source.title).toBeTruthy();
      expect(source.publisher).toBeTruthy();
      expect(source.url).toBeTruthy();
    }
  });

  it("maps every topic and service to known sources with localized relevance", () => {
    const knownSourceIds = new Set(legalSources.map((source) => source.id));
    const sourceBackedItems = [...topics, ...services];

    for (const item of sourceBackedItems) {
      expect(item.sourceRefs.length).toBeGreaterThan(0);
      expect(item.lastReviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);

      for (const locale of locales) {
        expect(item.reviewNote[locale]).toBeTruthy();
      }

      for (const reference of item.sourceRefs) {
        expect(knownSourceIds.has(reference.sourceId)).toBe(true);
        expect(reference.sections.length).toBeGreaterThan(0);

        for (const locale of locales) {
          expect(reference.relevance[locale]).toBeTruthy();
        }
      }
    }
  });

  it("generates source links that include section/search hints where possible", () => {
    const sourceBackedItems = [...topics, ...services];

    for (const item of sourceBackedItems) {
      for (const reference of item.sourceRefs) {
        const href = getSourceReferenceHref(reference);

        if (reference.sourceId === "society-specific-bylaws") {
          expect(href).toBeUndefined();
          continue;
        }

        expect(href).toMatch(/^https:\/\//);

        if (href?.toLowerCase().includes(".pdf")) {
          expect(href).toContain("#search=");
        }
      }
    }
  });
});
