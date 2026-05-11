/**
 * @fileoverview Vitest — dashboard workspace and login copy key parity across locales.
 * @module __tests__/dashboard-workspace-i18n.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import {
  dashboardAccessDescription,
  dashboardPageCopy,
  dashboardWorkspaceCopy,
} from "@/content/platform";
import { ALL_MEMBER_ROLES } from "@/lib/dashboard-authz";
import { locales } from "@/lib/i18n";

describe("dashboard workspace & login i18n parity", () => {
  it("dashboardWorkspaceCopy has identical keys across en, mr, hi", () => {
    const enKeys = Object.keys(dashboardWorkspaceCopy.en).sort();
    for (const locale of locales) {
      expect(Object.keys(dashboardWorkspaceCopy[locale]).sort()).toEqual(enKeys);
    }
  });

  it("dashboardPageCopy has identical keys across locales (incl. login strings)", () => {
    const enKeys = Object.keys(dashboardPageCopy.en).sort();
    for (const locale of locales) {
      expect(Object.keys(dashboardPageCopy[locale]).sort()).toEqual(enKeys);
    }
  });

  it("dashboardAccessDescription is non-empty for every known role × locale", () => {
    for (const locale of locales) {
      for (const role of ALL_MEMBER_ROLES) {
        expect(dashboardAccessDescription(locale, role).length).toBeGreaterThan(2);
      }
    }
  });
});
