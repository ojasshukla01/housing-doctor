/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/SocietyWorkspacePanel
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState, useTransition } from "react";

import type { InvoiceListRow, InvoicePaymentHistoryRow } from "@/components/dashboard/BillingPanel";
import type { MemberListRow } from "@/components/dashboard/MembersPanel";
import { DashboardWorkspaceChrome } from "@/components/dashboard/workspace/DashboardWorkspaceChrome";
import { WorkspaceActivitySection } from "@/components/dashboard/workspace/WorkspaceActivitySection";
import { WorkspaceExportsSection } from "@/components/dashboard/workspace/WorkspaceExportsSection";
import { WorkspaceOperationsSection } from "@/components/dashboard/workspace/WorkspaceOperationsSection";
import {
  WorkspaceOverviewHome,
  type NoticePreviewItem,
} from "@/components/dashboard/workspace/WorkspaceOverviewHome";
import { WorkspaceSettingsSection } from "@/components/dashboard/workspace/WorkspaceSettingsSection";
import { WorkspaceVaultSection } from "@/components/dashboard/workspace/WorkspaceVaultSection";
import type {
  SocietyWorkspacePanelDbRecords,
  WorkspaceAuditRow,
  WorkspaceMemberNotifications,
  WorkspaceOverview,
  WorkspaceSettings,
  WorkspaceVaultDocument,
} from "@/components/dashboard/workspace/types";
import {
  dashboardAccessDescription,
  dashboardModuleCopy,
  dashboardWorkspaceCopy,
  type DashboardModule,
  type DashboardRecord,
} from "@/content/platform";
import { getWorkspaceAccess } from "@/lib/dashboard-authz";
import { getVisibleWorkspaceTabs, resolveEffectiveWorkspaceTab } from "@/lib/dashboard-nav";
import type { DashboardSession } from "@/lib/dashboard-types";
import type { Locale } from "@/lib/i18n";
import { resolveWorkspaceTab } from "@/lib/resolve-workspace-tab";
import { useIntervalWhileVisible } from "@/lib/use-interval-while-visible";
import { buildDashboardWorkspaceHref, resolveWorkspaceModuleSlug } from "@/lib/workspace-url";

export type {
  WorkspaceAuditRow,
  WorkspaceMemberNotifications,
  WorkspaceOverview,
  WorkspaceSettings,
  WorkspaceVaultDocument,
} from "@/components/dashboard/workspace/types";

type RecordsByModule = Record<string, DashboardRecord[]>;

type SocietyWorkspacePanelProps = {
  locale: Locale;
  modules: DashboardModule[];
  initialDbRecords: SocietyWorkspacePanelDbRecords;
  session: DashboardSession;
  societyName: string;
  memberEmail: string;
  memberDisplayName: string;
  memberDirectory: MemberListRow[];
  membersForInvoice: Array<{
    id: string;
    fullName: string;
    flatLabel: string | null;
  }>;
  invoiceRows: InvoiceListRow[];
  paymentHistoryByInvoiceId: Record<string, InvoicePaymentHistoryRow[]>;
  overview: WorkspaceOverview;
  noticesPreview: NoticePreviewItem[];
  societySettings: WorkspaceSettings;
  memberNotificationPrefs: WorkspaceMemberNotifications;
  auditTrail: WorkspaceAuditRow[];
  vaultDocuments: WorkspaceVaultDocument[];
  signOutLabel: string;
  societySwitcherSlot?: React.ReactNode;
};

function recordsFromDb(
  modules: DashboardModule[],
  dbRecords: SocietyWorkspacePanelDbRecords,
): RecordsByModule {
  const map: RecordsByModule = {};
  modules.forEach((module) => {
    map[module.slug] = dbRecords
      .filter((r) => r.moduleSlug === module.slug)
      .map((r) => ({
        id: r.id,
        title: r.title,
        meta: r.meta,
        status: r.status,
      }));
  });
  return map;
}

