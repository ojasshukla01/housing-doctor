/**
 * @fileoverview Resend HTML email for society invoice / dues notices.
 * @module lib/send-invoice-email
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { Resend } from "resend";
import { escapeHtml } from "@/lib/html-escape";
import type { InvoiceCategoryId } from "@/lib/invoice-categories";
import { INVOICE_CATEGORY_LABELS_EN } from "@/lib/invoice-categories";

export type InvoiceEmailPayload = {
  to: string;
  memberName: string;
  societyName: string;
  title: string;
  category: InvoiceCategoryId | string;
  amountPaise: number;
  periodLabel: string | null;
  dueDateIso: string | null;
  notes: string | null;
};

function rupeesFromPaise(paise: number): string {
  return (paise / 100).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });
}

function categoryLabel(category: string): string {
  if (category in INVOICE_CATEGORY_LABELS_EN) {
    return INVOICE_CATEGORY_LABELS_EN[category as InvoiceCategoryId];
  }
  return category;
}

export async function sendInvoiceNotificationEmail(
  payload: InvoiceEmailPayload,
): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    throw new Error("RESEND_API_KEY is not set");
  }

  const from =
    process.env.INVOICE_FROM_EMAIL ?? process.env.RESEND_FROM_EMAIL ?? "";
  if (!from) {
    throw new Error("Set INVOICE_FROM_EMAIL or RESEND_FROM_EMAIL");
  }

  const resend = new Resend(key);
  const dueLine = payload.dueDateIso
    ? `Due date: ${escapeHtml(payload.dueDateIso)}`
    : "Due date: on the bill / MC notice";

  await resend.emails.send({
    from,
    to: payload.to,
    subject: `${payload.societyName} — ${payload.title}`,
    html: `
      <p style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#111">
        Dear ${escapeHtml(payload.memberName)},
      </p>
      <p style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#111">
        ${escapeHtml(payload.societyName)} has raised a dues notice on Housing Doctor.
      </p>
      <table style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px;margin:16px 0">
        <tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#555">Category</td><td>${escapeHtml(categoryLabel(payload.category))}</td></tr>
        <tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#555">Title</td><td>${escapeHtml(payload.title)}</td></tr>
        <tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#555">Amount</td><td>${escapeHtml(rupeesFromPaise(payload.amountPaise))}</td></tr>
        ${payload.periodLabel ? `<tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#555">Period</td><td>${escapeHtml(payload.periodLabel)}</td></tr>` : ""}
        <tr><td style="padding:6px 16px 6px 0;font-weight:600;color:#555">Due</td><td>${dueLine}</td></tr>
      </table>
      ${payload.notes ? `<p style="font-family:system-ui,sans-serif;font-size:14px;color:#333"><strong>Note from society:</strong><br>${escapeHtml(payload.notes).replace(/\n/g, "<br>")}</p>` : ""}
      <p style="font-family:system-ui,sans-serif;font-size:13px;color:#555">
        Please pay as per your society bye-laws and AGM resolutions. For queries, contact the managing committee office.
      </p>
    `,
  });
}
