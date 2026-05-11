/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/workspace-url
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Locale } from "@/lib/i18n";
import type { WorkspaceTabId } from "@/lib/workspace-tab";

/**
 * Builds dashboard URL with `tab` and optional `module` (operations module slug).
 */
export function buildDashboardWorkspaceHref(
  locale: Locale,
  tab: WorkspaceTabId,
  operationsModuleSlug?: string,
): string {
  const q = new URLSearchParams();
  q.set("tab", tab);
  if (tab === "operations" && operationsModuleSlug) {
    q.set("module", operationsModuleSlug);
  }
  return `/${locale}/dashboard?${q.toString()}`;
}

export function resolveWorkspaceModuleSlug(
  raw: string | string[] | undefined,
  validSlugs: readonly string[],
  fallback: string,
): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value && validSlugs.includes(value)) {
    return value;
  }
  return fallback;
}

/**
 * Returns true when RSC `searchParams` match the live browser query string (legacy helper).
 */
export function workspaceServerPropsMatchUrl(
  activeTab: WorkspaceTabId,
  activeModuleSlug: string,
  urlTab: WorkspaceTabId,
  urlModuleSlug: string,
): boolean {
  return activeTab === urlTab && activeModuleSlug === urlModuleSlug;
}
