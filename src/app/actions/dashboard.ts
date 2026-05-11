/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/actions/dashboard
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, sql } from "drizzle-orm";
import { promises as fs } from "node:fs";
import path from "node:path";
import { z } from "zod";

import { db } from "@/db";
import {
  dashboardRecords,
  invoicePayments,
  invoices,
  memberNotificationPrefs,
  members,
  societies,
  societyDocuments,
  societySettings,
} from "@/db/schema";
import { logDashboardAudit } from "@/lib/dashboard-audit";
import {
  canCreateDashboardRecord,
  canManageInvoices,
  canManageMemberDirectory,
  canManageSocietySettings,
  canMutateDashboardRecordInModule,
  canRecordInvoicePayment,
  getWorkspaceAccess,
} from "@/lib/dashboard-authz";
import {
  destroyDashboardSession,
  readDashboardSession,
  writeDashboardSession,
} from "@/lib/dashboard-session";
import type { DashboardSession } from "@/lib/dashboard-types";
import type { InvoiceCategoryId } from "@/lib/invoice-categories";
import { INVOICE_CATEGORY_IDS } from "@/lib/invoice-categories";
import { rateLimit } from "@/lib/rate-limit";
import { getTrustedClientIp } from "@/lib/request-ip";
import { sendInvoiceNotificationEmail } from "@/lib/send-invoice-email";
import { DOCUMENT_VAULT_POLICY } from "@/lib/document-virus-policy";
import { relativeVaultPath, resolveVaultAbsolutePath, societyVaultDir } from "@/lib/vault-paths";

const recordSchema = z.object({
  moduleSlug: z.string().min(1),
  title: z.string().min(1),
  meta: z.string().min(1),
  status: z.string().min(1),
  locale: z.string().min(1),
});

const societySettingsSchema = z.object({
  fiscalYearStartMonth: z.coerce.number().int().min(1).max(12),
  maintenanceDueDay: z.coerce.number().int().min(1).max(28),
  duesReminderDaysBefore: z.coerce.number().int().min(1).max(21),
  defaultCurrency: z
    .string()
    .trim()
    .min(3)
    .max(3)
    .transform((s) => s.toUpperCase()),
  notes: z.string().max(8000).optional(),
  locale: z.string().min(1),
});

function formCheckboxChecked(formData: FormData, key: string): boolean {
  return formData.getAll(key).some((v) => v === "1" || v === "on");
}

function categoryFromForm(value: FormDataEntryValue | null): InvoiceCategoryId | null {
  const v = typeof value === "string" ? value : "";
  return (INVOICE_CATEGORY_IDS as readonly string[]).includes(v)
    ? (v as InvoiceCategoryId)
    : null;
}

export async function loginWithEmail(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string }> {
  const locale = String(formData.get("locale") ?? "en");
  const emailRaw = formData.get("email");
  const parsed = z.string().email().safeParse(
    typeof emailRaw === "string" ? emailRaw.trim().toLowerCase() : "",
  );
  if (!parsed.success) {
    return { error: "Enter a valid email address." };
  }

  const ip = await getTrustedClientIp();
  const rl = rateLimit(`dash-login:${ip}`, 25, 15 * 60 * 1000);
  if (!rl.ok) {
    return {
      error: `Too many sign-in attempts. Try again in ${rl.retryAfterSeconds} seconds.`,
    };
  }

  let row: typeof members.$inferSelect | undefined;
  try {
    const found = await db
      .select()
      .from(members)
      .where(eq(members.email, parsed.data))
      .limit(1);
    row = found[0];
  } catch (err) {
    console.error("[loginWithEmail] database error:", err);
    return {
      error:
        "Could not reach the database. Run npm run db:migrate and confirm SQLITE_PATH (or SQLITE_URL).",
    };
  }

  if (!row) {
    return {
      error:
        "Sign-in failed. Confirm the email your society registered for you, or contact the secretary.",
    };
  }

  const session: DashboardSession = {
    memberId: row.id,
    email: row.email,
    role: row.role,
    societyId: row.societyId,
    contextSocietyId: row.societyId,
  };

  await writeDashboardSession(session);
  redirect(`/${locale}/dashboard`);
}

export async function logoutAction(formData: FormData) {
  const locale = String(formData.get("locale") ?? "en");
  await destroyDashboardSession();
  redirect(`/${locale}/dashboard/login`);
}

