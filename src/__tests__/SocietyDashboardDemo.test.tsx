import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SocietyDashboardDemo } from "@/components/dashboard/SocietyDashboardDemo";
import { dashboardModules } from "@/content/platform";

describe("SocietyDashboardDemo", () => {
  it("creates and displays a new demo record", () => {
    render(<SocietyDashboardDemo locale="en" modules={dashboardModules} initialDbRecords={[]} />);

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
    render(<SocietyDashboardDemo locale="mr" modules={dashboardModules} initialDbRecords={[]} />);

    expect(screen.getAllByRole("button", { name: /नोटिस/ }).length).toBeGreaterThan(0);
    expect(screen.getByText("सोसायटी डॅशबोर्ड डेमो")).toBeInTheDocument();
  });
});
