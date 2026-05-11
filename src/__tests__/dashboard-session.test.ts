/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module __tests__/dashboard-session.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  signDashboardSession,
  verifyDashboardSession,
} from "@/lib/dashboard-session";

describe("dashboard session cookie", () => {
  const prev = process.env.DASHBOARD_SESSION_SECRET;

  beforeEach(() => {
    process.env.DASHBOARD_SESSION_SECRET = "unit-test-dashboard-secret";
  });

  afterEach(() => {
    process.env.DASHBOARD_SESSION_SECRET = prev;
  });

  it("round-trips a signed payload", () => {
    const session = {
      memberId: "11111111-1111-1111-1111-111111111111",
      email: "member@example.com",
      role: "member",
      societyId: "22222222-2222-2222-2222-222222222222",
      contextSocietyId: "22222222-2222-2222-2222-222222222222",
    };
    const token = signDashboardSession(session);
    expect(verifyDashboardSession(token)).toEqual(session);
  });

  it("rejects tampered tokens", () => {
    const token = signDashboardSession({
      memberId: "11111111-1111-1111-1111-111111111111",
      email: "a@b.com",
      role: "member",
      societyId: "22222222-2222-2222-2222-222222222222",
      contextSocietyId: "22222222-2222-2222-2222-222222222222",
    });
    expect(verifyDashboardSession(`${token}x`)).toBeNull();
  });
});
