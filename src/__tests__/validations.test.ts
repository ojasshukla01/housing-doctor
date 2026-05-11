/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/validations.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import { expertHelpSchema } from "@/lib/validations";

const base = {
  name: "Test User",
  phone: "+91 98765 43210",
  city: "Mumbai",
  urgency: "General guidance" as const,
  issue: "Need guidance on society accounting for FY audit.",
  locale: "en" as const,
};

describe("expertHelpSchema", () => {
  it("accepts a valid payload", () => {
    const result = expertHelpSchema.safeParse(base);
    expect(result.success).toBe(true);
  });

  it("accepts honeypot empty, null, or omitted", () => {
    expect(expertHelpSchema.safeParse({ ...base, company: "" }).success).toBe(
      true,
    );
    expect(expertHelpSchema.safeParse({ ...base, company: null }).success).toBe(
      true,
    );
    expect(expertHelpSchema.safeParse({ ...base }).success).toBe(true);
  });

  it("rejects non-empty honeypot", () => {
    const result = expertHelpSchema.safeParse({ ...base, company: "Acme Inc" });
    expect(result.success).toBe(false);
  });

  it("accepts topic slug and UTM fields for CRM tagging", () => {
    const result = expertHelpSchema.safeParse({
      ...base,
      topicSlug: "society-elections",
      utmSource: "newsletter",
      utmMedium: "email",
      utmCampaign: "may-2026",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.topicSlug).toBe("society-elections");
      expect(result.data.utmSource).toBe("newsletter");
    }
  });

  it("rejects unknown topic slug", () => {
    const result = expertHelpSchema.safeParse({
      ...base,
      topicSlug: "not-a-real-topic",
    });
    expect(result.success).toBe(false);
  });

  it("accepts optional Turnstile token", () => {
    expect(
      expertHelpSchema.safeParse({
        ...base,
        turnstileToken: "test-token",
      }).success,
    ).toBe(true);
  });
});
