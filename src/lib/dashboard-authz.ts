/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/dashboard-authz
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

/**
 * Role matrix for the society workspace. Login resolves role from `members.role`.
 *
 * Managing committee (MC) is split like common society-management apps:
 * - **secretary**: membership register (add/remove logins), correspondence, full operational
 *   register, society settings, vault upload/delete, billing & payments.
 * - **chairperson**: governance & oversight — notices/meetings/audit/documents/vendors/complaints,
 *   society settings, vault upload (not delete), full read of dues; no billing mutations,
 *   no payment recording, no directory CRUD.
 * - **treasurer**: maintenance billing, invoices, payment recording, finance exports;
 *   audit checklist rows only in the operational register; no directory CRUD, no society settings,
 *   vault upload/delete.
 * - **committee**: field / liaison — notices, complaints, vendors, meetings, document-register rows;
 *   read all society invoices; no billing mutations, no payments, no settings, no vault upload,
 *   no activity log tab, no CSV exports.
 *
 * Other roles: member, tenant (self-service), treasurer_readonly, auditor, platform_admin.
 */

export const MANAGING_COMMITTEE_ROLES = [
  "secretary",
  "committee",
  "chairperson",
  "treasurer",
] as const;

export type ManagingCommitteeRole = (typeof MANAGING_COMMITTEE_ROLES)[number];

export const ALL_MEMBER_ROLES = [
  "member",
  "tenant",
  ...MANAGING_COMMITTEE_ROLES,
  "treasurer_readonly",
  "auditor",
  "platform_admin",
] as const;

export type MemberRoleId = (typeof ALL_MEMBER_ROLES)[number];

/** Slugs stored in `dashboard_records` (not billing/members modules — those use dedicated tools). */
export const DASHBOARD_REGISTER_SLUGS = [
  "notices",
  "complaints",
  "vendors",
  "meetings",
  "documents",
  "audit",
] as const;

export type DashboardRegisterSlug = (typeof DASHBOARD_REGISTER_SLUGS)[number];

const REGISTER_SLUG_SET = new Set<string>(DASHBOARD_REGISTER_SLUGS);

const MODULES_SECRETARY: Set<string> | null = null;

const MODULES_CHAIR = new Set<string>([
  "notices",
  "complaints",
  "vendors",
  "meetings",
  "documents",
  "audit",
]);

const MODULES_TREASURER = new Set<string>(["audit"]);

const MODULES_COMMITTEE = new Set<string>([
  "notices",
  "complaints",
  "vendors",
  "meetings",
  "documents",
]);

function allowedRegisterModulesForRole(role: string): Set<string> | null {
  if (role === "secretary") return MODULES_SECRETARY;
  if (role === "chairperson") return MODULES_CHAIR;
  if (role === "treasurer") return MODULES_TREASURER;
  if (role === "committee") return MODULES_COMMITTEE;
  return new Set();
}

function canAccessRegisterModule(role: string, moduleSlug: string): boolean {
  if (!REGISTER_SLUG_SET.has(moduleSlug)) return false;
  const allowed = allowedRegisterModulesForRole(role);
  if (allowed === null) return true;
  return allowed.has(moduleSlug);
}

export function isManagingCommittee(role: string): role is ManagingCommitteeRole {
  return (MANAGING_COMMITTEE_ROLES as readonly string[]).includes(role);
}

export function isPlatformOperator(role: string): boolean {
  return role === "platform_admin";
}

export function isAuditorRole(role: string): boolean {
  return role === "auditor";
}

export function isTreasurerReadonlyRole(role: string): boolean {
  return role === "treasurer_readonly";
}

export function isFinanceObserver(role: string): boolean {
  return isAuditorRole(role) || isTreasurerReadonlyRole(role);
}

/** Flat owner or renter — operational self-service, not MC. */
export function isResidentSelfServiceRole(role: string): boolean {
  return role === "member" || role === "tenant";
}

/** @deprecated Prefer isManagingCommittee / getWorkspaceAccess — platform_admin is NOT full MC here. */
export function isCommitteeRole(role: string): boolean {
  return isManagingCommittee(role) || isPlatformOperator(role) || isFinanceObserver(role);
}

export type WorkspaceAccess = {
  /** Human-readable label for UI */
  accessLabel: string;
  canSwitchSociety: boolean;
  /** Committee-published society documents; all signed-in members for this society may download. */
  canViewVault: boolean;
  canManageBilling: boolean;
  canRecordPayment: boolean;
  /** Add / remove directory logins — honorary secretary only in this app. */
  canManageMemberDirectory: boolean;
  canCreateDashboardRecord: (moduleSlug: string) => boolean;
  canMutateDashboardRecordInModule: (moduleSlug: string) => boolean;
  /** True if the role may edit/delete at least one dashboard_register module (legacy / summaries). */
  canMutateDashboardRecords: boolean;
  canManageSocietySettings: boolean;
  canViewAuditLog: boolean;
  canExportMembers: boolean;
  canExportInvoices: boolean;
  canExportAudit: boolean;
  canExportAny: boolean;
  canUploadDocuments: boolean;
  canDeleteDocuments: boolean;
  /** See every society invoice (vs own invoices only) */
  seesAllSocietyInvoices: boolean;
  /** Email/phone in directory */
  seesMemberContactFields: boolean;
};

