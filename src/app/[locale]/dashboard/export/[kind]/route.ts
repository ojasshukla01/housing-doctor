/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/dashboard/export/[kind]/route
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { asc, desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";

import { db } from "@/db";
import { auditEvents, invoicePayments, invoices, members, societies } from "@/db/schema";
import { logDashboardAudit } from "@/lib/dashboard-audit";
import {
  canExportAudit,
  canExportInvoices,
  canExportMembers,
} from "@/lib/dashboard-authz";
import { readDashboardSession } from "@/lib/dashboard-session";
import { csvRow } from "@/lib/csv";
import { getLocale, isLocale } from "@/lib/i18n";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const EXPORT_KINDS = ["members", "invoices", "payments", "audit"] as const;
type ExportKind = (typeof EXPORT_KINDS)[number];

function isExportKind(v: string): v is ExportKind {
  return (EXPORT_KINDS as readonly string[]).includes(v);
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ locale: string; kind: string }> },
) {
  const { locale: localeParam, kind: kindRaw } = await context.params;
  if (!isLocale(localeParam)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const locale = getLocale(localeParam);

  if (!isExportKind(kindRaw)) {
    return NextResponse.json({ error: "Invalid export" }, { status: 400 });
  }

  const session = await readDashboardSession();
  if (!session) {
    return NextResponse.redirect(new URL(`/${locale}/dashboard/login`, _request.url));
  }

  const allowed =
    kindRaw === "members"
      ? canExportMembers(session.role)
      : kindRaw === "audit"
        ? canExportAudit(session.role)
        : canExportInvoices(session.role);

  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const rl = rateLimit(`dash-export:${session.memberId}:${kindRaw}`, 40, 60 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json(
      { error: `Rate limited. Retry in ${rl.retryAfterSeconds}s` },
      { status: 429 },
    );
  }

  const ctx = session.contextSocietyId;

  let societySlug = "society";
  let societyName = "Society";
  try {
    const [s] = await db
      .select({ slug: societies.slug, name: societies.name })
      .from(societies)
      .where(eq(societies.id, ctx))
      .limit(1);
    if (s?.slug) societySlug = s.slug;
    if (s?.name) societyName = s.name;
  } catch {
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }

  const stamp = new Date().toISOString().slice(0, 10);
  const base = `${societySlug}-${kindRaw}-${stamp}`;

  try {
    if (kindRaw === "members") {
      const rows = await db
        .select()
        .from(members)
        .where(eq(members.societyId, ctx))
        .orderBy(asc(members.flatLabel), asc(members.fullName));

      let body =
        csvRow(["full_name", "flat_label", "role", "email", "phone"]) +
        rows
          .map((r) =>
            csvRow([
              r.fullName,
              r.flatLabel ?? "",
              r.role,
              r.email,
              r.phone ?? "",
            ]),
          )
          .join("");

      body = `\ufeff${body}`;

      await logDashboardAudit({
        societyId: ctx,
        actorMemberId: session.memberId,
        action: "export.csv",
        entityType: "export",
        entityId: null,
        details: { kind: "members", rowCount: rows.length },
      });

      return new NextResponse(body, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${base}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    if (kindRaw === "payments") {
      const rows = await db
        .select({
          payment: invoicePayments,
          invoiceTitle: invoices.title,
          memberName: members.fullName,
          memberFlat: members.flatLabel,
        })
        .from(invoicePayments)
        .innerJoin(invoices, eq(invoicePayments.invoiceId, invoices.id))
        .innerJoin(members, eq(invoices.memberId, members.id))
        .where(eq(invoicePayments.societyId, ctx))
        .orderBy(desc(invoicePayments.createdAt))
        .limit(10000);

      let body =
        csvRow([
          "payment_id",
          "invoice_id",
          "invoice_title",
          "member_name",
          "member_flat",
          "amount_paise",
          "method",
          "reference",
          "paid_at_utc",
          "notes",
        ]) +
        rows
          .map(({ payment: pay, invoiceTitle, memberName, memberFlat }) =>
            csvRow([
              pay.id,
              pay.invoiceId,
              invoiceTitle,
              memberName,
              memberFlat ?? "",
              String(pay.amountPaise),
              pay.method,
              pay.reference ?? "",
              pay.paidAt.toISOString(),
              pay.notes ?? "",
            ]),
          )
          .join("");

      body = `\ufeff${body}`;

      await logDashboardAudit({
        societyId: ctx,
        actorMemberId: session.memberId,
        action: "export.csv",
        entityType: "export",
        entityId: null,
        details: { kind: "payments", rowCount: rows.length },
      });

      return new NextResponse(body, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${base}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    if (kindRaw === "invoices") {
      const rows = await db
        .select({
          invoice: invoices,
          memberName: members.fullName,
          memberFlat: members.flatLabel,
        })
        .from(invoices)
        .innerJoin(members, eq(invoices.memberId, members.id))
        .where(eq(invoices.societyId, ctx))
        .orderBy(desc(invoices.createdAt));

      let body =
        csvRow([
          "invoice_id",
          "title",
          "category",
          "amount_paise",
          "status",
          "period_label",
          "due_date",
          "member_name",
          "member_flat",
        ]) +
        rows
          .map(({ invoice: inv, memberName, memberFlat }) =>
            csvRow([
              inv.id,
              inv.title,
              inv.category,
              String(inv.amountPaise),
              inv.status,
              inv.periodLabel ?? "",
              inv.dueDate ? String(inv.dueDate) : "",
              memberName,
              memberFlat ?? "",
            ]),
          )
          .join("");

      body = `\ufeff${body}`;

      await logDashboardAudit({
        societyId: ctx,
        actorMemberId: session.memberId,
        action: "export.csv",
        entityType: "export",
        entityId: null,
        details: { kind: "invoices", rowCount: rows.length },
      });

      return new NextResponse(body, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${base}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    const rows = await db
      .select({
        event: auditEvents,
        actorName: members.fullName,
      })
      .from(auditEvents)
      .leftJoin(members, eq(auditEvents.actorMemberId, members.id))
      .where(eq(auditEvents.societyId, ctx))
      .orderBy(desc(auditEvents.createdAt))
      .limit(5000);

    let body =
      csvRow([
        "created_at_utc",
        "action",
        "entity_type",
        "entity_id",
        "actor_name",
        "details",
      ]) +
      rows
        .map(({ event: ev, actorName }) =>
          csvRow([
            ev.createdAt ? ev.createdAt.toISOString() : "",
            ev.action,
            ev.entityType,
            ev.entityId ?? "",
            actorName ?? "",
            ev.details ?? "",
          ]),
        )
        .join("");

    body = `\ufeff${body}`;

    await logDashboardAudit({
      societyId: ctx,
      actorMemberId: session.memberId,
      action: "export.csv",
      entityType: "export",
      entityId: null,
      details: { kind: "audit", rowCount: rows.length, societyName },
    });

    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${base}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[dashboard export]", err);
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