export async function switchSocietyAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string } | null> {
  const session = await readDashboardSession();
  if (!session || session.role !== "platform_admin") {
    return { error: "Only platform administrators can switch societies." };
  }

  const parsed = z
    .object({
      societyId: z.string().uuid(),
      locale: z.string().min(1),
    })
    .safeParse({
      societyId: formData.get("societyId"),
      locale: formData.get("locale"),
    });

  if (!parsed.success) {
    return { error: "Invalid society selection." };
  }

  let societyRow: typeof societies.$inferSelect | undefined;
  try {
    const found = await db
      .select()
      .from(societies)
      .where(eq(societies.id, parsed.data.societyId))
      .limit(1);
    societyRow = found[0];
  } catch (err) {
    console.error("[switchSocietyAction]", err);
    return { error: "Database error while switching society." };
  }

  if (!societyRow) {
    return { error: "That society could not be found." };
  }

  const prevCtx = session.contextSocietyId;
  await writeDashboardSession({
    ...session,
    contextSocietyId: societyRow.id,
  });

  await logDashboardAudit({
    societyId: societyRow.id,
    actorMemberId: session.memberId,
    action: "workspace.context_switched",
    entityType: "society",
    entityId: societyRow.id,
    details: { fromSocietyId: prevCtx },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return null;
}

export async function createDashboardRecord(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }

  const result = recordSchema.safeParse({
    moduleSlug: formData.get("moduleSlug"),
    title: formData.get("title"),
    meta: formData.get("meta"),
    status: formData.get("status"),
    locale: formData.get("locale"),
  });

  if (!result.success) {
    return { error: "Invalid form data" } as const;
  }

  if (result.data.moduleSlug === "billing" || result.data.moduleSlug === "members") {
    return {
      error: "Use the dedicated billing or member directory tools for this module.",
    } as const;
  }

  if (!canCreateDashboardRecord(session.role, result.data.moduleSlug)) {
    return {
      error: "You do not have access to create this type of record.",
    } as const;
  }

  const ctx = session.contextSocietyId;

  try {
    const [inserted] = await db
      .insert(dashboardRecords)
      .values({
        moduleSlug: result.data.moduleSlug,
        title: result.data.title,
        meta: result.data.meta,
        status: result.data.status,
        societyId: ctx,
        createdByMemberId: session.memberId,
      })
      .returning({ id: dashboardRecords.id });

    await logDashboardAudit({
      societyId: ctx,
      actorMemberId: session.memberId,
      action: "dashboard_record.created",
      entityType: "dashboard_record",
      entityId: inserted?.id ?? null,
      details: { moduleSlug: result.data.moduleSlug },
    });
  } catch (err) {
    console.error("[createDashboardRecord]", err);
    if (process.env.NODE_ENV === "production") {
      return {
        error: "Could not save your entry. Please try again in a moment.",
      } as const;
    }
    return {
      error:
        "Could not save your entry. Confirm SQLite is migrated (npm run db:migrate).",
    } as const;
  }

  revalidatePath(`/${result.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

export async function updateDashboardRecordAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }
  const parsed = z
    .object({
      recordId: z.string().uuid(),
      title: z.string().min(1),
      meta: z.string().min(1),
      status: z.string().min(1),
      locale: z.string().min(1),
    })
    .safeParse({
      recordId: formData.get("recordId"),
      title: formData.get("title"),
      meta: formData.get("meta"),
      status: formData.get("status"),
      locale: formData.get("locale"),
    });

  if (!parsed.success) {
    return { error: "Invalid update." } as const;
  }

  let existing: typeof dashboardRecords.$inferSelect | undefined;
  try {
    const [row] = await db
      .select()
      .from(dashboardRecords)
      .where(
        and(
          eq(dashboardRecords.id, parsed.data.recordId),
          eq(dashboardRecords.societyId, session.contextSocietyId),
        ),
      )
      .limit(1);
    existing = row;
  } catch (err) {
    console.error("[updateDashboardRecordAction] lookup", err);
    return { error: "Database error." } as const;
  }

  if (!existing) {
    return { error: "Record not found." } as const;
  }

  if (existing.moduleSlug === "billing" || existing.moduleSlug === "members") {
    return {
      error: "Use billing or member directory tools for those modules.",
    } as const;
  }

  if (!canMutateDashboardRecordInModule(session.role, existing.moduleSlug)) {
    return {
      error: "Your role cannot edit rows in this module.",
    } as const;
  }

  try {
    await db
      .update(dashboardRecords)
      .set({
        title: parsed.data.title.trim(),
        meta: parsed.data.meta.trim(),
        status: parsed.data.status.trim(),
      })
      .where(eq(dashboardRecords.id, existing.id));
  } catch (err) {
    console.error("[updateDashboardRecordAction]", err);
    return { error: "Could not update the record." } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "dashboard_record.updated",
    entityType: "dashboard_record",
    entityId: existing.id,
    details: { moduleSlug: existing.moduleSlug },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

export async function deleteDashboardRecordAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }
  const parsed = z
    .object({
      recordId: z.string().uuid(),
      locale: z.string().min(1),
    })
    .safeParse({
      recordId: formData.get("recordId"),
      locale: formData.get("locale"),
    });

  if (!parsed.success) {
    return { error: "Invalid request." } as const;
  }

  let existing: typeof dashboardRecords.$inferSelect | undefined;
  try {
    const [row] = await db
      .select()
      .from(dashboardRecords)
      .where(
        and(
          eq(dashboardRecords.id, parsed.data.recordId),
          eq(dashboardRecords.societyId, session.contextSocietyId),
        ),
      )
      .limit(1);
    existing = row;
  } catch (err) {
    console.error("[deleteDashboardRecordAction] lookup", err);
    return { error: "Database error." } as const;
  }

  if (!existing) {
    return { error: "Record not found." } as const;
  }

  if (existing.moduleSlug === "billing" || existing.moduleSlug === "members") {
    return {
      error: "Use billing or member directory tools for those modules.",
    } as const;
  }

  if (!canMutateDashboardRecordInModule(session.role, existing.moduleSlug)) {
    return {
      error: "Your role cannot delete rows in this module.",
    } as const;
  }

  try {
    await db.delete(dashboardRecords).where(eq(dashboardRecords.id, existing.id));
  } catch (err) {
    console.error("[deleteDashboardRecordAction]", err);
    return { error: "Could not delete the record." } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "dashboard_record.deleted",
    entityType: "dashboard_record",
    entityId: existing.id,
    details: { moduleSlug: existing.moduleSlug, title: existing.title },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

export async function updateSocietySettingsAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }
  if (!canManageSocietySettings(session.role)) {
    return { error: "Only the secretary or chairperson can change society settings." } as const;
  }

  const parsed = societySettingsSchema.safeParse({
    fiscalYearStartMonth: formData.get("fiscalYearStartMonth"),
    maintenanceDueDay: formData.get("maintenanceDueDay"),
    duesReminderDaysBefore: formData.get("duesReminderDaysBefore"),
    defaultCurrency: formData.get("defaultCurrency"),
    notes: formData.get("notes") || undefined,
    locale: formData.get("locale"),
  });

  if (!parsed.success) {
    return {
      error:
        "Check fiscal month (1–12), due day (1–28), reminder lead time (1–21 days), and currency (3 letters).",
    } as const;
  }

  const emailMembersOnNewNotice = formCheckboxChecked(formData, "emailMembersOnNewNotice");
  const emailMembersOnInvoice = formCheckboxChecked(formData, "emailMembersOnInvoice");
  const emailCommitteeOnComplaint = formCheckboxChecked(formData, "emailCommitteeOnComplaint");

  const ctx = session.contextSocietyId;
  const notesTrim = parsed.data.notes?.trim() ?? "";

  try {
    await db
      .insert(societySettings)
      .values({
        societyId: ctx,
        fiscalYearStartMonth: parsed.data.fiscalYearStartMonth,
        maintenanceDueDay: parsed.data.maintenanceDueDay,
        duesReminderDaysBefore: parsed.data.duesReminderDaysBefore,
        defaultCurrency: parsed.data.defaultCurrency,
        notes: notesTrim.length > 0 ? notesTrim : null,
        emailMembersOnNewNotice,
        emailMembersOnInvoice,
        emailCommitteeOnComplaint,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: societySettings.societyId,
        set: {
          fiscalYearStartMonth: parsed.data.fiscalYearStartMonth,
          maintenanceDueDay: parsed.data.maintenanceDueDay,
          duesReminderDaysBefore: parsed.data.duesReminderDaysBefore,
          defaultCurrency: parsed.data.defaultCurrency,
          notes: notesTrim.length > 0 ? notesTrim : null,
          emailMembersOnNewNotice,
          emailMembersOnInvoice,
          emailCommitteeOnComplaint,
          updatedAt: new Date(),
        },
      });
  } catch (err) {
    console.error("[updateSocietySettingsAction]", err);
    return { error: "Could not save settings." } as const;
  }

  await logDashboardAudit({
    societyId: ctx,
    actorMemberId: session.memberId,
    action: "society_settings.updated",
    entityType: "society_settings",
    entityId: ctx,
    details: {
      fiscalYearStartMonth: parsed.data.fiscalYearStartMonth,
      maintenanceDueDay: parsed.data.maintenanceDueDay,
      duesReminderDaysBefore: parsed.data.duesReminderDaysBefore,
      defaultCurrency: parsed.data.defaultCurrency,
      emailMembersOnNewNotice,
      emailMembersOnInvoice,
      emailCommitteeOnComplaint,
    },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

export async function updateMyNotificationPrefsAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }

  const localeRaw = formData.get("locale");
  const locale = typeof localeRaw === "string" && localeRaw.length > 0 ? localeRaw : "en";

  const emailMaintenanceReminders = formCheckboxChecked(formData, "emailMaintenanceReminders");
  const emailSocietyNotices = formCheckboxChecked(formData, "emailSocietyNotices");
  const emailInvoicesAndReceipts = formCheckboxChecked(formData, "emailInvoicesAndReceipts");
  const emailComplaintUpdates = formCheckboxChecked(formData, "emailComplaintUpdates");
  const emailVaultDocuments = formCheckboxChecked(formData, "emailVaultDocuments");

  try {
    await db
      .insert(memberNotificationPrefs)
      .values({
        memberId: session.memberId,
        emailMaintenanceReminders,
        emailSocietyNotices,
        emailInvoicesAndReceipts,
        emailComplaintUpdates,
        emailVaultDocuments,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: memberNotificationPrefs.memberId,
        set: {
          emailMaintenanceReminders,
          emailSocietyNotices,
          emailInvoicesAndReceipts,
          emailComplaintUpdates,
          emailVaultDocuments,
          updatedAt: new Date(),
        },
      });
  } catch (err) {
    console.error("[updateMyNotificationPrefsAction]", err);
    return { error: "Could not save notification preferences." } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "member_notification_prefs.updated",
    entityType: "member_notification_prefs",
    entityId: session.memberId,
    details: {
      emailMaintenanceReminders,
      emailSocietyNotices,
      emailInvoicesAndReceipts,
      emailComplaintUpdates,
      emailVaultDocuments,
    },
  });

  revalidatePath(`/${locale}/dashboard`, "page");
  return { success: true } as const;
}

const addMemberSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(1),
  phone: z.string().optional(),
  flatLabel: z.string().min(1),
  role: z.enum([
    "member",
    "tenant",
    "committee",
    "secretary",
    "chairperson",
    "treasurer",
    "treasurer_readonly",
    "auditor",
  ]),
  locale: z.string().min(1),
});

export async function addSocietyMember(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }
  if (!canManageMemberDirectory(session.role)) {
    return {
      error: "Only the honorary secretary can add or change directory logins.",
    } as const;
  }

  const parsed = addMemberSchema.safeParse({
    email: formData.get("email"),
    fullName: formData.get("fullName"),
    phone: formData.get("phone") || undefined,
    flatLabel: formData.get("flatLabel"),
    role: formData.get("role"),
    locale: formData.get("locale"),
  });

  if (!parsed.success) {
    return { error: "Check the member form fields and try again." } as const;
  }

  try {
    const [inserted] = await db
      .insert(members)
      .values({
        societyId: session.contextSocietyId,
        email: parsed.data.email.trim().toLowerCase(),
        fullName: parsed.data.fullName.trim(),
        phone: parsed.data.phone?.trim() || null,
        flatLabel: parsed.data.flatLabel.trim(),
        role: parsed.data.role,
      })
      .returning({ id: members.id });

    await logDashboardAudit({
      societyId: session.contextSocietyId,
      actorMemberId: session.memberId,
      action: "member.created",
      entityType: "member",
      entityId: inserted?.id ?? null,
      details: { role: parsed.data.role },
    });
  } catch (err) {
    console.error("[addSocietyMember]", err);
    return {
      error:
        "Could not add the member. That email may already exist, or the database is unavailable.",
    } as const;
  }

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

const createInvoiceSchema = z.object({
  memberId: z.string().uuid(),
  title: z.string().min(1),
  amountRupees: z.coerce.number().positive(),
  periodLabel: z.string().optional(),
  dueDate: z.string().optional(),
  notes: z.string().optional(),
  locale: z.string().min(1),
});

export async function createSocietyInvoice(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }
  if (!canManageInvoices(session.role)) {
    return { error: "Only the committee can raise invoices." } as const;
  }

  const category = categoryFromForm(formData.get("category"));
  if (!category) {
    return { error: "Pick a valid invoice category." } as const;
  }

  const sendEmail = formData.get("sendEmail") === "on";

  const parsed = createInvoiceSchema.safeParse({
    memberId: formData.get("memberId"),
    title: formData.get("title"),
    amountRupees: formData.get("amountRupees"),
    periodLabel: formData.get("periodLabel") || undefined,
    dueDate: formData.get("dueDate") || undefined,
    notes: formData.get("notes") || undefined,
    locale: formData.get("locale"),
  });

  if (!parsed.success) {
    return { error: "Check dues amount, flat member, and title." } as const;
  }

  const amountPaise = Math.round(parsed.data.amountRupees * 100);

  let memberRow: typeof members.$inferSelect | undefined;
  try {
    const found = await db
      .select()
      .from(members)
      .where(
        and(
          eq(members.id, parsed.data.memberId),
          eq(members.societyId, session.contextSocietyId),
        ),
      )
      .limit(1);
    memberRow = found[0];
  } catch (err) {
    console.error("[createSocietyInvoice] member lookup", err);
    return { error: "Database error while validating the member." } as const;
  }

  if (!memberRow) {
    return { error: "Member not found in this society." } as const;
  }

  let societyName = "Your society";
  try {
    const [s] = await db
      .select({ name: societies.name })
      .from(societies)
      .where(eq(societies.id, session.contextSocietyId))
      .limit(1);
    if (s?.name) societyName = s.name;
  } catch (err) {
    console.error("[createSocietyInvoice] society lookup", err);
  }

  const due =
    parsed.data.dueDate && parsed.data.dueDate.length > 0
      ? parsed.data.dueDate
      : null;

  let insertedId: string;
  try {
    const [row] = await db
      .insert(invoices)
      .values({
        societyId: session.contextSocietyId,
        memberId: memberRow.id,
        category,
        title: parsed.data.title.trim(),
        amountPaise,
        periodLabel: parsed.data.periodLabel?.trim() || null,
        dueDate: due,
        status: "draft",
        notes: parsed.data.notes?.trim() || null,
        createdByMemberId: session.memberId,
        emailNotificationSentAt: null,
      })
      .returning({ id: invoices.id });

    if (!row) {
      return { error: "Could not create the invoice." } as const;
    }
    insertedId = row.id;
  } catch (err) {
    console.error("[createSocietyInvoice] insert", err);
    return { error: "Could not create the invoice." } as const;
  }

  if (sendEmail) {
    try {
      await sendInvoiceNotificationEmail({
        to: memberRow.email,
        memberName: memberRow.fullName,
        societyName,
        title: parsed.data.title.trim(),
        category,
        amountPaise,
        periodLabel: parsed.data.periodLabel?.trim() ?? null,
        dueDateIso: due,
        notes: parsed.data.notes?.trim() ?? null,
      });
      await db
        .update(invoices)
        .set({
          emailNotificationSentAt: new Date(),
          status: "sent",
        })
        .where(eq(invoices.id, insertedId));
    } catch (err) {
      console.error("[createSocietyInvoice] email", err);
      await logDashboardAudit({
        societyId: session.contextSocietyId,
        actorMemberId: session.memberId,
        action: "invoice.created",
        entityType: "invoice",
        entityId: insertedId,
        details: { category, amountPaise, emailSent: false },
      });
      return {
        error:
          "Invoice saved as draft, but email could not be sent. Set RESEND_API_KEY and INVOICE_FROM_EMAIL (or RESEND_FROM_EMAIL).",
      } as const;
    }
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "invoice.created",
    entityType: "invoice",
    entityId: insertedId,
    details: { category, amountPaise, emailSent: sendEmail },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

const invoiceStatusSchema = z.object({
  invoiceId: z.string().uuid(),
  status: z.enum(["draft", "sent", "unpaid", "partial", "paid", "waived"]),
  locale: z.string().min(1),
});

export async function updateInvoiceStatusAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }
  if (!canManageInvoices(session.role)) {
    return { error: "Only the committee can update invoice status." } as const;
  }

  const parsed = invoiceStatusSchema.safeParse({
    invoiceId: formData.get("invoiceId"),
    status: formData.get("status"),
    locale: formData.get("locale"),
  });

  if (!parsed.success) {
    return { error: "Invalid invoice update." } as const;
  }

  try {
    const result = await db
      .update(invoices)
      .set({ status: parsed.data.status })
      .where(
        and(
          eq(invoices.id, parsed.data.invoiceId),
          eq(invoices.societyId, session.contextSocietyId),
        ),
      )
      .returning({ id: invoices.id });
    if (result.length === 0) {
      return { error: "Invoice not found." } as const;
    }
  } catch (err) {
    console.error("[updateInvoiceStatusAction]", err);
    return { error: "Could not update the invoice." } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "invoice.status_updated",
    entityType: "invoice",
    entityId: parsed.data.invoiceId,
    details: { status: parsed.data.status },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

const gatewayDemoSchema = z.object({
  invoiceId: z.string().uuid(),
  locale: z.string().min(1),
});

/**
 * Records a full-balance payment as `gateway` for the signed-in member's own invoice (demo — no real charge).
 * Replaces ad-hoc status updates so ledger totals stay consistent with `syncInvoiceStatusFromPayments`.
 */
export async function simulateGatewayPaymentAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }

  const parsed = gatewayDemoSchema.safeParse({
    invoiceId: formData.get("invoiceId"),
    locale: formData.get("locale"),
  });

  if (!parsed.success) {
    return { error: "Invalid checkout request." } as const;
  }

  let inv: typeof invoices.$inferSelect | undefined;
  try {
    const [row] = await db
      .select()
      .from(invoices)
      .where(
        and(
          eq(invoices.id, parsed.data.invoiceId),
          eq(invoices.societyId, session.contextSocietyId),
          eq(invoices.memberId, session.memberId),
        ),
      )
      .limit(1);
    inv = row;
  } catch (err) {
    console.error("[simulateGatewayPaymentAction] lookup", err);
    return { error: "Database error." } as const;
  }

  if (!inv) {
    return { error: "Invoice not found or not billed to your login." } as const;
  }

  let paidSoFar = 0;
  try {
    const [agg] = await db
      .select({
        total: sql<number>`coalesce(sum(${invoicePayments.amountPaise}), 0)`.mapWith(Number),
      })
      .from(invoicePayments)
      .where(eq(invoicePayments.invoiceId, inv.id));
    paidSoFar = agg?.total ?? 0;
  } catch (err) {
    console.error("[simulateGatewayPaymentAction] aggregate", err);
    return { error: "Database error." } as const;
  }

  const balancePaise = Math.max(0, inv.amountPaise - paidSoFar);
  if (balancePaise <= 0) {
    return { error: "Nothing left to pay on this notice." } as const;
  }

  try {
    await db.insert(invoicePayments).values({
      societyId: session.contextSocietyId,
      invoiceId: inv.id,
      amountPaise: balancePaise,
      method: "gateway",
      reference: "DEMO-GATEWAY",
      paidAt: new Date(),
      recordedByMemberId: session.memberId,
      notes: "Demo gateway checkout — no real payment processed.",
    });
    await syncInvoiceStatusFromPayments(inv.id);
  } catch (err) {
    console.error("[simulateGatewayPaymentAction]", err);
    return { error: "Could not complete demo checkout." } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "invoice.gateway_demo_completed",
    entityType: "invoice",
    entityId: inv.id,
    details: { amountPaise: balancePaise },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

export async function resendInvoiceEmailAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }
  if (!canManageInvoices(session.role)) {
    return { error: "Only the committee can resend notices." } as const;
  }

  const parsed = z
    .object({
      invoiceId: z.string().uuid(),
      locale: z.string().min(1),
    })
    .safeParse({
      invoiceId: formData.get("invoiceId"),
      locale: formData.get("locale"),
    });

  if (!parsed.success) {
    return { error: "Invalid request." } as const;
  }

  let bundle:
    | {
        invoice: typeof invoices.$inferSelect;
        member: typeof members.$inferSelect;
        society: typeof societies.$inferSelect | null;
      }
    | undefined;

  try {
    const rows = await db
      .select({
        invoice: invoices,
        member: members,
        society: societies,
      })
      .from(invoices)
      .innerJoin(members, eq(invoices.memberId, members.id))
      .leftJoin(societies, eq(invoices.societyId, societies.id))
      .where(
        and(
          eq(invoices.id, parsed.data.invoiceId),
          eq(invoices.societyId, session.contextSocietyId),
        ),
      )
      .limit(1);
    bundle = rows[0];
  } catch (err) {
    console.error("[resendInvoiceEmailAction]", err);
    return { error: "Database error." } as const;
  }

  if (!bundle) {
    return { error: "Invoice not found." } as const;
  }

  try {
    await sendInvoiceNotificationEmail({
      to: bundle.member.email,
      memberName: bundle.member.fullName,
      societyName: bundle.society?.name ?? "Your society",
      title: bundle.invoice.title,
      category: bundle.invoice.category,
      amountPaise: bundle.invoice.amountPaise,
      periodLabel: bundle.invoice.periodLabel,
      dueDateIso: bundle.invoice.dueDate
        ? String(bundle.invoice.dueDate)
        : null,
      notes: bundle.invoice.notes,
    });
    await db
      .update(invoices)
      .set({
        emailNotificationSentAt: new Date(),
        status: "sent",
      })
      .where(eq(invoices.id, bundle.invoice.id));
  } catch (err) {
    console.error("[resendInvoiceEmailAction] email", err);
    return {
      error:
        "Email could not be sent. Confirm RESEND_API_KEY and the *FROM* address.",
    } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "invoice.email_resent",
    entityType: "invoice",
    entityId: bundle.invoice.id,
    details: {},
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

const PAYMENT_METHODS = [
  "upi",
  "bank",
  "cash",
  "card",
  "gateway",
  "other",
] as const;

async function syncInvoiceStatusFromPayments(invoiceId: string) {
  const [inv] = await db
    .select()
    .from(invoices)
    .where(eq(invoices.id, invoiceId))
    .limit(1);
  if (!inv) return;

  const [agg] = await db
    .select({
      total: sql<number>`coalesce(sum(${invoicePayments.amountPaise}), 0)`.mapWith(Number),
    })
    .from(invoicePayments)
    .where(eq(invoicePayments.invoiceId, invoiceId));

  const total = agg?.total ?? 0;
  if (total <= 0) return;

  const status = total >= inv.amountPaise ? "paid" : "partial";
  if (status !== inv.status) {
    await db.update(invoices).set({ status }).where(eq(invoices.id, invoiceId));
  }
}

export async function recordInvoicePaymentAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }
  if (!canRecordInvoicePayment(session.role)) {
    return { error: "Only the committee can record payments." } as const;
  }

  const parsed = z
    .object({
      invoiceId: z.string().uuid(),
      amountRupees: z.coerce.number().positive(),
      method: z.enum(PAYMENT_METHODS),
      reference: z.string().optional(),
      paidAt: z.string().optional(),
      notes: z.string().optional(),
      locale: z.string().min(1),
    })
    .safeParse({
      invoiceId: formData.get("invoiceId"),
      amountRupees: formData.get("amountRupees"),
      method: formData.get("method"),
      reference: formData.get("reference") || undefined,
      paidAt: formData.get("paidAt") || undefined,
      notes: formData.get("notes") || undefined,
      locale: formData.get("locale"),
    });

  if (!parsed.success) {
    return { error: "Invalid payment entry." } as const;
  }

  const amountPaise = Math.round(parsed.data.amountRupees * 100);

  let inv: typeof invoices.$inferSelect | undefined;
  try {
    const [row] = await db
      .select()
      .from(invoices)
      .where(
        and(
          eq(invoices.id, parsed.data.invoiceId),
          eq(invoices.societyId, session.contextSocietyId),
        ),
      )
      .limit(1);
    inv = row;
  } catch (err) {
    console.error("[recordInvoicePaymentAction] lookup", err);
    return { error: "Database error." } as const;
  }

  if (!inv) {
    return { error: "Invoice not found." } as const;
  }

  const paidAt =
    parsed.data.paidAt && parsed.data.paidAt.length > 0
      ? new Date(`${parsed.data.paidAt}T12:00:00`)
      : new Date();

  try {
    await db.insert(invoicePayments).values({
      societyId: session.contextSocietyId,
      invoiceId: inv.id,
      amountPaise,
      method: parsed.data.method,
      reference: parsed.data.reference?.trim() || null,
      paidAt,
      recordedByMemberId: session.memberId,
      notes: parsed.data.notes?.trim() || null,
    });
    await syncInvoiceStatusFromPayments(inv.id);
  } catch (err) {
    console.error("[recordInvoicePaymentAction]", err);
    return { error: "Could not save payment." } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "invoice.payment_recorded",
    entityType: "invoice",
    entityId: inv.id,
    details: { amountPaise, method: parsed.data.method },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}

export async function registerVaultDocumentAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }

  if (!getWorkspaceAccess(session.role).canUploadDocuments) {
    return { error: "Only the committee can upload documents." } as const;
  }

  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "general").trim();
  const locale = String(formData.get("locale") ?? "en");
  if (!title) {
    return { error: "Title is required." } as const;
  }

  const fileRaw = formData.get("file");
  if (!fileRaw || typeof fileRaw === "string") {
    return { error: "Choose a file to upload." } as const;
  }

  const file = fileRaw as File;
  if (file.size > DOCUMENT_VAULT_POLICY.maxUploadBytes) {
    return { error: "File is too large for the vault policy." } as const;
  }

  const mime = file.type || "application/octet-stream";
  if (
    !(DOCUMENT_VAULT_POLICY.allowedMimeTypes as readonly string[]).includes(mime)
  ) {
    return { error: "This file type is blocked by policy." } as const;
  }

  const rowId = crypto.randomUUID();
  const safe = path.basename(file.name).replace(/[^a-zA-Z0-9._-]+/g, "_");
  const storedFileName = `${rowId}_${safe || "upload"}`;
  const dir = societyVaultDir(session.contextSocietyId);
  const absTarget = path.join(dir, storedFileName);

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(absTarget, buffer);
  } catch (err) {
    console.error("[registerVaultDocumentAction] write", err);
    return { error: "Could not store the file on disk." } as const;
  }

  const storagePath = relativeVaultPath(session.contextSocietyId, storedFileName);

  try {
    await db.insert(societyDocuments).values({
      id: rowId,
      societyId: session.contextSocietyId,
      title,
      category,
      fileName: file.name,
      mimeType: mime,
      sizeBytes: file.size,
      storagePath,
      scanStatus: "skipped",
      uploadedByMemberId: session.memberId,
    });
  } catch (err) {
    console.error("[registerVaultDocumentAction] db", err);
    try {
      await fs.unlink(absTarget);
    } catch {
      /* noop */
    }
    return { error: "Could not save document metadata." } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "vault.document_uploaded",
    entityType: "society_document",
    entityId: rowId,
    details: { title, category, scanStatus: "skipped" },
  });

  revalidatePath(`/${locale}/dashboard`, "page");
  return { success: true } as const;
}

export async function deleteVaultDocumentAction(formData: FormData) {
  const session = await readDashboardSession();
  if (!session) {
    return { error: "Please sign in again." } as const;
  }

  if (!getWorkspaceAccess(session.role).canDeleteDocuments) {
    return { error: "Only the committee can delete vault files." } as const;
  }

  const parsed = z
    .object({
      documentId: z.string().uuid(),
      locale: z.string().min(1),
    })
    .safeParse({
      documentId: formData.get("documentId"),
      locale: formData.get("locale"),
    });

  if (!parsed.success) {
    return { error: "Invalid request." } as const;
  }

  let doc: typeof societyDocuments.$inferSelect | undefined;
  try {
    const [row] = await db
      .select()
      .from(societyDocuments)
      .where(
        and(
          eq(societyDocuments.id, parsed.data.documentId),
          eq(societyDocuments.societyId, session.contextSocietyId),
        ),
      )
      .limit(1);
    doc = row;
  } catch (err) {
    console.error("[deleteVaultDocumentAction] lookup", err);
    return { error: "Database error." } as const;
  }

  if (!doc) {
    return { error: "Document not found." } as const;
  }

  const abs = resolveVaultAbsolutePath(doc.storagePath);
  if (abs) {
    try {
      await fs.unlink(abs);
    } catch {
      /* file may already be gone */
    }
  }

  try {
    await db.delete(societyDocuments).where(eq(societyDocuments.id, doc.id));
  } catch (err) {
    console.error("[deleteVaultDocumentAction]", err);
    return { error: "Could not delete document." } as const;
  }

  await logDashboardAudit({
    societyId: session.contextSocietyId,
    actorMemberId: session.memberId,
    action: "vault.document_deleted",
    entityType: "society_document",
    entityId: doc.id,
    details: { title: doc.title },
  });

  revalidatePath(`/${parsed.data.locale}/dashboard`, "page");
  return { success: true } as const;
}