/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/locale-switch.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import { swapLocaleInPathname } from "@/lib/locale-switch";

describe("swapLocaleInPathname", () => {
  it("replaces the locale prefix and preserves the rest of the path", () => {
    expect(swapLocaleInPathname("/en/dashboard", "mr")).toBe("/mr/dashboard");
    expect(swapLocaleInPathname("/mr/dashboard/foo", "hi")).toBe("/hi/dashboard/foo");
    expect(swapLocaleInPathname("/hi", "en")).toBe("/en");
  });
});