function mergeAccess(partial: Omit<WorkspaceAccess, "canExportAny">): WorkspaceAccess {
  const canExportAny =
    partial.canExportMembers || partial.canExportInvoices || partial.canExportAudit;
  return { ...partial, canExportAny };
}

export function getWorkspaceAccess(role: string): WorkspaceAccess {
  const platform = isPlatformOperator(role);
  const auditor = isAuditorRole(role);
  const trRo = isTreasurerReadonlyRole(role);
  const resident = isResidentSelfServiceRole(role);

  if (platform) {
    return mergeAccess({
      accessLabel: "Platform operator (read-only in this society)",
      canSwitchSociety: true,
      canViewVault: true,
      canManageBilling: false,
      canRecordPayment: false,
      canManageMemberDirectory: false,
      canCreateDashboardRecord: () => false,
      canMutateDashboardRecordInModule: () => false,
      canMutateDashboardRecords: false,
      canManageSocietySettings: false,
      canViewAuditLog: true,
      canExportMembers: true,
      canExportInvoices: true,
      canExportAudit: true,
      canUploadDocuments: false,
      canDeleteDocuments: false,
      seesAllSocietyInvoices: true,
      seesMemberContactFields: true,
    });
  }

  if (auditor) {
    return mergeAccess({
      accessLabel: "Auditor (read-only)",
      canSwitchSociety: false,
      canViewVault: true,
      canManageBilling: false,
      canRecordPayment: false,
      canManageMemberDirectory: false,
      canCreateDashboardRecord: () => false,
      canMutateDashboardRecordInModule: () => false,
      canMutateDashboardRecords: false,
      canManageSocietySettings: false,
      canViewAuditLog: true,
      canExportMembers: false,
      canExportInvoices: true,
      canExportAudit: true,
      canUploadDocuments: false,
      canDeleteDocuments: false,
      seesAllSocietyInvoices: true,
      seesMemberContactFields: false,
    });
  }

  if (trRo) {
    return mergeAccess({
      accessLabel: "Treasurer (read-only)",
      canSwitchSociety: false,
      canViewVault: true,
      canManageBilling: false,
      canRecordPayment: false,
      canManageMemberDirectory: false,
      canCreateDashboardRecord: () => false,
      canMutateDashboardRecordInModule: () => false,
      canMutateDashboardRecords: false,
      canManageSocietySettings: false,
      canViewAuditLog: true,
      canExportMembers: false,
      canExportInvoices: true,
      canExportAudit: true,
      canUploadDocuments: false,
      canDeleteDocuments: false,
      seesAllSocietyInvoices: true,
      seesMemberContactFields: true,
    });
  }

  if (resident) {
    return mergeAccess({
      accessLabel: role === "tenant" ? "Tenant / renter" : "Member / owner",
      canSwitchSociety: false,
      canViewVault: true,
      canManageBilling: false,
      canRecordPayment: false,
      canManageMemberDirectory: false,
      canCreateDashboardRecord: (moduleSlug) => moduleSlug === "complaints",
      canMutateDashboardRecordInModule: () => false,
      canMutateDashboardRecords: false,
      canManageSocietySettings: false,
      canViewAuditLog: false,
      canExportMembers: false,
      canExportInvoices: false,
      canExportAudit: false,
      canUploadDocuments: false,
      canDeleteDocuments: false,
      seesAllSocietyInvoices: false,
      seesMemberContactFields: false,
    });
  }

  if (role === "secretary") {
    const canMod = (slug: string) => canAccessRegisterModule("secretary", slug);
    return mergeAccess({
      accessLabel: "Honorary secretary (register & operations)",
      canSwitchSociety: false,
      canViewVault: true,
      canManageBilling: true,
      canRecordPayment: true,
      canManageMemberDirectory: true,
      canCreateDashboardRecord: (moduleSlug) => canMod(moduleSlug),
      canMutateDashboardRecordInModule: (moduleSlug) => canMod(moduleSlug),
      canMutateDashboardRecords: true,
      canManageSocietySettings: true,
      canViewAuditLog: true,
      canExportMembers: true,
      canExportInvoices: true,
      canExportAudit: true,
      canUploadDocuments: true,
      canDeleteDocuments: true,
      seesAllSocietyInvoices: true,
      seesMemberContactFields: true,
    });
  }

  if (role === "chairperson") {
    const canMod = (slug: string) => canAccessRegisterModule("chairperson", slug);
    return mergeAccess({
      accessLabel: "Chairperson (governance & oversight)",
      canSwitchSociety: false,
      canViewVault: true,
      canManageBilling: false,
      canRecordPayment: false,
      canManageMemberDirectory: false,
      canCreateDashboardRecord: (moduleSlug) => canMod(moduleSlug),
      canMutateDashboardRecordInModule: (moduleSlug) => canMod(moduleSlug),
      canMutateDashboardRecords: true,
      canManageSocietySettings: true,
      canViewAuditLog: true,
      canExportMembers: true,
      canExportInvoices: true,
      canExportAudit: true,
      canUploadDocuments: true,
      canDeleteDocuments: false,
      seesAllSocietyInvoices: true,
      seesMemberContactFields: true,
    });
  }

  if (role === "treasurer") {
    const canMod = (slug: string) => canAccessRegisterModule("treasurer", slug);
    return mergeAccess({
      accessLabel: "Treasurer (billing & collections)",
      canSwitchSociety: false,
      canViewVault: true,
      canManageBilling: true,
      canRecordPayment: true,
      canManageMemberDirectory: false,
      canCreateDashboardRecord: (moduleSlug) => canMod(moduleSlug),
      canMutateDashboardRecordInModule: (moduleSlug) => canMod(moduleSlug),
      canMutateDashboardRecords: true,
      canManageSocietySettings: false,
      canViewAuditLog: true,
      canExportMembers: false,
      canExportInvoices: true,
      canExportAudit: true,
      canUploadDocuments: false,
      canDeleteDocuments: false,
      seesAllSocietyInvoices: true,
      seesMemberContactFields: true,
    });
  }

  if (role === "committee") {
    const canMod = (slug: string) => canAccessRegisterModule("committee", slug);
    return mergeAccess({
      accessLabel: "Managing committee member (operational)",
      canSwitchSociety: false,
      canViewVault: true,
      canManageBilling: false,
      canRecordPayment: false,
      canManageMemberDirectory: false,
      canCreateDashboardRecord: (moduleSlug) => canMod(moduleSlug),
      canMutateDashboardRecordInModule: (moduleSlug) => canMod(moduleSlug),
      canMutateDashboardRecords: true,
      canManageSocietySettings: false,
      canViewAuditLog: false,
      canExportMembers: false,
      canExportInvoices: false,
      canExportAudit: false,
      canUploadDocuments: false,
      canDeleteDocuments: false,
      seesAllSocietyInvoices: true,
      seesMemberContactFields: true,
    });
  }

  return mergeAccess({
    accessLabel: "Workspace access",
    canSwitchSociety: false,
    canViewVault: true,
    canManageBilling: false,
    canRecordPayment: false,
    canManageMemberDirectory: false,
    canCreateDashboardRecord: () => false,
    canMutateDashboardRecordInModule: () => false,
    canMutateDashboardRecords: false,
    canManageSocietySettings: false,
    canViewAuditLog: false,
    canExportMembers: false,
    canExportInvoices: false,
    canExportAudit: false,
    canUploadDocuments: false,
    canDeleteDocuments: false,
    seesAllSocietyInvoices: false,
    seesMemberContactFields: false,
  });
}

