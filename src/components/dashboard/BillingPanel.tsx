/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/BillingPanel
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import {
  createSocietyInvoice,
  recordInvoicePaymentAction,
  resendInvoiceEmailAction,
  simulateGatewayPaymentAction,
  updateInvoiceStatusAction,
} from "@/app/actions/dashboard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, SelectInput, TextInput } from "@/components/ui/FormField";
import { INVOICE_CATEGORY_IDS, INVOICE_CATEGORY_LABELS_EN } from "@/lib/invoice-categories";
import type { Locale } from "@/lib/i18n";
import { useFocusTrap } from "@/lib/use-focus-trap";

export type InvoicePaymentHistoryRow = {
  id: string;
  amountPaise: number;
  method: string;
  reference: string | null;
  paidAtIso: string;
  recordedByName: string | null;
};

export type InvoiceListRow = {
  id: string;
  memberId: string;
  title: string;
  category: string;
  amountPaise: number;
  paidPaise: number;
  balancePaise: number;
  status: string;
  periodLabel: string | null;
  dueDate: string | null;
  emailNotificationSentAt: string | null;
  memberName: string;
  memberFlat: string | null;
};

const PAYMENT_METHOD_OPTIONS = [
  { value: "upi", label: "UPI" },
  { value: "bank", label: "Bank transfer / NEFT" },
  { value: "cash", label: "Cash" },
  { value: "card", label: "Card" },
  { value: "gateway", label: "Payment gateway" },
  { value: "other", label: "Other" },
] as const;

type BillingPanelProps = {
  locale: Locale;
  viewerMemberId: string;
  canManageBilling: boolean;
  canRecordPayment: boolean;
  membersForInvoice: Array<{ id: string; fullName: string; flatLabel: string | null }>;
  initialRows: InvoiceListRow[];
  paymentHistoryByInvoiceId?: Record<string, InvoicePaymentHistoryRow[]>;
  paymentCopy?: {
    heading: string;
    empty: string;
    paid: string;
    recordedBy: string;
  };
};

type PayModalState = null | { kind: "gateway" | "markPaid"; row: InvoiceListRow };

function formatInr(paise: number): string {
  return (paise / 100).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });
}

