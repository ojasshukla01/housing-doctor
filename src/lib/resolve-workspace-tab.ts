/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/resolve-workspace-tab
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { WORKSPACE_TAB_IDS, type WorkspaceTabId } from "./workspace-tab";

export function resolveWorkspaceTab(
  raw: string | string[] | undefined,
): WorkspaceTabId {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value && (WORKSPACE_TAB_IDS as readonly string[]).includes(value)) {
    return value as WorkspaceTabId;
  }
  return "overview";
}