export function canCreateDashboardRecord(role: string, moduleSlug: string): boolean {
  return getWorkspaceAccess(role).canCreateDashboardRecord(moduleSlug);
}

export function canMutateDashboardRecordInModule(role: string, moduleSlug: string): boolean {
  return getWorkspaceAccess(role).canMutateDashboardRecordInModule(moduleSlug);
}

export function canManageInvoices(role: string): boolean {
  return getWorkspaceAccess(role).canManageBilling;
}

export function canManageMemberDirectory(role: string): boolean {
  return getWorkspaceAccess(role).canManageMemberDirectory;
}

export function canExportMembers(role: string): boolean {
  return getWorkspaceAccess(role).canExportMembers;
}

export function canExportInvoices(role: string): boolean {
  return getWorkspaceAccess(role).canExportInvoices;
}

export function canExportAudit(role: string): boolean {
  return getWorkspaceAccess(role).canExportAudit;
}

export function canMutateDashboardRecords(role: string): boolean {
  return DASHBOARD_REGISTER_SLUGS.some((slug) =>
    getWorkspaceAccess(role).canMutateDashboardRecordInModule(slug),
  );
}

export function canViewAuditLog(role: string): boolean {
  return getWorkspaceAccess(role).canViewAuditLog;
}

export function canManageSocietySettings(role: string): boolean {
  return getWorkspaceAccess(role).canManageSocietySettings;
}

export function canRecordInvoicePayment(role: string): boolean {
  return getWorkspaceAccess(role).canRecordPayment;
}
