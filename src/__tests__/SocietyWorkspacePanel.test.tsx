/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/SocietyWorkspacePanel.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SocietyWorkspacePanel } from "@/components/dashboard/SocietyWorkspacePanel";
import { dashboardModules } from "@/content/platform";

vi.mock("@/app/actions/dashboard", () => ({
  createDashboardRecord: vi.fn(async () => ({ success: true as const })),
  updateDashboardRecordAction: vi.fn(async () => ({ success: true as const })),
  deleteDashboardRecordAction: vi.fn(async () => ({ success: true as const })),
  updateSocietySettingsAction: vi.fn(async () => ({ success: true as const })),
  updateMyNotificationPrefsAction: vi.fn(async () => ({ success: true as const })),
  registerVaultDocumentAction: vi.fn(async () => ({ success: true as const })),
  deleteVaultDocumentAction: vi.fn(async () => ({ success: true as const })),
  addSocietyMember: vi.fn(),
  createSocietyInvoice: vi.fn(),
  updateInvoiceStatusAction: vi.fn(),
  simulateGatewayPaymentAction: vi.fn(),
  resendInvoiceEmailAction: vi.fn(),
  recordInvoicePaymentAction: vi.fn(),
  loginWithEmail: vi.fn(),
  logoutAction: vi.fn(),
  switchSocietyAction: vi.fn(),
}));

const nav = vi.hoisted(() => ({ qs: "" }));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(nav.qs),
  usePathname: () => "/en/dashboard",
  useRouter: () => ({ refresh: vi.fn(), replace: vi.fn() }),
}));

vi.mock("next/link", () => ({
  default: (props: Record<string, unknown> & { href: string; children?: React.ReactNode }) => {
    const { href, children, onClick } = props;
    const handleClick = onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined;
    return (
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          const u = new URL(href, "http://localhost");
          nav.qs = u.search.startsWith("?") ? u.search.slice(1) : u.search;
          handleClick?.(e);
        }}
      >
        {children}
      </a>
    );
  },
}));

const mockSession = {
  memberId: "33333333-3333-3333-3333-333333333333",
  email: "member@example.com",
  role: "secretary",
  societyId: "11111111-1111-1111-1111-111111111111",
  contextSocietyId: "11111111-1111-1111-1111-111111111111",
};

const baseSettings = {
  fiscalYearStartMonth: 4,
  maintenanceDueDay: 10,
  defaultCurrency: "INR",
  notes: null as string | null,
  duesReminderDaysBefore: 7,
  emailMembersOnNewNotice: true,
  emailMembersOnInvoice: true,
  emailCommitteeOnComplaint: true,
};

const baseMemberNotifs = {
  emailMaintenanceReminders: true,
  emailSocietyNotices: true,
  emailInvoicesAndReceipts: true,
  emailComplaintUpdates: true,
  emailVaultDocuments: false,
};

const baseOverview = {
  memberCount: 2,
  openDuesCount: 1,
  registerRowCount: 0,
  defaultCurrency: "INR",
};

const DASHBOARD_PATH = "/en/dashboard";

const basePanelProps = {
  locale: "en",
  modules: dashboardModules,
  initialDbRecords: [],
  session: mockSession,
  societyName: "Test CHS",
  memberEmail: mockSession.email,
  memberDisplayName: "Test Member",
  memberDirectory: [],
  membersForInvoice: [],
  invoiceRows: [],
  paymentHistoryByInvoiceId: {},
  overview: baseOverview,
  noticesPreview: [],
  societySettings: baseSettings,
  memberNotificationPrefs: baseMemberNotifs,
  auditTrail: [],
  vaultDocuments: [],
  signOutLabel: "Sign out",
} satisfies ComponentProps<typeof SocietyWorkspacePanel>;

describe("SocietyWorkspacePanel", () => {
  beforeEach(() => {
    nav.qs = "";
    window.history.replaceState({}, "", DASHBOARD_PATH);
  });

  it("stays on Vault after the nav link navigation and a parent re-render (regression)", () => {
    const { rerender } = render(<SocietyWorkspacePanel {...basePanelProps} />);
    fireEvent.click(screen.getByRole("link", { name: "Vault" }));
    rerender(<SocietyWorkspacePanel {...basePanelProps} />);
    expect(nav.qs).toContain("tab=vault");
    expect(screen.getByRole("button", { name: /Upload to vault/i })).toBeInTheDocument();
  });

  it("creates and displays a new register row from Operations", () => {
    nav.qs = "tab=operations&module=notices";
    window.history.replaceState(
      {},
      "",
      `${DASHBOARD_PATH}?tab=operations&module=notices`,
    );
    render(<SocietyWorkspacePanel {...basePanelProps} />);

    fireEvent.change(screen.getByLabelText("Notice title"), {
      target: { value: "Fire drill notice" },
    });
    fireEvent.change(screen.getByLabelText("Audience or date"), {
      target: { value: "All members · 12 June" },
    });
    fireEvent.change(screen.getByLabelText("Status"), {
      target: { value: "Published" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Create notice" }));

    expect(screen.getByText("Fire drill notice")).toBeInTheDocument();
    expect(screen.getByText("All members · 12 June")).toBeInTheDocument();
  });

  it("uses localized dashboard labels", () => {
    nav.qs = "tab=operations&module=notices";
    window.history.replaceState(
      {},
      "",
      `${DASHBOARD_PATH}?tab=operations&module=notices`,
    );
    render(
      <SocietyWorkspacePanel
        locale="mr"
        modules={dashboardModules}
        initialDbRecords={[]}
        session={mockSession}
        societyName="Test CHS"
        memberEmail="member@example.com"
        memberDisplayName="Test"
        memberDirectory={[]}
        membersForInvoice={[]}
        invoiceRows={[]}
        paymentHistoryByInvoiceId={{}}
        overview={baseOverview}
        noticesPreview={[]}
        societySettings={baseSettings}
        memberNotificationPrefs={baseMemberNotifs}
        auditTrail={[]}
        vaultDocuments={[]}
        signOutLabel="साइन आउट"
      />,
    );

    expect(screen.getAllByRole("link", { name: /नोटिस/ }).length).toBeGreaterThan(0);
    expect(screen.getByText("सोसायटी ऑपरेशन्स")).toBeInTheDocument();
  });

  it("switches workspace areas via sidebar links", () => {
    const { rerender } = render(<SocietyWorkspacePanel {...basePanelProps} />);

    const vaultLink = screen.getByRole("link", { name: "Vault" });
    expect(vaultLink).toHaveAttribute("href", expect.stringContaining("tab=vault"));
    fireEvent.click(vaultLink);
    rerender(<SocietyWorkspacePanel {...basePanelProps} />);
    expect(screen.getByRole("button", { name: /Upload to vault/i })).toBeInTheDocument();
  });

  it("switches operations modules via module sidebar links", () => {
    nav.qs = "tab=operations&module=notices";
    window.history.replaceState(
      {},
      "",
      `${DASHBOARD_PATH}?tab=operations&module=notices`,
    );
    const { rerender } = render(<SocietyWorkspacePanel {...basePanelProps} />);

    const complaintsLink = screen.getByRole("link", { name: /Complaints/i });
    expect(complaintsLink).toHaveAttribute("href", expect.stringContaining("module=complaints"));
    fireEvent.click(complaintsLink);
    rerender(<SocietyWorkspacePanel {...basePanelProps} />);
    expect(screen.getByText("Log complaint")).toBeInTheDocument();
  });
});
