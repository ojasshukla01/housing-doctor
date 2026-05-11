/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/workspace/WorkspaceOverviewHome
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import Link from "next/link";

import { Card } from "@/components/ui/Card";
import { dashboardModuleCopy, dashboardWorkspaceCopy } from "@/content/platform";
import type { WorkspaceAccess } from "@/lib/dashboard-authz";
import { isWorkspaceTabVisible } from "@/lib/dashboard-nav";
import type { Locale } from "@/lib/i18n";
import { buildDashboardWorkspaceHref } from "@/lib/workspace-url";

import type { WorkspaceOverview } from "./types";

type Copy = (typeof dashboardWorkspaceCopy)[Locale];

export type NoticePreviewItem = {
  title: string;
  status: string;
};

export type WorkspaceOverviewHomeProps = {
  locale: Locale;
  copy: Copy;
  moduleCopy: (typeof dashboardModuleCopy)[Locale];
  overview: WorkspaceOverview;
  access: WorkspaceAccess;
  noticesPreview: NoticePreviewItem[];
  openRegisterItemsCount: number;
  firstOperationsModuleSlug: string;
};

export function WorkspaceOverviewHome({
  locale,
  copy,
  moduleCopy,
  overview,
  access,
  noticesPreview,
  openRegisterItemsCount,
  firstOperationsModuleSlug,
}: WorkspaceOverviewHomeProps) {
  const billingTitle = moduleCopy.billing?.title ?? "Billing";
  const noticesTitle = moduleCopy.notices?.title ?? "Notices";

  return (
    <div className="grid gap-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card variant="dark" padding="sm" className="rounded-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            {copy.overviewEyebrow}
          </p>
          <p className="mt-3 text-4xl font-black text-white">{overview.memberCount}</p>
          <p className="mt-1 text-sm font-semibold text-slate-300">{copy.overviewMembers}</p>
        </Card>
        <Card padding="sm" className="rounded-3xl border-blue-100 bg-blue-50/80">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-800">
            {copy.overviewEyebrow}
          </p>
          <p className="mt-3 text-4xl font-black text-blue-950">{overview.openDuesCount}</p>
          <p className="mt-1 text-sm font-semibold text-blue-900">{copy.overviewOpenDues}</p>
        </Card>
        <Card padding="sm" className="rounded-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            {copy.overviewEyebrow}
          </p>
          <p className="mt-3 text-4xl font-black text-slate-950">{overview.registerRowCount}</p>
          <p className="mt-1 text-sm font-semibold text-slate-600">{copy.overviewRegister}</p>
        </Card>
        <Card padding="sm" className="rounded-3xl border-slate-200 bg-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            {copy.overviewEyebrow}
          </p>
          <p className="mt-3 text-3xl font-black text-slate-950">{overview.defaultCurrency}</p>
          <p className="mt-1 text-sm font-semibold text-slate-600">{copy.overviewCurrency}</p>
        </Card>
        <Card className="md:col-span-2 xl:col-span-4" padding="sm">
          <p className="text-sm font-bold text-slate-800">
            {copy.registerRecords}: {overview.registerRowCount} · {copy.actionItems}:{" "}
            {openRegisterItemsCount}.
          </p>
        </Card>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          {copy.shortcutQuickLinks}
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Link
            href={buildDashboardWorkspaceHref(locale, "operations", "billing")}
            scroll={false}
            className="block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md [text-decoration:none]"
          >
            <p className="text-sm font-black text-slate-950">{copy.shortcutBillingTitle}</p>
            <p className="mt-2 text-xs font-medium text-slate-600">{copy.shortcutBillingDesc}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-blue-700">
              {billingTitle} →
            </p>
          </Link>
          <Link
            href={buildDashboardWorkspaceHref(locale, "operations", firstOperationsModuleSlug)}
            scroll={false}
            className="block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md [text-decoration:none]"
          >
            <p className="text-sm font-black text-slate-950">{copy.shortcutRegistersTitle}</p>
            <p className="mt-2 text-xs font-medium text-slate-600">{copy.shortcutRegistersDesc}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-blue-700">
              {noticesTitle} →
            </p>
          </Link>
          {access.canViewVault ? (
            <Link
              href={buildDashboardWorkspaceHref(locale, "vault")}
              scroll={false}
              className="block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md [text-decoration:none]"
            >
              <p className="text-sm font-black text-slate-950">{copy.shortcutVaultTitle}</p>
              <p className="mt-2 text-xs font-medium text-slate-600">{copy.shortcutVaultDesc}</p>
            </Link>
          ) : null}
          <Link
            href={buildDashboardWorkspaceHref(locale, "operations", "members")}
            scroll={false}
            className="block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md [text-decoration:none]"
          >
            <p className="text-sm font-black text-slate-950">{copy.shortcutDirectoryTitle}</p>
            <p className="mt-2 text-xs font-medium text-slate-600">{copy.shortcutDirectoryDesc}</p>
          </Link>
          {isWorkspaceTabVisible(access, "activity") ? (
            <Link
              href={buildDashboardWorkspaceHref(locale, "activity")}
              scroll={false}
              className="block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md [text-decoration:none]"
            >
              <p className="text-sm font-black text-slate-950">{copy.shortcutActivityTitle}</p>
              <p className="mt-2 text-xs font-medium text-slate-600">{copy.activityEyebrow}</p>
            </Link>
          ) : null}
          {isWorkspaceTabVisible(access, "exports") ? (
            <Link
              href={buildDashboardWorkspaceHref(locale, "exports")}
              scroll={false}
              className="block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md [text-decoration:none]"
            >
              <p className="text-sm font-black text-slate-950">{copy.shortcutExportsTitle}</p>
              <p className="mt-2 text-xs font-medium text-slate-600">{copy.shortcutExportsDesc}</p>
            </Link>
          ) : null}
        </div>
      </div>

      <Card padding="sm" className="rounded-3xl">
        <p className="text-sm font-black text-slate-900">{copy.shortcutNoticesTitle}</p>
        {noticesPreview.length === 0 ? (
          <p className="mt-3 text-sm font-medium text-slate-600">{copy.shortcutNoNotices}</p>
        ) : (
          <ul className="mt-4 grid gap-2">
            {noticesPreview.map((n, idx) => (
              <li
                key={`${n.title}-${idx}`}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50/80 px-3 py-2"
              >
                <span className="text-sm font-bold text-slate-800">{n.title}</span>
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {n.status}
                </span>
              </li>
            ))}
          </ul>
        )}
        <Link
          href={buildDashboardWorkspaceHref(locale, "operations", "notices")}
          scroll={false}
          className="mt-4 inline-block text-sm font-bold text-blue-700 [text-decoration:none] hover:underline"
        >
          {noticesTitle} →
        </Link>
      </Card>
    </div>
  );
}
