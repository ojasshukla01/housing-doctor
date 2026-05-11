/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/workspace-tab
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

export const WORKSPACE_TAB_IDS = [
  "overview",
  "operations",
  "vault",
  "activity",
  "settings",
  "exports",
] as const;

export type WorkspaceTabId = (typeof WORKSPACE_TAB_IDS)[number];
