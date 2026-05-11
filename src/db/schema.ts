/**
 * @fileoverview Drizzle ORM schema — societies, dashboard, leads, invoices (SQLite dialect).
 * @module db/schema
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { relations, sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const leads = sqliteTable("leads", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  city: text("city").notNull(),
  urgency: text("urgency").notNull(),
  issue: text("issue").notNull(),
  locale: text("locale").notNull(),
  topicSlug: text("topic_slug"),
  utmSource: text("utm_source"),
  utmMedium: text("utm_medium"),
  utmCampaign: text("utm_campaign"),
  utmContent: text("utm_content"),
  utmTerm: text("utm_term"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});

export const societies = sqliteTable("societies", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  city: text("city"),
  registrationNumber: text("registration_number"),
  /** Optional CHS guidance topic slug for demo / CRM (e.g. society-elections). Used for dashboard "suggested expert" CTA. */
  focusTopicSlug: text("focus_topic_slug"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});

export const members = sqliteTable(
  "members",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    societyId: text("society_id")
      .notNull()
      .references(() => societies.id, { onDelete: "cascade" }),
    email: text("email").notNull().unique(),
    fullName: text("full_name").notNull(),
    phone: text("phone"),
    flatLabel: text("flat_label"),
    role: text("role").notNull(),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [index("members_society_id_idx").on(t.societyId)],
);

export const invoices = sqliteTable(
  "invoices",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    societyId: text("society_id")
      .notNull()
      .references(() => societies.id, { onDelete: "cascade" }),
    memberId: text("member_id")
      .notNull()
      .references(() => members.id, { onDelete: "cascade" }),
    category: text("category").notNull(),
    title: text("title").notNull(),
    amountPaise: integer("amount_paise").notNull(),
    periodLabel: text("period_label"),
    dueDate: text("due_date"),
    status: text("status").notNull().default("draft"),
    notes: text("notes"),
    createdByMemberId: text("created_by_member_id").references(
      () => members.id,
      { onDelete: "set null" },
    ),
    emailNotificationSentAt: integer("email_notification_sent_at", {
      mode: "timestamp",
    }),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [
    index("invoices_society_id_idx").on(t.societyId),
    index("invoices_member_id_idx").on(t.memberId),
  ],
);

