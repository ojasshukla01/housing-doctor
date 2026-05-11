/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/dashboard-nav.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import { getWorkspaceAccess } from "@/lib/dashboard-authz";
import { getVisibleWorkspaceTabs, resolveEffectiveWorkspaceTab } from "@/lib/dashboard-nav";
import type { WorkspaceTabId } from "@/lib/workspace-tab";

describe("dashboard-nav", () => {
  it("hides activity and exports for resident roles", () => {
    const member = getWorkspaceAccess("member");
    const tabs = getVisibleWorkspaceTabs(member);
    expect(tabs).not.toContain("activity");
    expect(tabs).not.toContain("exports");
    expect(tabs).toEqual([
      "overview",
      "operations",
      "vault",
      "settings",
    ] satisfies WorkspaceTabId[]);
  });

  it("shows activity for secretary", () => {
    const sec = getWorkspaceAccess("secretary");
    expect(getVisibleWorkspaceTabs(sec)).toContain("activity");
    expect(getVisibleWorkspaceTabs(sec)).toContain("exports");
  });

  it("normalizes hidden tab in URL to overview", () => {
    const member = getWorkspaceAccess("member");
    expect(resolveEffectiveWorkspaceTab(member, "activity")).toBe("overview");
    expect(resolveEffectiveWorkspaceTab(member, "exports")).toBe("overview");
    expect(resolveEffectiveWorkspaceTab(member, "overview")).toBe("overview");
  });
});
