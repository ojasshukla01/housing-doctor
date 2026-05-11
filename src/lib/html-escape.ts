/**
 * @fileoverview Escape text for safe embedding in HTML (entity encoding).
 * @module lib/html-escape
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

export function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
