/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/workspace/WorkspaceExportsSection
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dashboardWorkspaceCopy } from "@/content/platform";
import type { WorkspaceAccess } from "@/lib/dashboard-authz";
import type { Locale } from "@/lib/i18n";

type Copy = (typeof dashboardWorkspaceCopy)[Locale];

export function WorkspaceExportsSection({
  locale,
  copy,
  access,
}: {
  locale: Locale;
  copy: Copy;
  access: WorkspaceAccess;
}) {
  if (!access.canExportAny) {
    return (
      <Card padding="sm" className="rounded-3xl">
        <SectionHeader
          eyebrow={copy.exportsEyebrow}
          title={copy.tabExports}
          subtitle={copy.exportsHelp}
          className="max-w-3xl"
        />
        <div className="mt-6">
          <EmptyState title={copy.tabExports} description={copy.exportsTabLocked} />
        </div>
      </Card>
    );
  }

  return (
    <Card padding="sm" className="rounded-3xl">
      <SectionHeader
        eyebrow={copy.exportsEyebrow}
        title={copy.tabExports}
        subtitle={copy.exportsHelp}
        className="max-w-3xl"
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {access.canExportMembers ? (
          <Card padding="sm" className="rounded-2xl bg-slate-50">
            <p className="text-sm font-bold text-slate-900">{copy.exportMembersLabel}</p>
            <LinkButton href={`/${locale}/dashboard/export/members`} variant="accent" className="mt-4">
              {copy.download}
            </LinkButton>
          </Card>
        ) : null}
        {access.canExportInvoices ? (
          <Card padding="sm" className="rounded-2xl bg-slate-50">
            <p className="text-sm font-bold text-slate-900">{copy.exportInvoicesLabel}</p>
            <LinkButton href={`/${locale}/dashboard/export/invoices`} variant="accent" className="mt-4">
              {copy.download}
            </LinkButton>
          </Card>
        ) : null}
        {access.canExportInvoices ? (
          <Card padding="sm" className="rounded-2xl bg-slate-50">
            <p className="text-sm font-bold text-slate-900">{copy.exportPaymentsLabel}</p>
            <LinkButton href={`/${locale}/dashboard/export/payments`} variant="accent" className="mt-4">
              {copy.download}
            </LinkButton>
          </Card>
        ) : null}
        {access.canExportAudit ? (
          <Card padding="sm" className="rounded-2xl bg-slate-50">
            <p className="text-sm font-bold text-slate-900">{copy.exportAuditLabel}</p>
            <LinkButton href={`/${locale}/dashboard/export/audit`} variant="accent" className="mt-4">
              {copy.download}
            </LinkButton>
          </Card>
        ) : null}
      </div>
    </Card>
  );
}
