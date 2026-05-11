/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/dashboard-audit
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { db } from "@/db";
import { auditEvents } from "@/db/schema";

export async function logDashboardAudit(opts: {
  societyId: string;
  actorMemberId: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  details?: Record<string, unknown>;
}): Promise<void> {
  try {
    await db.insert(auditEvents).values({
      societyId: opts.societyId,
      actorMemberId: opts.actorMemberId,
      action: opts.action,
      entityType: opts.entityType,
      entityId: opts.entityId ?? null,
      details: opts.details ? JSON.stringify(opts.details) : null,
    });
  } catch (err) {
    console.error("[logDashboardAudit]", err);
  }
}
