/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/request-ip
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { headers } from "next/headers";

/** Best-effort client IP from edge / reverse-proxy headers (for rate limiting). */
export async function getTrustedClientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return h.get("x-real-ip")?.trim() ?? "unknown";
}
