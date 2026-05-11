/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/workspace/WorkspaceOperationsSection
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import Link from "next/link";
import { useMemo, useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import {
  createDashboardRecord,
  deleteDashboardRecordAction,
  updateDashboardRecordAction,
} from "@/app/actions/dashboard";
import {
  BillingPanel as BillingPanelCmp,
  type InvoiceListRow,
  type InvoicePaymentHistoryRow,
} from "@/components/dashboard/BillingPanel";
import type { MemberListRow } from "@/components/dashboard/MembersPanel";
import { MembersPanel as MembersPanelCmp } from "@/components/dashboard/MembersPanel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { FormField, SelectInput, TextInput } from "@/components/ui/FormField";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  dashboardModuleCopy,
  dashboardWorkspaceCopy,
  type DashboardModule,
  type DashboardRecord,
} from "@/content/platform";
import { getWorkspaceAccess, isManagingCommittee } from "@/lib/dashboard-authz";
import type { DashboardSession } from "@/lib/dashboard-types";
import type { Locale } from "@/lib/i18n";
import { buildDashboardWorkspaceHref } from "@/lib/workspace-url";

type Copy = (typeof dashboardWorkspaceCopy)[Locale];
type RecordsByModule = Record<string, DashboardRecord[]>;

export type WorkspaceOperationsSectionProps = {
  locale: Locale;
  societyName: string;
  copy: Copy;
  moduleCopy: (typeof dashboardModuleCopy)[Locale];
  modules: DashboardModule[];
  session: DashboardSession;
  memberDirectory: MemberListRow[];
  membersForInvoice: Array<{ id: string; fullName: string; flatLabel: string | null }>;
  invoiceRows: InvoiceListRow[];
  paymentHistoryByInvoiceId: Record<string, InvoicePaymentHistoryRow[]>;
  records: RecordsByModule;
  setRecords: React.Dispatch<React.SetStateAction<RecordsByModule>>;
  activeModule: DashboardModule;
  activeCopy: NonNullable<(typeof dashboardModuleCopy)["en"][string]>;
  activeRecords: DashboardRecord[];
};

const OPEN_STATUS_MARKERS = [
  "Open",
  "Pending",
  "Unpaid",
  "Recovery",
  "Draft",
  "Review due",
] as const;