export function BillingPanel({
  locale,
  viewerMemberId,
  canManageBilling,
  canRecordPayment,
  membersForInvoice,
  initialRows,
  paymentHistoryByInvoiceId = {},
  paymentCopy,
}: BillingPanelProps) {
  const [payModal, setPayModal] = useState<PayModalState>(null);
  const [payBusy, startPayTransition] = useTransition();
  const payDialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(payDialogRef, { active: Boolean(payModal), onEscape: () => setPayModal(null) });

  return (
    <div className="grid gap-6">
      {canManageBilling ? (
        <Card padding="sm" className="rounded-3xl bg-slate-50">
          <p className="text-sm font-bold text-slate-900">Raise a dues notice</p>
          <p className="mt-1 text-xs font-medium text-slate-600">
            Maintenance, corporation tax, municipal water, common power, sinking fund, parking, and other Maharashtra CHS charges. Email uses Resend when configured.
          </p>
          <form
            className="mt-5 grid gap-4 lg:grid-cols-2"
            action={async (formData) => {
              formData.append("locale", locale);
              const r = await createSocietyInvoice(formData);
              if ("error" in r && r.error) toast.error(r.error);
              else toast.success("Invoice saved");
            }}
          >
            <FormField label="Member / flat">
              <SelectInput name="memberId" required>
                <option value="">Select member</option>
                {membersForInvoice.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.flatLabel ? `${m.flatLabel} · ` : ""}
                    {m.fullName}
                  </option>
                ))}
              </SelectInput>
            </FormField>
            <FormField label="Category">
              <SelectInput name="category" required>
                <option value="">Select</option>
                {INVOICE_CATEGORY_IDS.map((id) => (
                  <option key={id} value={id}>
                    {INVOICE_CATEGORY_LABELS_EN[id]}
                  </option>
                ))}
              </SelectInput>
            </FormField>
            <FormField label="Title">
              <TextInput name="title" required placeholder="e.g. Quarterly maintenance Q1 2026" />
            </FormField>
            <FormField label="Amount (₹)">
              <TextInput name="amountRupees" required type="number" min="1" step="0.01" />
            </FormField>
            <FormField label="Billing period (optional)">
              <TextInput name="periodLabel" placeholder="e.g. April–June 2026" />
            </FormField>
            <FormField label="Due date (optional)">
              <TextInput name="dueDate" type="date" />
            </FormField>
            <FormField label="Notes (optional)" className="lg:col-span-2">
              <TextInput
                name="notes"
                placeholder="AGM reference, fine policy, or payment instructions"
              />
            </FormField>
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-800 lg:col-span-2">
              <input type="checkbox" name="sendEmail" className="size-4 rounded border-slate-300" />
              Email the member immediately
            </label>
            <Button type="submit" className="rounded-2xl lg:col-span-2">
              Create invoice
            </Button>
          </form>
        </Card>
      ) : null}

      {payModal ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/45 p-4"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPayModal(null);
          }}
        >
          <div
            ref={payDialogRef}
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="billing-pay-modal-title"
          >
            <h2 id="billing-pay-modal-title" className="text-lg font-black text-slate-950">
              {payModal.kind === "gateway" ? "Demo payment checkout" : "Mark invoice paid"}
            </h2>
            {payModal.kind === "gateway" ? (
              <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">
                This simulates a Razorpay-style redirect and webhook.{" "}
                <span className="font-bold text-slate-800">No real charge</span> is made — a
                gateway allocation is recorded for this demo workspace.
              </p>
            ) : (
              <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">
                Set status to <span className="font-bold text-slate-800">paid</span> without going through the gateway.
                Use this when cash or bank reconciliation was handled offline. Partial collections should use
                &ldquo;Record payment&rdquo; instead.
              </p>
            )}
            <p className="mt-4 text-sm font-bold text-slate-900">
              {payModal.row.title} · Balance {formatInr(payModal.row.balancePaise)}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button
                type="button"
                variant="secondary"
                className="rounded-xl"
                disabled={payBusy}
                onClick={() => setPayModal(null)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="accent"
                className="rounded-xl bg-green-600 hover:bg-green-700"
                disabled={payBusy}
                onClick={() => {
                  const { row, kind } = payModal;
                  startPayTransition(async () => {
                    if (kind === "gateway") {
                      await new Promise((r) => setTimeout(r, 650));
                      const fd = new FormData();
                      fd.set("locale", locale);
                      fd.set("invoiceId", row.id);
                      const r = await simulateGatewayPaymentAction(fd);
                      if ("error" in r && r.error) toast.error(r.error);
                      else toast.success("Demo payment completed");
                    } else {
                      const fd = new FormData();
                      fd.set("locale", locale);
                      fd.set("invoiceId", row.id);
                      fd.set("status", "paid");
                      const r = await updateInvoiceStatusAction(fd);
                      if ("error" in r && r.error) toast.error(r.error);
                      else toast.success("Marked paid");
                    }
                    setPayModal(null);
                  });
                }}
              >
                {payModal.kind === "gateway" ? "Pay now (demo)" : "Confirm mark paid"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="grid gap-3">
        {initialRows.length === 0 ? (
          <p className="text-sm font-medium text-slate-600">No dues notices yet for this login.</p>
        ) : (
          initialRows.map((row) => (
            <Card
              key={row.id}
              as="article"
              padding="sm"
              className="flex flex-col gap-4 border-slate-100 shadow-sm lg:flex-row lg:items-center lg:justify-between"
            >
              <div>
                <h3 className="text-lg font-black text-slate-950">{row.title}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  {row.memberFlat ? `${row.memberFlat} · ` : ""}
                  {row.memberName} ·{" "}
                  {INVOICE_CATEGORY_LABELS_EN[row.category as keyof typeof INVOICE_CATEGORY_LABELS_EN] ??
                    row.category}
                </p>
                <p className="mt-1 text-sm font-bold text-slate-800">{formatInr(row.amountPaise)}</p>
                <p className="mt-1 text-xs font-semibold text-slate-600">
                  Collected: {formatInr(row.paidPaise)} · Balance: {formatInr(row.balancePaise)}
                </p>
                {row.periodLabel ? (
                  <p className="text-xs font-medium text-slate-500">Period: {row.periodLabel}</p>
                ) : null}
                {row.dueDate ? (
                  <p className="text-xs font-medium text-slate-500">Due: {row.dueDate}</p>
                ) : null}
                {row.emailNotificationSentAt ? (
                  <p className="text-xs font-medium text-emerald-700">
                    Email sent {new Date(row.emailNotificationSentAt).toLocaleString()}
                  </p>
                ) : null}
                {paymentCopy ? (
                  <details className="mt-3 rounded-2xl border border-slate-100 bg-slate-50/90 p-3">
                    <summary className="cursor-pointer text-xs font-bold text-slate-800">
                      {paymentCopy.heading}
                    </summary>
                    {(paymentHistoryByInvoiceId[row.id] ?? []).length === 0 ? (
                      <p className="mt-3 text-xs font-medium text-slate-600">{paymentCopy.empty}</p>
                    ) : (
                      <ul className="mt-3 grid gap-2">
                        {(paymentHistoryByInvoiceId[row.id] ?? []).map((p) => (
                          <li
                            key={p.id}
                            className="rounded-xl border border-slate-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
                          >
                            <span className="font-black text-slate-900">{formatInr(p.amountPaise)}</span>
                            {" · "}
                            <span className="uppercase tracking-wide">{p.method}</span>
                            {p.reference ? ` · ${p.reference}` : ""}
                            <br />
                            <span className="font-medium text-slate-500">
                              {paymentCopy.paid} {new Date(p.paidAtIso).toLocaleString()}
                            </span>
                            {p.recordedByName ? (
                              <>
                                <br />
                                <span className="text-slate-500">
                                  {paymentCopy.recordedBy}: {p.recordedByName}
                                </span>
                              </>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    )}
                  </details>
                ) : null}
              </div>
              <div className="flex flex-col items-stretch gap-3 lg:max-w-sm lg:items-end">
                <Badge variant="primary" className="w-fit uppercase tracking-[0.14em]">
                  {row.status}
                </Badge>
                {canRecordPayment && row.balancePaise > 0 ? (
                  <form
                    className="grid w-full gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-3"
                    action={async (formData) => {
                      formData.append("locale", locale);
                      formData.append("invoiceId", row.id);
                      const r = await recordInvoicePaymentAction(formData);
                      if ("error" in r && r.error) toast.error(r.error);
                      else toast.success("Payment recorded");
                    }}
                  >
                    <p className="text-xs font-bold text-slate-800">Record payment (reconciliation)</p>
                    <FormField label="Amount (₹)">
                      <TextInput name="amountRupees" required type="number" min="0.01" step="0.01" />
                    </FormField>
                    <FormField label="Method">
                      <SelectInput name="method" required>
                        {PAYMENT_METHOD_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </SelectInput>
                    </FormField>
                    <FormField label="Reference (optional)">
                      <TextInput name="reference" placeholder="UPI ref / cheque no." />
                    </FormField>
                    <FormField label="Paid on">
                      <TextInput name="paidAt" type="date" />
                    </FormField>
                    <FormField label="Notes (optional)">
                      <TextInput name="notes" placeholder="Bank batch, receipt no." />
                    </FormField>
                    <Button type="submit" className="rounded-xl text-xs">
                      Save payment
                    </Button>
                  </form>
                ) : null}
                {canManageBilling ? (
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="accent"
                      className="rounded-xl text-xs"
                      onClick={() => setPayModal({ kind: "markPaid", row })}
                      disabled={row.balancePaise <= 0}
                    >
                      Mark paid
                    </Button>
                    <form
                      action={async (formData) => {
                        formData.append("locale", locale);
                        formData.append("invoiceId", row.id);
                        const r = await resendInvoiceEmailAction(formData);
                        if ("error" in r && r.error) toast.error(r.error);
                        else toast.success("Email resent");
                      }}
                    >
                      <Button type="submit" className="rounded-xl text-xs" variant="secondary">
                        Resend email
                      </Button>
                    </form>
                  </div>
                ) : !canRecordPayment &&
                  row.balancePaise > 0 &&
                  row.memberId === viewerMemberId ? (
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="accent"
                      className="rounded-xl bg-green-600 text-xs text-white hover:bg-green-700"
                      onClick={() => setPayModal({ kind: "gateway", row })}
                    >
                      Pay online
                    </Button>
                  </div>
                ) : null}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