/** Allocations against an invoice for collections / bank reconciliation (MC records). */
export const invoicePayments = sqliteTable(
  "invoice_payments",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    societyId: text("society_id")
      .notNull()
      .references(() => societies.id, { onDelete: "cascade" }),
    invoiceId: text("invoice_id")
      .notNull()
      .references(() => invoices.id, { onDelete: "cascade" }),
    amountPaise: integer("amount_paise").notNull(),
    method: text("method").notNull(),
    reference: text("reference"),
    paidAt: integer("paid_at", { mode: "timestamp" }).notNull(),
    recordedByMemberId: text("recorded_by_member_id").references(
      () => members.id,
      { onDelete: "set null" },
    ),
    notes: text("notes"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [
    index("invoice_payments_society_id_idx").on(t.societyId),
    index("invoice_payments_invoice_id_idx").on(t.invoiceId),
  ],
);

/**
 * Document vault metadata. Binary lives on disk (local) or blob URL; virus scan is workflow-owned.
 * scanStatus: pending | skipped | clean | quarantined
 */
export const societyDocuments = sqliteTable(
  "society_documents",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    societyId: text("society_id")
      .notNull()
      .references(() => societies.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    category: text("category").notNull(),
    fileName: text("file_name").notNull(),
    mimeType: text("mime_type").notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    /** Relative path under process data dir or https URL when using object storage. */
    storagePath: text("storage_path").notNull(),
    scanStatus: text("scan_status").notNull().default("skipped"),
    uploadedByMemberId: text("uploaded_by_member_id").references(
      () => members.id,
      { onDelete: "set null" },
    ),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [index("society_documents_society_id_idx").on(t.societyId)],
);

export const dashboardRecords = sqliteTable(
  "dashboard_records",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    moduleSlug: text("module_slug").notNull(),
    title: text("title").notNull(),
    meta: text("meta").notNull(),
    status: text("status").notNull(),
    societyId: text("society_id")
      .notNull()
      .references(() => societies.id, { onDelete: "cascade" }),
    createdByMemberId: text("created_by_member_id").references(
      () => members.id,
      { onDelete: "set null" },
    ),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [index("dashboard_records_society_id_idx").on(t.societyId)],
);

/** Committee-visible audit trail for register, billing, directory, and settings changes. */
export const auditEvents = sqliteTable(
  "audit_events",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    societyId: text("society_id")
      .notNull()
      .references(() => societies.id, { onDelete: "cascade" }),
    actorMemberId: text("actor_member_id").references(() => members.id, {
      onDelete: "set null",
    }),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id"),
    details: text("details"),
    createdAt: integer("created_at", { mode: "timestamp" })
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => [
    index("audit_events_society_id_idx").on(t.societyId),
    index("audit_events_created_at_idx").on(t.createdAt),
  ],
);

/** Per-society preferences for billing cadence, reporting, and default notification policy (committee-managed). */
export const societySettings = sqliteTable("society_settings", {
  societyId: text("society_id")
    .primaryKey()
    .references(() => societies.id, { onDelete: "cascade" }),
  /** 1–12, month when the society fiscal year starts (default April). */
  fiscalYearStartMonth: integer("fiscal_year_start_month").notNull().default(4),
  /** Day of month (1–28) used as default maintenance due day for new dues batches. */
  maintenanceDueDay: integer("maintenance_due_day").notNull().default(10),
  defaultCurrency: text("default_currency").notNull().default("INR"),
  notes: text("notes"),
  /** Days before an invoice due date to nudge members (email when delivery is wired). */
  duesReminderDaysBefore: integer("dues_reminder_days_before").notNull().default(7),
  /** Society-wide default: email all members when a new notice is published on the register. */
  emailMembersOnNewNotice: integer("email_members_on_new_notice", { mode: "boolean" })
    .notNull()
    .default(true),
  /** Default on new invoices: offer member email (can still override per invoice). */
  emailMembersOnInvoice: integer("email_members_on_invoice", { mode: "boolean" })
    .notNull()
    .default(true),
  /** Email managing-committee inboxes when a new complaint is logged. */
  emailCommitteeOnComplaint: integer("email_committee_on_complaint", { mode: "boolean" })
    .notNull()
    .default(true),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});

/** Per-login email preferences (member / committee self-service). */
export const memberNotificationPrefs = sqliteTable("member_notification_prefs", {
  memberId: text("member_id")
    .primaryKey()
    .references(() => members.id, { onDelete: "cascade" }),
  emailMaintenanceReminders: integer("email_maintenance_reminders", { mode: "boolean" })
    .notNull()
    .default(true),
  emailSocietyNotices: integer("email_society_notices", { mode: "boolean" }).notNull().default(true),
  emailInvoicesAndReceipts: integer("email_invoices_and_receipts", { mode: "boolean" })
    .notNull()
    .default(true),
  emailComplaintUpdates: integer("email_complaint_updates", { mode: "boolean" })
    .notNull()
    .default(true),
  emailVaultDocuments: integer("email_vault_documents", { mode: "boolean" })
    .notNull()
    .default(false),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});

export const societiesRelations = relations(societies, ({ many, one }) => ({
  members: many(members),
  invoices: many(invoices),
  invoicePayments: many(invoicePayments),
  societyDocuments: many(societyDocuments),
  dashboardRecords: many(dashboardRecords),
  auditEvents: many(auditEvents),
  settings: one(societySettings, {
    fields: [societies.id],
    references: [societySettings.societyId],
  }),
}));

export const membersRelations = relations(members, ({ one, many }) => ({
  society: one(societies, {
    fields: [members.societyId],
    references: [societies.id],
  }),
  invoices: many(invoices),
  notificationPrefs: one(memberNotificationPrefs, {
    fields: [members.id],
    references: [memberNotificationPrefs.memberId],
  }),
}));

export const invoicesRelations = relations(invoices, ({ one, many }) => ({
  society: one(societies, {
    fields: [invoices.societyId],
    references: [societies.id],
  }),
  member: one(members, {
    fields: [invoices.memberId],
    references: [members.id],
  }),
  createdBy: one(members, {
    fields: [invoices.createdByMemberId],
    references: [members.id],
  }),
  payments: many(invoicePayments),
}));

export const invoicePaymentsRelations = relations(invoicePayments, ({ one }) => ({
  society: one(societies, {
    fields: [invoicePayments.societyId],
    references: [societies.id],
  }),
  invoice: one(invoices, {
    fields: [invoicePayments.invoiceId],
    references: [invoices.id],
  }),
  recordedBy: one(members, {
    fields: [invoicePayments.recordedByMemberId],
    references: [members.id],
  }),
}));

export const societyDocumentsRelations = relations(societyDocuments, ({ one }) => ({
  society: one(societies, {
    fields: [societyDocuments.societyId],
    references: [societies.id],
  }),
  uploadedBy: one(members, {
    fields: [societyDocuments.uploadedByMemberId],
    references: [members.id],
  }),
}));

export const dashboardRecordsRelations = relations(
  dashboardRecords,
  ({ one }) => ({
    society: one(societies, {
      fields: [dashboardRecords.societyId],
      references: [societies.id],
    }),
    createdBy: one(members, {
      fields: [dashboardRecords.createdByMemberId],
      references: [members.id],
    }),
  }),
);

export const auditEventsRelations = relations(auditEvents, ({ one }) => ({
  society: one(societies, {
    fields: [auditEvents.societyId],
    references: [societies.id],
  }),
  actor: one(members, {
    fields: [auditEvents.actorMemberId],
    references: [members.id],
  }),
}));

export const societySettingsRelations = relations(
  societySettings,
  ({ one }) => ({
    society: one(societies, {
      fields: [societySettings.societyId],
      references: [societies.id],
    }),
  }),
);

export const memberNotificationPrefsRelations = relations(
  memberNotificationPrefs,
  ({ one }) => ({
    member: one(members, {
      fields: [memberNotificationPrefs.memberId],
      references: [members.id],
    }),
  }),
);
