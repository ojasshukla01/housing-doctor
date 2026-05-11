/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/workspace/types
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { dashboardRecords } from "@/db/schema";

export type WorkspaceOverview = {
  memberCount: number;
  openDuesCount: number;
  registerRowCount: number;
  defaultCurrency: string;
};

export type WorkspaceAuditRow = {
  id: string;
  createdAtIso: string;
  action: string;
  entityType: string;
  entityId: string | null;
  actorName: string | null;
};

export type WorkspaceSettings = {
  fiscalYearStartMonth: number;
  maintenanceDueDay: number;
  defaultCurrency: string;
  notes: string | null;
  duesReminderDaysBefore: number;
  emailMembersOnNewNotice: boolean;
  emailMembersOnInvoice: boolean;
  emailCommitteeOnComplaint: boolean;
};

export type WorkspaceMemberNotifications = {
  emailMaintenanceReminders: boolean;
  emailSocietyNotices: boolean;
  emailInvoicesAndReceipts: boolean;
  emailComplaintUpdates: boolean;
  emailVaultDocuments: boolean;
};

export type WorkspaceVaultDocument = {
  id: string;
  title: string;
  category: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  scanStatus: string;
  createdAtIso: string;
};

export type SocietyWorkspacePanelDbRecords = Array<typeof dashboardRecords.$inferSelect>;