function SocietyWorkspacePanelInner({
  locale,
  modules,
  initialDbRecords,
  session,
  societyName,
  memberEmail,
  memberDisplayName,
  memberDirectory,
  membersForInvoice,
  invoiceRows,
  paymentHistoryByInvoiceId,
  overview,
  noticesPreview,
  societySettings,
  memberNotificationPrefs,
  auditTrail,
  vaultDocuments,
  signOutLabel,
  societySwitcherSlot,
}: SocietyWorkspacePanelProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const access = useMemo(() => getWorkspaceAccess(session.role), [session.role]);
  const copy = dashboardWorkspaceCopy[locale];
  const moduleCopy = dashboardModuleCopy[locale];

  const moduleSlugs = useMemo(() => modules.map((m) => m.slug), [modules]);
  const fallbackModuleSlug = modules[0]?.slug ?? "notices";

  const uiTabRaw = useMemo(
    () => resolveWorkspaceTab(searchParams.get("tab") ?? undefined),
    [searchParams],
  );
  const uiTab = resolveEffectiveWorkspaceTab(access, uiTabRaw);

  const uiModuleSlug = useMemo(
    () =>
      resolveWorkspaceModuleSlug(
        searchParams.get("module") ?? undefined,
        moduleSlugs,
        fallbackModuleSlug,
      ),
    [searchParams, moduleSlugs, fallbackModuleSlug],
  );

  useEffect(() => {
    if (uiTabRaw === uiTab) return;
    router.replace(
      buildDashboardWorkspaceHref(locale, uiTab, uiTab === "operations" ? uiModuleSlug : undefined),
    );
  }, [uiTabRaw, uiTab, locale, router, uiModuleSlug]);

  const [records, setRecords] = useState<RecordsByModule>(() =>
    recordsFromDb(modules, initialDbRecords),
  );

  useEffect(() => {
    // Sync optimistic register cache when the server sends fresh rows (e.g. after polling refresh).
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional RSC → client resync
    setRecords(recordsFromDb(modules, initialDbRecords));
  }, [initialDbRecords, modules]);

  useIntervalWhileVisible(() => {
    startTransition(() => {
      router.refresh();
    });
  }, 15_000);

  const activeModule = useMemo(() => {
    return modules.find((module) => module.slug === uiModuleSlug) ?? modules[0];
  }, [uiModuleSlug, modules]);

  const activeRecords = activeModule ? records[activeModule.slug] ?? [] : [];
  const activeCopy = activeModule ? moduleCopy[activeModule.slug] : null;

  const totalOpenItems = Object.values(records)
    .flat()
    .filter((record) =>
      ["Open", "Pending", "Unpaid", "Recovery", "Draft", "Review due"].includes(record.status),
    ).length;

  const visibleTabs = useMemo(() => getVisibleWorkspaceTabs(access), [access]);
  const navItems = useMemo(() => {
    return visibleTabs.map((id) => ({
      id,
      label:
        id === "overview"
          ? copy.tabOverview
          : id === "operations"
            ? copy.tabOperations
            : id === "vault"
              ? copy.tabVault
              : id === "activity"
                ? copy.tabActivity
                : id === "settings"
                  ? copy.tabSettings
                  : copy.tabExports,
      href: buildDashboardWorkspaceHref(
        locale,
        id,
        id === "operations" ? uiModuleSlug : undefined,
      ),
    }));
  }, [visibleTabs, copy, locale, uiModuleSlug]);

  const accessDescription = dashboardAccessDescription(locale, session.role);
  const roleBadge = session.role.replaceAll("_", " ");

  let mainContent: React.ReactNode = null;
  if (uiTab === "overview") {
    mainContent = (
      <WorkspaceOverviewHome
        locale={locale}
        copy={copy}
        moduleCopy={moduleCopy}
        overview={overview}
        access={access}
        noticesPreview={noticesPreview}
        openRegisterItemsCount={totalOpenItems}
        firstOperationsModuleSlug={fallbackModuleSlug}
      />
    );
  } else if (uiTab === "activity") {
    mainContent = <WorkspaceActivitySection copy={copy} access={access} auditTrail={auditTrail} />;
  } else if (uiTab === "settings") {
    mainContent = (
      <WorkspaceSettingsSection
        locale={locale}
        copy={copy}
        access={access}
        societySettings={societySettings}
        memberNotificationPrefs={memberNotificationPrefs}
      />
    );
  } else if (uiTab === "exports") {
    mainContent = <WorkspaceExportsSection locale={locale} copy={copy} access={access} />;
  } else if (uiTab === "vault") {
    mainContent = (
      <WorkspaceVaultSection
        locale={locale}
        copy={copy}
        access={access}
        vaultDocuments={vaultDocuments}
      />
    );
  } else if (uiTab === "operations" && activeModule && activeCopy) {
    mainContent = (
      <WorkspaceOperationsSection
        locale={locale}
        societyName={societyName}
        copy={copy}
        moduleCopy={moduleCopy}
        modules={modules}
        session={session}
        memberDirectory={memberDirectory}
        membersForInvoice={membersForInvoice}
        invoiceRows={invoiceRows}
        paymentHistoryByInvoiceId={paymentHistoryByInvoiceId}
        records={records}
        setRecords={setRecords}
        activeModule={activeModule}
        activeCopy={activeCopy}
        activeRecords={activeRecords}
      />
    );
  }

  return (
    <DashboardWorkspaceChrome
      locale={locale}
      societyName={societyName}
      memberName={memberDisplayName}
      memberEmail={memberEmail}
      roleBadge={roleBadge}
      accessDescription={accessDescription}
      navItems={navItems}
      activeTab={uiTab}
      copy={copy}
      signOutLabel={signOutLabel}
      societySwitcherSlot={societySwitcherSlot}
    >
      {mainContent}
    </DashboardWorkspaceChrome>
  );
}

export function SocietyWorkspacePanel(props: SocietyWorkspacePanelProps) {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-[14rem] animate-pulse rounded-3xl bg-slate-100/90"
          aria-hidden
        />
      }
    >
      <SocietyWorkspacePanelInner {...props} />
    </Suspense>
  );
}
