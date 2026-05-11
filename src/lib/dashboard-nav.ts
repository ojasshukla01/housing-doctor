/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/dashboard-nav
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { WorkspaceAccess } from "@/lib/dashboard-authz";
import type { WorkspaceTabId } from "@/lib/workspace-tab";
import { WORKSPACE_TAB_IDS } from "@/lib/workspace-tab";

/**
 * Primary navigation items for the society workspace, ordered for sidebar UX.
 * Hides areas the role cannot use (reduces empty states and cognitive load).
 */
export function getVisibleWorkspaceTabs(access: WorkspaceAccess): WorkspaceTabId[] {
  const tabs: WorkspaceTabId[] = ["overview", "operations"];
  if (access.canViewVault) {
    tabs.push("vault");
  }
  if (access.canViewAuditLog) {
    tabs.push("activity");
  }
  tabs.push("settings");
  if (access.canExportAny) {
    tabs.push("exports");
  }
  return tabs;
}

export function isWorkspaceTabVisible(
  access: WorkspaceAccess,
  tab: WorkspaceTabId,
): boolean {
  return getVisibleWorkspaceTabs(access).includes(tab);
}

/** When URL contains a tab hidden for this role, normalize to overview. */
export function resolveEffectiveWorkspaceTab(
  access: WorkspaceAccess,
  rawTab: WorkspaceTabId,
): WorkspaceTabId {
  if (isWorkspaceTabVisible(access, rawTab)) {
    return rawTab;
  }
  return "overview";
}

export function isValidWorkspaceTab(value: string | undefined): value is WorkspaceTabId {
  return !!value && (WORKSPACE_TAB_IDS as readonly string[]).includes(value);
}
