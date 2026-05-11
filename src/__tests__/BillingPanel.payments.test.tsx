/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/BillingPanel.payments.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BillingPanel, type InvoiceListRow } from "@/components/dashboard/BillingPanel";

const baseRow = {
  id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  memberId: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
  title: "Q1 maintenance",
  category: "maintenance",
  amountPaise: 500000,
  paidPaise: 100000,
  balancePaise: 400000,
  status: "unpaid",
  periodLabel: "Apr–Jun 2026",
  dueDate: "2026-06-10",
  emailNotificationSentAt: null,
  memberName: "Test Member",
  memberFlat: "A-101",
} satisfies InvoiceListRow;

const paymentCopy = {
  heading: "Payment allocations",
  empty: "No payment rows yet.",
  paid: "Paid",
  recordedBy: "Recorded by",
};

describe("BillingPanel payment history", () => {
  it("renders payment rows from paymentHistoryByInvoiceId", () => {
    render(
      <BillingPanel
        locale="en"
        viewerMemberId={baseRow.memberId}
        canManageBilling={false}
        canRecordPayment={false}
        membersForInvoice={[]}
        initialRows={[baseRow]}
        paymentHistoryByInvoiceId={{
          [baseRow.id]: [
            {
              id: "pay-1",
              amountPaise: 100000,
              method: "upi",
              reference: "REF1",
              paidAtIso: "2026-05-01T10:00:00.000Z",
              recordedByName: "Treasurer",
            },
          ],
        }}
        paymentCopy={paymentCopy}
      />,
    );

    const heading = screen.getByText("Payment allocations");
    const details = heading.closest("details")!;
    expect(within(details).getByText(/₹1,000/)).toBeInTheDocument();
    expect(within(details).getByText(/upi/i)).toBeInTheDocument();
    expect(within(details).getByText(/REF1/)).toBeInTheDocument();
    expect(within(details).getByText(/Treasurer/)).toBeInTheDocument();
  });

  it("shows empty copy when no payments exist", () => {
    render(
      <BillingPanel
        locale="en"
        viewerMemberId={baseRow.memberId}
        canManageBilling={false}
        canRecordPayment={false}
        membersForInvoice={[]}
        initialRows={[baseRow]}
        paymentHistoryByInvoiceId={{}}
        paymentCopy={paymentCopy}
      />,
    );

    expect(screen.getByText("No payment rows yet.")).toBeInTheDocument();
  });
});