function RegisterRecordsList({
  copy,
  activeCopy,
  activeModuleSlug,
  locale,
  records,
  access,
  startTransition,
  setRecords,
}: {
  copy: Copy;
  activeCopy: NonNullable<(typeof dashboardModuleCopy)["en"][string]>;
  activeModuleSlug: string;
  locale: Locale;
  records: DashboardRecord[];
  access: ReturnType<typeof getWorkspaceAccess>;
  startTransition: (fn: () => void | Promise<void>) => void;
  setRecords: React.Dispatch<React.SetStateAction<RecordsByModule>>;
}) {
  const [statusFilter, setStatusFilter] = useState<string>("__all__");
  const [search, setSearch] = useState("");

  const statusOptions = useMemo(() => {
    const u = new Set<string>();
    records.forEach((r) => u.add(r.status));
    return Array.from(u).sort();
  }, [records]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      if (statusFilter !== "__all__" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.meta.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
      );
    });
  }, [records, statusFilter, search]);

  if (records.length === 0) {
    return (
      <div className="mt-6">
        <EmptyState
          title={`No ${activeCopy.title.toLowerCase()}`}
          description={copy.emptyModuleHint}
        />
      </div>
    );
  }

  return (
    <>
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 sm:flex-row sm:flex-wrap sm:items-end">
        <FormField label={copy.registerFilterStatus} className="min-w-[10rem] flex-1">
          <SelectInput
            name="_filterStatus"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="__all__">{copy.registerFilterAll}</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </SelectInput>
        </FormField>
        <FormField label={copy.registerSearchLabel} className="min-w-[12rem] flex-[2]">
          <TextInput
            name="_search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={copy.registerSearchPlaceholder}
          />
        </FormField>
      </div>
      <p className="mt-2 text-xs font-semibold text-slate-500">
        Showing {filtered.length} of {records.length} {copy.records}
      </p>
      <div className="mt-4 grid gap-3">
        {filtered.length === 0 ? (
          <EmptyState title={copy.registerFilterStatus} description={copy.emptyModuleHint} />
        ) : (
          filtered.map((record) => (
            <Card
              as="article"
              key={record.id}
              padding="sm"
              className="flex flex-col gap-3 border-slate-100 shadow-sm"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-950">{record.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500">{record.meta}</p>
                </div>
                <Badge variant="primary" className="uppercase tracking-[0.16em]">
                  {record.status}
                </Badge>
              </div>
              {access.canMutateDashboardRecordInModule(activeModuleSlug) ? (
                <details className="rounded-2xl border border-slate-100 bg-slate-50/80 px-3 py-2">
                  <summary className="cursor-pointer text-sm font-bold text-slate-800">
                    {copy.editRow}
                  </summary>
                  <form
                    className="mt-4 grid gap-3 md:grid-cols-2"
                    action={async (fd) => {
                      fd.set("locale", locale);
                      const r = await updateDashboardRecordAction(fd);
                      if ("error" in r && r.error) toast.error(r.error);
                      else {
                        toast.success(copy.saveRow);
                        setRecords((cur) => ({
                          ...cur,
                          [activeModuleSlug]: (cur[activeModuleSlug] ?? []).map((x) =>
                            x.id === record.id
                              ? {
                                  ...x,
                                  title: String(fd.get("title") ?? x.title),
                                  meta: String(fd.get("meta") ?? x.meta),
                                  status: String(fd.get("status") ?? x.status),
                                }
                              : x,
                          ),
                        }));
                      }
                    }}
                  >
                    <input type="hidden" name="recordId" value={record.id} />
                    <FormField label={activeCopy.fields[0] ?? "Title"}>
                      <TextInput name="title" required defaultValue={record.title} />
                    </FormField>
                    <FormField label={activeCopy.fields[1] ?? "Details"}>
                      <TextInput name="meta" required defaultValue={record.meta} />
                    </FormField>
                    <FormField label={activeCopy.fields[2] ?? "Status"}>
                      <SelectInput name="status" required defaultValue={record.status}>
                        {activeCopy.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </SelectInput>
                    </FormField>
                    <div className="flex flex-wrap items-end gap-2">
                      <Button type="submit" variant="secondary" className="rounded-2xl">
                        {copy.saveRow}
                      </Button>
                    </div>
                  </form>
                  <div className="mt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      className="text-red-700 hover:bg-red-50"
                      onClick={() => {
                        if (typeof window === "undefined") return;
                        if (!window.confirm(copy.deleteConfirm)) return;
                        startTransition(async () => {
                          const fd = new FormData();
                          fd.set("recordId", record.id);
                          fd.set("locale", locale);
                          const r = await deleteDashboardRecordAction(fd);
                          if ("error" in r && r.error) toast.error(r.error);
                          else {
                            toast.success(copy.deleteRow);
                            setRecords((cur) => ({
                              ...cur,
                              [activeModuleSlug]: (cur[activeModuleSlug] ?? []).filter(
                                (x) => x.id !== record.id,
                              ),
                            }));
                          }
                        });
                      }}
                    >
                      {copy.deleteRow}
                    </Button>
                  </div>
                </details>
              ) : null}
            </Card>
          ))
        )}
      </div>
    </>
  );
}

