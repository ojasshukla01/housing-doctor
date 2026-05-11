/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/i18n.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import { getLocale, isLocale, localeLabels, locales } from "@/lib/i18n";

describe("i18n helpers", () => {
  it("recognizes supported locales", () => {
    expect(locales).toEqual(["en", "mr", "hi"]);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("mr")).toBe(true);
    expect(isLocale("hi")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("falls back to English for unsupported locale values", () => {
    expect(getLocale(undefined)).toBe("en");
    expect(getLocale("fr")).toBe("en");
    expect(getLocale("mr")).toBe("mr");
  });

  it("has a display label for every locale", () => {
    for (const locale of locales) {
      expect(localeLabels[locale]).toBeTruthy();
    }
  });
});
