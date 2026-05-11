/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/workspace/WorkspaceSettingsSection
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { toast } from "sonner";

import {
  updateMyNotificationPrefsAction,
  updateSocietySettingsAction,
} from "@/app/actions/dashboard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { FormField, TextareaInput, TextInput } from "@/components/ui/FormField";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dashboardWorkspaceCopy } from "@/content/platform";
import type { WorkspaceAccess } from "@/lib/dashboard-authz";
import type { Locale } from "@/lib/i18n";

import type { WorkspaceMemberNotifications, WorkspaceSettings } from "./types";
type Copy = (typeof dashboardWorkspaceCopy)[Locale];

function PrefCheckbox({
  name,
  label,
  defaultChecked,
}: {
  name: string;
  label: string;
  defaultChecked: boolean;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4">
      <input type="hidden" name={name} value="0" />
      <input
        type="checkbox"
        name={name}
        value="1"
        defaultChecked={defaultChecked}
        className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-600"
      />
      <span className="text-sm font-semibold text-slate-800">{label}</span>
    </div>
  );
}

export function WorkspaceSettingsSection({
  locale,
  copy,
  access,
  societySettings,
  memberNotificationPrefs,
}: {
  locale: Locale;
  copy: Copy;
  access: WorkspaceAccess;
  societySettings: WorkspaceSettings;
  memberNotificationPrefs: WorkspaceMemberNotifications;
}) {
  return (
    <div className="grid gap-6">
      {access.canManageSocietySettings ? (
        <Card padding="sm" className="rounded-3xl">
          <SectionHeader
            eyebrow={copy.settingsEyebrow}
            title={copy.settingsCommitteeTitle}
            subtitle={copy.settingsHelp}
            className="max-w-3xl"
          />
          <form
            className="mt-8 grid max-w-2xl gap-4"
            action={async (fd) => {
              fd.set("locale", locale);
              const r = await updateSocietySettingsAction(fd);
              if ("error" in r && r.error) toast.error(r.error);
              else toast.success(copy.settingsSave);
            }}
          >
            <input type="hidden" name="locale" value={locale} />
            <FormField label={copy.settingsFiscalMonth}>
              <TextInput
                name="fiscalYearStartMonth"
                type="number"
                required
                min={1}
                max={12}
                defaultValue={String(societySettings.fiscalYearStartMonth)}
              />
            </FormField>
            <FormField label={copy.settingsDueDay}>
              <TextInput
                name="maintenanceDueDay"
                type="number"
                required
                min={1}
                max={28}
                defaultValue={String(societySettings.maintenanceDueDay)}
              />
            </FormField>
            <FormField label={copy.settingsDuesReminderDays}>
              <TextInput
                name="duesReminderDaysBefore"
                type="number"
                required
                min={1}
                max={21}
                defaultValue={String(societySettings.duesReminderDaysBefore)}
              />
            </FormField>
            <FormField label={copy.settingsCurrency}>
              <TextInput
                name="defaultCurrency"
                required
                maxLength={3}
                defaultValue={societySettings.defaultCurrency}
                className="uppercase"
              />
            </FormField>
            <div className="grid gap-2">
              <p className="text-sm font-bold text-slate-700">{copy.settingsOperationalEmailsTitle}</p>
              <p className="text-xs font-medium text-slate-500">{copy.settingsOperationalEmailsHint}</p>
              <PrefCheckbox
                name="emailMembersOnNewNotice"
                label={copy.settingsEmailNewNotice}
                defaultChecked={societySettings.emailMembersOnNewNotice}
              />
              <PrefCheckbox
                name="emailMembersOnInvoice"
                label={copy.settingsEmailInvoice}
                defaultChecked={societySettings.emailMembersOnInvoice}
              />
              <PrefCheckbox
                name="emailCommitteeOnComplaint"
                label={copy.settingsEmailComplaint}
                defaultChecked={societySettings.emailCommitteeOnComplaint}
              />
            </div>
            <FormField label={copy.settingsNotes}>
              <TextareaInput name="notes" rows={4} defaultValue={societySettings.notes ?? ""} />
            </FormField>
            <Button type="submit" className="w-fit rounded-2xl">
              {copy.settingsSave}
            </Button>
          </form>
        </Card>
      ) : (
        <Card padding="sm" className="rounded-3xl">
          <SectionHeader
            eyebrow={copy.settingsEyebrow}
            title={copy.settingsCommitteeTitle}
            subtitle={copy.settingsHelp}
            className="max-w-3xl"
          />
          <div className="mt-6">
            <EmptyState title={copy.tabSettings} description={copy.settingsTabLocked} />
          </div>
        </Card>
      )}

      <Card padding="sm" className="rounded-3xl">
        <SectionHeader
          eyebrow={copy.settingsEyebrow}
          title={copy.settingsPersonalNotificationsTitle}
          subtitle={copy.settingsPersonalNotificationsHelp}
          className="max-w-3xl"
        />
        <form
          className="mt-8 grid max-w-2xl gap-3"
          action={async (fd) => {
            fd.set("locale", locale);
            const r = await updateMyNotificationPrefsAction(fd);
            if ("error" in r && r.error) toast.error(r.error);
            else toast.success(copy.notifPrefsSaved);
          }}
        >
          <input type="hidden" name="locale" value={locale} />
          <PrefCheckbox
            name="emailMaintenanceReminders"
            label={copy.notifPrefMaintenance}
            defaultChecked={memberNotificationPrefs.emailMaintenanceReminders}
          />
          <PrefCheckbox
            name="emailSocietyNotices"
            label={copy.notifPrefNotices}
            defaultChecked={memberNotificationPrefs.emailSocietyNotices}
          />
          <PrefCheckbox
            name="emailInvoicesAndReceipts"
            label={copy.notifPrefInvoices}
            defaultChecked={memberNotificationPrefs.emailInvoicesAndReceipts}
          />
          <PrefCheckbox
            name="emailComplaintUpdates"
            label={copy.notifPrefComplaints}
            defaultChecked={memberNotificationPrefs.emailComplaintUpdates}
          />
          <PrefCheckbox
            name="emailVaultDocuments"
            label={copy.notifPrefVault}
            defaultChecked={memberNotificationPrefs.emailVaultDocuments}
          />
          <Button type="submit" className="mt-2 w-fit rounded-2xl">
            {copy.settingsNotifPrefsSave}
          </Button>
        </form>
      </Card>

      <Card padding="sm" className="rounded-3xl border-slate-200 bg-slate-50/50">
        <SectionHeader
          eyebrow={copy.settingsEyebrow}
          title={copy.settingsRoleMatrixTitle}
          subtitle={copy.settingsRoleMatrixBody}
          className="max-w-3xl"
        />
      </Card>
    </div>
  );
}
