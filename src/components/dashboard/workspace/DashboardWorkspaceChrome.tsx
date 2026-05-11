/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/workspace/DashboardWorkspaceChrome
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import Link from "next/link";
import { Suspense, useRef, useState } from "react";

import { logoutAction } from "@/app/actions/dashboard";
import {
  LanguageSwitcherLinks,
  LanguageSwitcherLinksFallback,
} from "@/components/LanguageSwitcherLinks";
import { Button } from "@/components/ui/Button";
import { dashboardWorkspaceCopy } from "@/content/platform";
import { useFocusTrap } from "@/lib/use-focus-trap";
import type { Locale } from "@/lib/i18n";
import type { WorkspaceTabId } from "@/lib/workspace-tab";

type NavItem = { id: WorkspaceTabId; label: string; href: string };

type Copy = (typeof dashboardWorkspaceCopy)[Locale];

export type DashboardWorkspaceChromeProps = {
  locale: Locale;
  societyName: string;
  memberName: string;
  memberEmail: string;
  roleBadge: string;
  accessDescription: string;
  navItems: NavItem[];
  activeTab: WorkspaceTabId;
  copy: Copy;
  signOutLabel: string;
  societySwitcherSlot?: React.ReactNode;
  children: React.ReactNode;
};

function navLinkClass(active: boolean): string {
  return [
    "block w-full rounded-2xl px-4 py-3 text-left text-sm font-bold transition [text-decoration:none]",
    active
      ? "bg-slate-950 text-white shadow-lg shadow-slate-900/15"
      : "bg-slate-50 text-slate-700 hover:bg-slate-100",
  ].join(" ");
}

function WorkspaceNavLinks({
  ariaLabel,
  navItems,
  activeTab,
  onNavigate,
}: {
  ariaLabel: string;
  navItems: NavItem[];
  activeTab: WorkspaceTabId;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label={ariaLabel} className="grid gap-1">
      {navItems.map((item) => {
        const current = item.id === activeTab;
        return (
          <Link
            key={item.id}
            href={item.href}
            scroll={false}
            replace
            prefetch={false}
            aria-current={current ? "page" : undefined}
            className={navLinkClass(current)}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function DashboardWorkspaceChrome({
  locale,
  societyName,
  memberName,
  memberEmail,
  roleBadge,
  accessDescription,
  navItems,
  activeTab,
  copy,
  signOutLabel,
  societySwitcherSlot,
  children,
}: DashboardWorkspaceChromeProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(drawerRef, {
    active: mobileOpen,
    onEscape: () => setMobileOpen(false),
  });

  return (
    <div className="flex min-h-[50vh] flex-col gap-8 lg:flex-row lg:items-start">
      <aside className="hidden w-60 shrink-0 lg:block lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-3 shadow-sm">
          <WorkspaceNavLinks
            ariaLabel={copy.navAriaLabel}
            navItems={navItems}
            activeTab={activeTab}
          />
        </div>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/50"
            aria-label={copy.navMobileClose}
            onClick={() => setMobileOpen(false)}
          />
          <div
            ref={drawerRef}
            className="relative h-full w-[min(22rem,100%)] overflow-y-auto bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={copy.navAriaLabel}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-4">
              <p className="text-sm font-black text-slate-900">{societyName}</p>
              <Button
                type="button"
                variant="ghost"
                className="rounded-xl text-sm"
                onClick={() => setMobileOpen(false)}
              >
                {copy.navMobileClose}
              </Button>
            </div>
            <div className="p-3">
              <WorkspaceNavLinks
                ariaLabel={copy.navAriaLabel}
                navItems={navItems}
                activeTab={activeTab}
                onNavigate={() => setMobileOpen(false)}
              />
            </div>
          </div>
        </div>
      ) : null}

      <div className="min-w-0 flex-1">
        <header className="mb-8 space-y-4 rounded-3xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-white to-blue-50/40 p-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                {copy.workspaceHeaderEyebrow} · {societyName}
              </p>
              <p className="mt-1 truncate text-lg font-black text-slate-950">{memberName}</p>
              <p className="text-sm font-semibold text-slate-600">{memberEmail}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-slate-900 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  {roleBadge}
                </span>
                <span className="text-xs font-medium text-slate-600">{accessDescription}</span>
              </div>
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:items-end">
              <Suspense fallback={<LanguageSwitcherLinksFallback locale={locale} />}>
                <LanguageSwitcherLinks locale={locale} />
              </Suspense>
              {societySwitcherSlot}
              <Button
                type="button"
                variant="secondary"
                className="rounded-2xl lg:hidden"
                onClick={() => setMobileOpen(true)}
              >
                {copy.navMobileOpen}
              </Button>
              <form action={logoutAction}>
                <input type="hidden" name="locale" value={locale} />
                <Button type="submit" variant="secondary" className="w-full rounded-2xl sm:w-auto">
                  {signOutLabel}
                </Button>
              </form>
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