export function WorkspaceOperationsSection({
  locale,
  societyName,
  copy,
  moduleCopy,
  modules,
  session,
  memberDirectory,
  membersForInvoice,
  invoiceRows,
  paymentHistoryByInvoiceId,
  records,
  setRecords,
  activeModule,
  activeCopy,
  activeRecords,
}: WorkspaceOperationsSectionProps) {
  const access = useMemo(() => getWorkspaceAccess(session.role), [session.role]);
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();

  const totalOpenItems = Object.values(records)
    .flat()
    .filter((record) => (OPEN_STATUS_MARKERS as readonly string[]).includes(record.status)).length;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!access.canCreateDashboardRecord(activeModule.slug)) return;
    if (activeModule.slug === "billing" || activeModule.slug === "members") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const title = String(formData.get("title") ?? "").trim();
    const meta = String(formData.get("meta") ?? "").trim();
    const status = String(formData.get("status") ?? "").trim();

    if (!title || !meta || !status) return;

    const newRecord: DashboardRecord = {
      id: `${activeModule.slug}-temp-${Date.now()}`,
      title,
      meta,
      status,
    };

    setRecords((current) => ({
      ...current,
      [activeModule.slug]: [newRecord, ...(current[activeModule.slug] ?? [])],
    }));

    formData.append("moduleSlug", activeModule.slug);
    formData.append("locale", locale);
    formRef.current?.reset();

    startTransition(async () => {
      const result = await createDashboardRecord(formData);
      if (result && "error" in result && result.error) {
        toast.error(result.error);
        return;
      }
      toast.success(copy.recordSaved);
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.32fr_0.68fr]">
      <Card as="aside" padding="sm" className="relative z-10 lg:sticky lg:top-28 lg:self-start">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{societyName}</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Card variant="dark" padding="sm" className="rounded-2xl">
            <p className="text-3xl font-black">{Object.values(records).flat().length}</p>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-300">
              {copy.registerRecords}
            </p>
          </Card>
          <Card variant="soft" padding="sm" className="rounded-2xl bg-blue-100 text-slate-950">
            <p className="text-3xl font-black">{totalOpenItems}</p>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">
              {copy.actionItems}
            </p>
          </Card>
        </div>
        <div className="mt-4 grid gap-2">
          {modules.map((module) => (
            <Link
              key={module.slug}
              href={buildDashboardWorkspaceHref(locale, "operations", module.slug)}
              scroll={false}
              replace
              prefetch={false}
              aria-current={module.slug === activeModule.slug ? "page" : undefined}
              className={`block w-full rounded-2xl px-4 py-3 text-left text-sm font-bold transition [text-decoration:none] ${
                module.slug === activeModule.slug
                  ? "bg-blue-300 text-slate-950"
                  : "bg-slate-50 text-slate-700 hover:bg-blue-50"
              }`}
            >
              <span className="block">{moduleCopy[module.slug].title}</span>
              <span className="mt-1 block text-xs font-medium opacity-70">
                {module.slug === "billing"
                  ? `${invoiceRows.length} ${copy.records}`
                  : module.slug === "members"
                    ? `${memberDirectory.length} ${copy.records}`
                    : `${(records[module.slug] ?? []).length} ${copy.records}`}
              </span>
            </Link>
          ))}
        </div>
      </Card>

      <Card as="section" id={activeModule.slug} className="shadow-xl shadow-blue-100/70">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={activeCopy.title}
            subtitle={activeCopy.summary}
            className="max-w-2xl"
          />
          <Badge variant="outline">{copy.liveRegister}</Badge>
        </div>

        {activeModule.slug === "billing" ? (
          <div className="mt-8">
            <BillingPanelCmp
              locale={locale}
              viewerMemberId={session.memberId}
              canManageBilling={access.canManageBilling}
              canRecordPayment={access.canRecordPayment}
              membersForInvoice={membersForInvoice}
              initialRows={invoiceRows}
              paymentHistoryByInvoiceId={paymentHistoryByInvoiceId}
              paymentCopy={{
                heading: copy.paymentHistoryHeading,
                empty: copy.paymentHistoryEmpty,
                paid: copy.paymentHistoryPaid,
                recordedBy: copy.paymentHistoryRecordedBy,
              }}
            />
          </div>
        ) : activeModule.slug === "members" ? (
          <div className="mt-8">
            <MembersPanelCmp
              locale={locale}
              canManage={access.canManageMemberDirectory}
              readOnlyNote={
                isManagingCommittee(session.role) && !access.canManageMemberDirectory
                  ? copy.membersDirectoryReadOnlyNote
                  : null
              }
              rows={memberDirectory}
            />
          </div>
        ) : (
          <>
            {access.canCreateDashboardRecord(activeModule.slug) ? (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                key={activeModule.slug}
                className="mt-8 grid gap-4 rounded-3xl bg-slate-50 p-5 lg:grid-cols-[1fr_1fr_0.7fr_auto]"
              >
                <input type="hidden" name="locale" value={locale} />
                {activeModule.fields.map((field, index) => {
                  if (field.type === "select") {
                    return (
                      <FormField key={field.name} label={activeCopy.fields[index]}>
                        <SelectInput name={field.name} required>
                          <option value="">{copy.select}</option>
                          {activeCopy.options.map((option) => (
                            <option key={option}>{option}</option>
                          ))}
                        </SelectInput>
                      </FormField>
                    );
                  }

                  return (
                    <FormField key={field.name} label={activeCopy.fields[index]}>
                      <TextInput name={field.name} required type={field.type} />
                    </FormField>
                  );
                })}
                <Button type="submit" className="self-end rounded-2xl" disabled={isPending}>
                  {isPending ? "…" : activeCopy.actionLabel}
                </Button>
              </form>
            ) : (
              <p className="mt-8 rounded-3xl border border-amber-100 bg-amber-50/80 p-4 text-sm font-semibold text-amber-950">
                {copy.activityRestricted}
              </p>
            )}

            <RegisterRecordsList
              copy={copy}
              activeCopy={activeCopy}
              activeModuleSlug={activeModule.slug}
              locale={locale}
              records={activeRecords}
              access={access}
              startTransition={startTransition}
              setRecords={setRecords}
            />
          </>
        )}
      </Card>
    </div>
  );
}
