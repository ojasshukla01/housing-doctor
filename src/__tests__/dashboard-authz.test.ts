/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/dashboard-authz.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import {
  canCreateDashboardRecord,
  canExportAudit,
  canExportInvoices,
  canExportMembers,
  canManageMemberDirectory,
  canManageSocietySettings,
  canMutateDashboardRecordInModule,
  canRecordInvoicePayment,
  getWorkspaceAccess,
} from "@/lib/dashboard-authz";

describe("dashboard-authz MC role split", () => {
  it("secretary has full MC-style powers including directory and all register modules", () => {
    const a = getWorkspaceAccess("secretary");
    expect(a.canManageMemberDirectory).toBe(true);
    expect(a.canManageBilling).toBe(true);
    expect(a.canRecordPayment).toBe(true);
    expect(a.canManageSocietySettings).toBe(true);
    expect(a.canUploadDocuments).toBe(true);
    expect(a.canDeleteDocuments).toBe(true);
    expect(a.canViewAuditLog).toBe(true);
    expect(canExportMembers("secretary")).toBe(true);
    expect(canMutateDashboardRecordInModule("secretary", "notices")).toBe(true);
    expect(canMutateDashboardRecordInModule("secretary", "audit")).toBe(true);
    expect(canCreateDashboardRecord("secretary", "complaints")).toBe(true);
  });

  it("chairperson can govern register modules but not billing, payments, or directory CRUD", () => {
    expect(canManageMemberDirectory("chairperson")).toBe(false);
    expect(getWorkspaceAccess("chairperson").canManageBilling).toBe(false);
    expect(canRecordInvoicePayment("chairperson")).toBe(false);
    expect(canManageSocietySettings("chairperson")).toBe(true);
    expect(canMutateDashboardRecordInModule("chairperson", "notices")).toBe(true);
    expect(canMutateDashboardRecordInModule("chairperson", "audit")).toBe(true);
    expect(getWorkspaceAccess("chairperson").canDeleteDocuments).toBe(false);
    expect(getWorkspaceAccess("chairperson").canUploadDocuments).toBe(true);
  });

  it("treasurer handles finance and audit checklist rows only in register; no directory or settings", () => {
    expect(canManageMemberDirectory("treasurer")).toBe(false);
    expect(getWorkspaceAccess("treasurer").canManageBilling).toBe(true);
    expect(canRecordInvoicePayment("treasurer")).toBe(true);
    expect(canManageSocietySettings("treasurer")).toBe(false);
    expect(canMutateDashboardRecordInModule("treasurer", "audit")).toBe(true);
    expect(canMutateDashboardRecordInModule("treasurer", "notices")).toBe(false);
    expect(canExportMembers("treasurer")).toBe(false);
    expect(canExportInvoices("treasurer")).toBe(true);
  });

  it("committee member has operational modules only and cannot export or see audit log", () => {
    expect(canMutateDashboardRecordInModule("committee", "complaints")).toBe(true);
    expect(canMutateDashboardRecordInModule("committee", "audit")).toBe(false);
    expect(getWorkspaceAccess("committee").canViewAuditLog).toBe(false);
    expect(canExportMembers("committee")).toBe(false);
    expect(canExportInvoices("committee")).toBe(false);
    expect(canExportAudit("committee")).toBe(false);
    expect(getWorkspaceAccess("committee").canExportAny).toBe(false);
  });
});
