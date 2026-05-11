/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/workspace/WorkspaceActivitySection
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dashboardWorkspaceCopy } from "@/content/platform";
import type { WorkspaceAccess } from "@/lib/dashboard-authz";
import type { Locale } from "@/lib/i18n";

import type { WorkspaceAuditRow } from "./types";

type Copy = (typeof dashboardWorkspaceCopy)[Locale];

export function WorkspaceActivitySection({
  copy,
  access,
  auditTrail,
}: {
  copy: Copy;
  access: WorkspaceAccess;
  auditTrail: WorkspaceAuditRow[];
}) {
  return (
    <Card padding="sm" className="rounded-3xl">
      <SectionHeader
        eyebrow={copy.activityEyebrow}
        title={copy.tabActivity}
        subtitle={access.canViewAuditLog ? copy.activityEmpty : copy.activityRestricted}
        className="max-w-3xl"
      />
      {access.canViewAuditLog ? (
        auditTrail.length === 0 ? (
          <div className="mt-6">
            <EmptyState title={copy.tabActivity} description={copy.activityEmpty} />
          </div>
        ) : (
          <ul className="mt-8 grid gap-3">
            {auditTrail.map((row) => (
              <li key={row.id}>
                <Card
                  as="article"
                  padding="sm"
                  className="flex flex-col gap-1 border-slate-100 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      {row.createdAtIso}
                      {row.actorName ? ` · ${row.actorName}` : ""}
                    </p>
                    <p className="text-sm font-black text-slate-900">{row.action}</p>
                    <p className="text-xs font-semibold text-slate-500">
                      {row.entityType}
                      {row.entityId ? ` · ${row.entityId}` : ""}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )
      ) : (
        <div className="mt-6">
          <EmptyState title={copy.tabActivity} description={copy.activityRestricted} />
        </div>
      )}
    </Card>
  );
}
