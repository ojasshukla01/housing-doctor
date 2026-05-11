/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/dashboard/page
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { and, asc, desc, eq, sql } from "drizzle-orm";

import { SocietyWorkspacePanel } from "@/components/dashboard/SocietyWorkspacePanel";
import { DashboardExpertNextStep } from "@/components/dashboard/DashboardExpertNextStep";
import { SocietySwitcher } from "@/components/dashboard/SocietySwitcher";
import { LinkButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dashboardModules, dashboardPageCopy } from "@/content/platform";
import { dictionary } from "@/content/site";
import { db } from "@/db";
import {
  auditEvents,
  dashboardRecords,
  invoicePayments,
  invoices,
  memberNotificationPrefs,
  members,
  societies,
  societyDocuments,
  societySettings,
} from "@/db/schema";
import { getWorkspaceAccess } from "@/lib/dashboard-authz";
import { readDashboardSession } from "@/lib/dashboard-session";
import { getDashboardExpertSuggestion } from "@/lib/dashboard-expert-suggestion";
import { getLocale, locales } from "@/lib/i18n";

export const dynamic = "force-dynamic";

type DashboardPageProps = {
  params: Promise<{
    locale: string;
  }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: DashboardPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const pageCopy = dashboardPageCopy[locale];
  return {
    title: pageCopy.title,
    description: pageCopy.subtitle,
  };
}

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { locale: localeParam } = await params;
  const locale = getLocale(localeParam);
  const session = await readDashboardSession();
  if (!session) {
    redirect(`/${locale}/dashboard/login`);
  }

  const copy = dictionary[locale];
  const pageCopy = dashboardPageCopy[locale];

  let initialRecords: Array<typeof dashboardRecords.$inferSelect> = [];
  let societyRow: typeof societies.$inferSelect | undefined;
  let currentMember: typeof members.$inferSelect | undefined;
  let societyMembers: Array<typeof members.$inferSelect> = [];
  let allSocieties: Array<{ id: string; name: string }> = [];
  let societySettingsRow: typeof societySettings.$inferSelect | undefined;
  let invoiceList: Array<{
    invoice: typeof invoices.$inferSelect;
    memberName: string;
    memberFlat: string | null;
  }> = [];
  let auditTrail: Array<{
    id: string;
    createdAtIso: string;
    action: string;
    entityType: string;
    entityId: string | null;
    actorName: string | null;
  }> = [];
  let vaultDocuments: Array<{
    id: string;
    title: string;
    category: string;
    fileName: string;
    mimeType: string;
    sizeBytes: number;
    scanStatus: string;
    createdAtIso: string;
  }> = [];
  let paidPaiseByInvoiceId: Record<string, number> = {};
  let paymentHistoryByInvoiceId: Record<
    string,
    Array<{
      id: string;
      amountPaise: number;
      method: string;
      reference: string | null;
      paidAtIso: string;
      recordedByName: string | null;
    }>
  > = {};
  let memberNotifRow: (typeof memberNotificationPrefs.$inferSelect) | undefined;

  const access = getWorkspaceAccess(session.role);

  const ctx = session.contextSocietyId;

  try {
    const [s] = await db
      .select()
      .from(societies)
      .where(eq(societies.id, ctx))
      .limit(1);
    societyRow = s;

    const [m] = await db
      .select()
      .from(members)
      .where(eq(members.id, session.memberId))
      .limit(1);
    currentMember = m;

    initialRecords = await db
      .select()
      .from(dashboardRecords)
      .where(eq(dashboardRecords.societyId, ctx))
      .orderBy(desc(dashboardRecords.createdAt));

    societyMembers = await db
      .select()
      .from(members)
      .where(eq(members.societyId, ctx))
      .orderBy(asc(members.flatLabel), asc(members.fullName));

    if (session.role === "platform_admin") {
      allSocieties = await db
        .select({ id: societies.id, name: societies.name })
        .from(societies)
        .orderBy(societies.name);
    }

    if (access.seesAllSocietyInvoices) {
      invoiceList = await db
        .select({
          invoice: invoices,
          memberName: members.fullName,
          memberFlat: members.flatLabel,
        })
        .from(invoices)
        .innerJoin(members, eq(invoices.memberId, members.id))
        .where(eq(invoices.societyId, ctx))
        .orderBy(desc(invoices.createdAt));
    } else {
      invoiceList = await db
        .select({
          invoice: invoices,
          memberName: members.fullName,
          memberFlat: members.flatLabel,
        })
        .from(invoices)
        .innerJoin(members, eq(invoices.memberId, members.id))
        .where(
          and(eq(invoices.societyId, ctx), eq(invoices.memberId, session.memberId)),
        )
        .orderBy(desc(invoices.createdAt));
    }

    const [settings] = await db
      .select()
      .from(societySettings)
      .where(eq(societySettings.societyId, ctx))
      .limit(1);
    societySettingsRow = settings;

    const [notifPrefs] = await db
      .select()
      .from(memberNotificationPrefs)
      .where(eq(memberNotificationPrefs.memberId, session.memberId))
      .limit(1);
    memberNotifRow = notifPrefs;

    const paymentAgg = await db
      .select({
        invoiceId: invoicePayments.invoiceId,
        paidPaise: sql<number>`coalesce(sum(${invoicePayments.amountPaise}), 0)`.mapWith(Number),
      })
      .from(invoicePayments)
      .where(eq(invoicePayments.societyId, ctx))
      .groupBy(invoicePayments.invoiceId);

    paidPaiseByInvoiceId = Object.fromEntries(
      paymentAgg.map((row) => [row.invoiceId, row.paidPaise]),
    );

    const paymentDetailRows = await db
      .select({
        id: invoicePayments.id,
        invoiceId: invoicePayments.invoiceId,
        amountPaise: invoicePayments.amountPaise,
        method: invoicePayments.method,
        reference: invoicePayments.reference,
        paidAt: invoicePayments.paidAt,
        recorderName: members.fullName,
      })
      .from(invoicePayments)
      .leftJoin(members, eq(invoicePayments.recordedByMemberId, members.id))
      .where(eq(invoicePayments.societyId, ctx))
      .orderBy(desc(invoicePayments.paidAt));

    paymentHistoryByInvoiceId = {};
    for (const row of paymentDetailRows) {
      const entry = {
        id: row.id,
        amountPaise: row.amountPaise,
        method: row.method,
        reference: row.reference,
        paidAtIso: row.paidAt.toISOString(),
        recordedByName: row.recorderName ?? null,
      };
      const list = paymentHistoryByInvoiceId[row.invoiceId] ?? [];
      list.push(entry);
      paymentHistoryByInvoiceId[row.invoiceId] = list;
    }

    if (access.canViewVault) {
      const docRows = await db
        .select()
        .from(societyDocuments)
        .where(eq(societyDocuments.societyId, ctx))
        .orderBy(desc(societyDocuments.createdAt));
      vaultDocuments = docRows.map((d) => ({
        id: d.id,
        title: d.title,
        category: d.category,
        fileName: d.fileName,
        mimeType: d.mimeType,
        sizeBytes: d.sizeBytes,
        scanStatus: d.scanStatus,
        createdAtIso: d.createdAt.toISOString(),
      }));
    }

    if (access.canViewAuditLog) {
      const auditRows = await db
        .select({
          event: auditEvents,
          actorName: members.fullName,
        })
        .from(auditEvents)
        .leftJoin(members, eq(auditEvents.actorMemberId, members.id))
        .where(eq(auditEvents.societyId, ctx))
        .orderBy(desc(auditEvents.createdAt))
        .limit(75);
      auditTrail = auditRows.map(({ event, actorName }) => ({
        id: event.id,
        createdAtIso: event.createdAt.toISOString(),
        action: event.action,
        entityType: event.entityType,
        entityId: event.entityId ?? null,
        actorName: actorName ?? null,
      }));
    }
  } catch (err) {
    console.error("[dashboard] data load", err);
  }

  if (!currentMember) {
    redirect(`/${locale}/dashboard/login`);
  }

  const expertSuggestion = getDashboardExpertSuggestion(
    locale,
    initialRecords,
    societyRow?.focusTopicSlug,
  );

  const showContact = access.seesMemberContactFields;
  const memberDirectory = societyMembers.map((row) => ({
    id: row.id,
    fullName: row.fullName,
    flatLabel: row.flatLabel,
    role: row.role,
    ...(showContact ? { email: row.email, phone: row.phone } : {}),
  }));

  const membersForInvoice = societyMembers
    .filter((row) => row.role !== "platform_admin")
    .map((row) => ({
      id: row.id,
      fullName: row.fullName,
      flatLabel: row.flatLabel,
    }));

  const invoiceRows = invoiceList.map(({ invoice, memberName, memberFlat }) => {
    const paidPaise = paidPaiseByInvoiceId[invoice.id] ?? 0;
    return {
      id: invoice.id,
      memberId: invoice.memberId,
      title: invoice.title,
      category: invoice.category,
      amountPaise: invoice.amountPaise,
      paidPaise,
      balancePaise: Math.max(0, invoice.amountPaise - paidPaise),
      status: invoice.status,
      periodLabel: invoice.periodLabel,
      dueDate: invoice.dueDate ? String(invoice.dueDate) : null,
      emailNotificationSentAt: invoice.emailNotificationSentAt
        ? invoice.emailNotificationSentAt.toISOString()
        : null,
      memberName,
      memberFlat,
    };
  });

  const openDuesStatuses = ["draft", "sent", "unpaid", "partial"] as const;
  const openDuesCount = invoiceList.filter(({ invoice }) =>
    (openDuesStatuses as readonly string[]).includes(invoice.status),
  ).length;

  const workspaceSettings = {
    fiscalYearStartMonth: societySettingsRow?.fiscalYearStartMonth ?? 4,
    maintenanceDueDay: societySettingsRow?.maintenanceDueDay ?? 10,
    defaultCurrency: societySettingsRow?.defaultCurrency ?? "INR",
    notes: societySettingsRow?.notes ?? null,
    duesReminderDaysBefore: societySettingsRow?.duesReminderDaysBefore ?? 7,
    emailMembersOnNewNotice: societySettingsRow?.emailMembersOnNewNotice ?? true,
    emailMembersOnInvoice: societySettingsRow?.emailMembersOnInvoice ?? true,
    emailCommitteeOnComplaint: societySettingsRow?.emailCommitteeOnComplaint ?? true,
  };

  const memberNotificationPrefsPayload = {
    emailMaintenanceReminders: memberNotifRow?.emailMaintenanceReminders ?? true,
    emailSocietyNotices: memberNotifRow?.emailSocietyNotices ?? true,
    emailInvoicesAndReceipts: memberNotifRow?.emailInvoicesAndReceipts ?? true,
    emailComplaintUpdates: memberNotifRow?.emailComplaintUpdates ?? true,
    emailVaultDocuments: memberNotifRow?.emailVaultDocuments ?? false,
  };

  const workspaceOverview = {
    memberCount: societyMembers.length,
    openDuesCount,
    registerRowCount: initialRecords.length,
    defaultCurrency: workspaceSettings.defaultCurrency,
  };

  const noticesPreview = initialRecords
    .filter((r) => r.moduleSlug === "notices")
    .slice(0, 5)
    .map((r) => ({ title: r.title, status: r.status }));

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
        <SectionHeader
          eyebrow={pageCopy.eyebrow}
          title={pageCopy.title}
          subtitle={pageCopy.subtitle}
        />
        <Card variant="dark">
          <SectionHeader
            eyebrow={pageCopy.stackEyebrow}
            title={copy.nav.dashboard}
            inverse
            className="max-w-none"
          />
          <div className="mt-4 grid gap-3 text-sm font-semibold text-slate-300">
            {pageCopy.stackItems.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
          <LinkButton
            href={`/${locale}/services`}
            variant="accent"
            className="mt-6"
          >
            {copy.nav.services}
          </LinkButton>
        </Card>
      </div>

      {expertSuggestion ? (
        <DashboardExpertNextStep locale={locale} suggestion={expertSuggestion} />
      ) : null}

      <div className="mt-10">
        <SocietyWorkspacePanel
          locale={locale}
          modules={dashboardModules}
          initialDbRecords={initialRecords}
          session={session}
          societyName={societyRow?.name ?? "Society"}
          memberEmail={currentMember.email}
          memberDisplayName={currentMember.fullName}
          memberDirectory={memberDirectory}
          membersForInvoice={membersForInvoice}
          invoiceRows={invoiceRows}
          paymentHistoryByInvoiceId={paymentHistoryByInvoiceId}
          overview={workspaceOverview}
          noticesPreview={noticesPreview}
          societySettings={workspaceSettings}
          memberNotificationPrefs={memberNotificationPrefsPayload}
          auditTrail={auditTrail}
          vaultDocuments={vaultDocuments}
          signOutLabel={copy.dashboard.signOut}
          societySwitcherSlot={
            session.role === "platform_admin" && allSocieties.length > 1 ? (
              <SocietySwitcher
                locale={locale}
                societies={allSocieties}
                activeSocietyId={session.contextSocietyId}
              />
            ) : undefined
          }
        />
      </div>
    </section>
  );
}
